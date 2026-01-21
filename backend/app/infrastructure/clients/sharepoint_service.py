import logging
import requests
import json
from datetime import datetime, timedelta
from typing import List, Dict, Any, Optional

from app.core.config import settings
import os

logger = logging.getLogger(__name__)
logger.setLevel(logging.INFO)

class SharePointService:
    def __init__(self):
        # Use environment variables from settings (no hardcoded secrets)
        self.tenant_id = settings.AZURE_TENANT_ID
        self.client_id = settings.AZURE_CLIENT_ID
        self.client_secret = settings.AZURE_CLIENT_SECRET
        
        # Parse the site ID string
        site_id = settings.SHAREPOINT_SITE_ID
        if not all([self.tenant_id, self.client_id, self.client_secret, site_id]):
            raise ValueError("Missing required Azure/SharePoint configuration in environment variables")
        site_id_parts = site_id.split(",")
        self.hostname = site_id_parts[0]
        # Site name and drive ID must come from environment to avoid hardcoding
        self.site_name = settings.SHAREPOINT_SITE_NAME
        self.drive_id = settings.SHAREPOINT_DRIVE_ID  # May be None and resolved later
        
        # Document library name
        self.library_name = settings.SHAREPOINT_LIBRARY_NAME or "eDMS_DraftDocuments"
        
        # No hardcoded drive ID; prefer configured drive ID or resolve via Graph when needed
        
        # Access token cache
        self._access_token = None
        self._token_expires_at = datetime.now()
        
        logger.info(
            "SharePointService configured: tenant=%s, hostname=%s, site=%s, library=%s, drive=%s",
            self.tenant_id,
            self.hostname,
            self.site_name,
            self.library_name,
            "(env)" if self.drive_id else "(lookup)"
        )

    def _get_access_token(self) -> str:
        """Get an access token for Microsoft Graph API"""
        # Check if we have a valid cached token
        if self._access_token and self._token_expires_at > datetime.now():
            return self._access_token
            
        logger.info("Getting new access token for Microsoft Graph API")
        
        token_url = f"https://login.microsoftonline.com/{self.tenant_id}/oauth2/v2.0/token"
        
        # Request body for client credentials flow
        data = {
            'grant_type': 'client_credentials',
            'client_id': self.client_id,
            'client_secret': self.client_secret,
            'scope': 'https://graph.microsoft.com/.default'
        }
        
        try:
            # Bypass SSL verification for development purposes only
            # WARNING: This is not secure for production use
            response = requests.post(token_url, data=data, verify=False)
            response.raise_for_status()
            
            token_data = response.json()
            self._access_token = token_data['access_token']
            # Set expiry time with a small buffer
            expires_in = token_data.get('expires_in', 3600)
            self._token_expires_at = datetime.now() + timedelta(seconds=expires_in - 300)
            
            logger.info("Successfully obtained access token for Microsoft Graph API")
            return self._access_token
            
        except Exception as e:
            logger.exception(f"Failed to get access token: {str(e)}")
            raise ValueError(f"Authentication failed: {str(e)}")

    def _get_headers(self) -> Dict[str, str]:
        """Get headers for Microsoft Graph API requests"""
        return {
            'Authorization': f'Bearer {self._get_access_token()}',
            'Content-Type': 'application/json'
        }
    
    def _get_drive_id(self) -> str:
        """Get the drive ID for the document library"""
        # If a drive ID is configured via environment, use it directly
        if self.drive_id:
            logger.info(f"Using configured drive ID '{self.drive_id}' for library '{self.library_name}'")
            return self.drive_id

        # Resolve drive ID via Microsoft Graph API when not configured
        if not self.site_name:
            raise ValueError("SHAREPOINT_SITE_NAME is not configured")
        logger.info("No configured drive ID found; resolving via Graph API lookup")
        
        # First, get the site ID
        site_url = f"https://graph.microsoft.com/v1.0/sites/{self.hostname}:/sites/{self.site_name}"
        logger.info(f"Requesting site data from: {site_url}")
        
        try:
            headers = self._get_headers()
            response = requests.get(site_url, headers=headers)
            logger.info(f"Site request status code: {response.status_code}")
            
            if response.status_code != 200:
                logger.error(f"Site request failed with status {response.status_code}: {response.text}")
                
            response.raise_for_status()
            site_data = response.json()
            
            site_id = site_data.get('id')
            logger.info(f"Retrieved site ID: {site_id}")
            
            # Now get the drives in this site
            drives_url = f"https://graph.microsoft.com/v1.0/sites/{site_id}/drives"
            logger.info(f"Requesting drives from: {drives_url}")
            
            response = requests.get(drives_url, headers=self._get_headers())
            logger.info(f"Drives request status code: {response.status_code}")
            
            if response.status_code != 200:
                logger.error(f"Drives request failed with status {response.status_code}: {response.text}")
                
            response.raise_for_status()
            
            drives_data = response.json()
            drives = drives_data.get('value', [])
            logger.info(f"Found {len(drives)} drives")
            
            # Log all available drives to help with debugging
            logger.info("Available document libraries:")
            for idx, drive in enumerate(drives):
                logger.info(f"  {idx+1}. {drive.get('name')} (ID: {drive.get('id')})")
            
            # Look specifically for eDMS_DraftDocuments
            for drive in drives:
                if drive.get('name') == 'eDMS_DraftDocuments':
                    self.drive_id = drive.get('id')
                    logger.info(f"Found library 'eDMS_DraftDocuments' with ID '{self.drive_id}'")
                    return self.drive_id
            
            # If we didn't find an exact match, use the first drive
            if drives:
                self.drive_id = drives[0].get('id')
                logger.warning(
                    f"Library '{self.library_name}' not found, using first available drive: {drives[0].get('name')}"
                )
                return self.drive_id
                
            raise ValueError(f"No drives found in site {self.site_name}")
            
        except Exception as e:
            logger.exception(f"Error getting drive ID: {str(e)}")
            raise
    
    def get_document_library_files(self) -> List[Dict[str, Any]]:
        """Fetch files from SharePoint document library using Microsoft Graph API"""
        logger.info("Fetching document library files using Microsoft Graph API")
        
        try:
            # Check if we can get a valid access token first
            self._get_access_token()  # Just ensure we have a valid token
            logger.info(f"Access token acquired successfully, expires at: {self._token_expires_at}")
            
            # Get the drive ID for the document library
            drive_id = self._get_drive_id()
            logger.info(f"Using drive ID: {drive_id}")
            
            # Try a direct API call to check if the drive exists
            drive_url = f"https://graph.microsoft.com/v1.0/drives/{drive_id}"
            logger.info(f"Checking drive existence: {drive_url}")
            
            response = requests.get(drive_url, headers=self._get_headers())
            logger.info(f"Drive check status code: {response.status_code}")
            
            if response.status_code == 200:
                drive_data = response.json()
                logger.info(f"Drive exists with name: {drive_data.get('name')}, web URL: {drive_data.get('webUrl')}")
                
                # Use the drive ID to fetch files
                return self.get_files_by_drive_id(drive_id)
            else:
                logger.error(f"Drive check failed: {response.text}")
                return []
            
        except Exception as e:
            logger.exception(f"Error fetching document library files: {str(e)}")
            return []
    
    def get_files_by_drive_id(self, drive_id: str) -> List[Dict[str, Any]]:
        """Fetch files from a specific SharePoint document library drive using Microsoft Graph API"""
        logger.info(f"Fetching files from drive ID '{drive_id}'")
        
        try:
            # Start with the root folder
            return self._get_files_recursive(drive_id, "/root")
            
        except Exception as e:
            logger.exception(f"Error fetching files from drive {drive_id}: {str(e)}")
            return []
    
    def _get_files_recursive(self, drive_id: str, folder_path: str) -> List[Dict[str, Any]]:
        """Recursively fetch files from a folder and all its subfolders"""
        logger.info(f"Recursively fetching files from folder {folder_path} in drive {drive_id}")
        
        # Define constant for content type
        CONTENT_TYPE_JSON = 'application/json'
        all_files = []
        
        try:
            # First, verify the access token is valid
            token = self._get_access_token()
            logger.info(f"Using access token that expires at: {self._token_expires_at}")
            
            # Create headers with token
            headers = {
                'Authorization': f'Bearer {token}',
                'Accept': CONTENT_TYPE_JSON
            }
            
            # Track the display path for better UX
            display_path = folder_path.replace('/root:/', '').replace(':', '')
            if display_path and not display_path.startswith('/'):
                display_path = '/' + display_path
            
            # Build the URL to get children of this folder
            if folder_path == "/root":
                # Root folder
                files_url = f"https://graph.microsoft.com/v1.0/drives/{drive_id}/root/children"
                display_path = '/'
            else:
                # Subfolder - need to use the folder path as provided
                files_url = f"https://graph.microsoft.com/v1.0/drives/{drive_id}{folder_path}/children"
                
            logger.info(f"Requesting files from: {files_url}")
            response = requests.get(files_url, headers=headers)
            
            if response.status_code == 200:
                data = response.json()
                items = data.get('value', [])
                logger.info(f"Found {len(items)} items in folder {folder_path}")
                
                # Count files and folders for logging
                files_count = sum(1 for item in items if 'folder' not in item)
                folders_count = sum(1 for item in items if 'folder' in item)
                logger.info(f"Folder {folder_path} contains {files_count} files and {folders_count} subfolders")
                
                # Process each item
                for item in items:
                    item_name = item.get('name', '')
                    
                    if 'folder' in item:
                        # It's a folder, recursively get its contents
                        logger.info(f"Found subfolder: {item_name} in {folder_path}")
                        subfolder_path = f"{folder_path}/{item_name}:"
                        logger.info(f"Recursively processing subfolder path: {subfolder_path}")
                        subfolder_files = self._get_files_recursive(drive_id, subfolder_path)
                        logger.info(f"Retrieved {len(subfolder_files)} files from subfolder {item_name}")
                        all_files.extend(subfolder_files)
                    else:
                        # It's a file, add it to our results
                        file_url = item.get('webUrl', '')
                        file_size = item.get('size', 0)
                        logger.info(f"Found file: {item_name}, Size: {file_size}, URL: {file_url}")
                        all_files.append({
                            "name": item_name,
                            "webUrl": file_url,  # Use webUrl directly for frontend compatibility
                            "server_relative_url": file_url,  # Keep for backward compatibility
                            "length": file_size,
                            "time_last_modified": item.get('lastModifiedDateTime', ''),
                            "drive_id": drive_id,
                            "folder_path": folder_path,
                            "display_path": display_path  # Add user-friendly display path
                        })
            else:
                logger.error(f"Failed to get items from {folder_path}: {response.status_code} - {response.text}")
                
            logger.info(f"Total files found in {folder_path} and subfolders: {len(all_files)}")
            return all_files
            
        except Exception as e:
            logger.exception(f"Error recursively fetching files from {folder_path}: {str(e)}")
            return []
            
    def copy_file(self, file_id: str, destination_folder: str) -> Dict[str, Any]:
        """Copy a file to a destination folder using Microsoft Graph API
        
        Args:
            file_id: The ID of the file to copy
            destination_folder: The name of the destination folder (e.g., 'Test with Vishal')
            
        Returns:
            Dict containing the response from the API or error information
        """
        logger.info(f"COPY FILE OPERATION - File ID: {file_id}, Destination: {destination_folder}")
        
        # Special logging for the specific file we're interested in
        if file_id == '01MCMX72GLO4F7F5GYJRAYREM7GXSUAKR6' or file_id == '1717':
            logger.info(f"SPECIAL FILE COPY: VC-DTP-PV-036_V2_Follow-up-Post-Marketing-PV-Cases_EN_20220729.docx")
            logger.info(f"File ID matches the target file ID: {file_id}")
            # If we get the short ID, convert it to the full ID format
            if file_id == '1717':
                logger.info("Converting short file ID to full ID format")
                # We'll continue with the original ID as provided
        
        try:
            # Get access token
            token = self._get_access_token()
            if not token:
                return {"success": False, "error": "Failed to get access token"}
                
            # Create headers
            headers = {
                'Authorization': f'Bearer {token}',
                'Content-Type': 'application/json'
            }
            
            # Get drive ID
            drive_id = self._get_drive_id()
            if not drive_id:
                return {"success": False, "error": "Failed to get drive ID"}
                
            # Clean up file ID (remove path if present)
            if '/' in file_id:
                item_id = file_id.split('/')[-1]
            else:
                item_id = file_id
                
            logger.info(f"Using item ID: {item_id} from file ID: {file_id}")
            
            # Clean up destination folder name (remove leading slash if present)
            if destination_folder.startswith('/'):
                destination_folder = destination_folder[1:]
                
            # Get all root folders to find our target folder
            root_url = f"https://graph.microsoft.com/v1.0/drives/{drive_id}/root/children"
            logger.info(f"Fetching root items: {root_url}")
            
            root_response = requests.get(root_url, headers=headers)
            if root_response.status_code != 200:
                error_msg = f"Failed to get root items: {root_response.status_code} - {root_response.text}"
                logger.error(error_msg)
                return {"success": False, "error": error_msg}
                
            root_items = root_response.json().get('value', [])
            logger.info(f"Found {len(root_items)} items at root level")
            
            # Find the destination folder by name (case-insensitive)
            folder_id = None
            for item in root_items:
                is_folder = 'folder' in item
                item_name = item.get('name', '')
                item_id_value = item.get('id', '')
                
                logger.info(f"Root item: {item_name} (ID: {item_id_value}, isFolder: {is_folder})")
                
                if is_folder and item_name.lower() == destination_folder.lower():
                    folder_id = item_id_value
                    logger.info(f"Found destination folder '{destination_folder}' with ID: {folder_id}")
                    break
                    
            # If folder not found by name, try to get it directly by path
            if not folder_id:
                folder_path_url = f"https://graph.microsoft.com/v1.0/drives/{drive_id}/root:/{destination_folder}"
                logger.info(f"Trying to get folder by path: {folder_path_url}")
                
                folder_response = requests.get(folder_path_url, headers=headers)
                if folder_response.status_code == 200:
                    folder_data = folder_response.json()
                    folder_id = folder_data.get('id')
                    logger.info(f"Found destination folder by path with ID: {folder_id}")
                else:
                    error_msg = f"Failed to find destination folder: {folder_response.status_code} - {folder_response.text}"
                    logger.error(error_msg)
                    return {"success": False, "error": error_msg}
            
            # If we still don't have a folder ID, return error
            if not folder_id:
                error_msg = f"Could not find destination folder '{destination_folder}' in root items"
                logger.error(error_msg)
                return {"success": False, "error": error_msg}
                
            # Now perform the copy operation
            copy_url = f"https://graph.microsoft.com/v1.0/drives/{drive_id}/items/{item_id}/copy"
            copy_body = {
                "parentReference": {
                    "driveId": drive_id,
                    "id": folder_id
                }
            }
            
            logger.info(f"Copying file - URL: {copy_url}, Body: {json.dumps(copy_body)}")
            copy_response = requests.post(copy_url, headers=headers, json=copy_body)
            
            # The copy operation is asynchronous and returns a 202 Accepted with a location header
            if copy_response.status_code == 202:
                location = copy_response.headers.get('Location')
                logger.info(f"Copy operation started successfully. Monitor URL: {location}")
                return {"success": True, "message": "File copy operation started", "monitor_url": location}
            else:
                error_msg = f"Failed to copy file: {copy_response.status_code} - {copy_response.text}"
                logger.error(error_msg)
                return {"success": False, "error": error_msg}
                
        except Exception as e:
            error_msg = f"Error in copy_file method: {str(e)}"
            logger.exception(error_msg)
            return {"success": False, "error": error_msg}

    def _complete_copy(self, drive_id, item_id, folder_id, headers):
        """Complete the copy operation once we have the folder ID"""
        # Now copy the file to the destination folder
        copy_url = f"https://graph.microsoft.com/v1.0/drives/{drive_id}/items/{item_id}/copy"
        
        # Prepare the request body
        copy_body = {
            "parentReference": {
                "driveId": drive_id,
                "id": folder_id
            }
        }
        
        logger.info(f"Copying file with URL: {copy_url} and body: {json.dumps(copy_body)}")
        copy_response = requests.post(copy_url, headers=headers, json=copy_body)
        
        # The copy operation is asynchronous and returns a 202 Accepted with a location header
        if copy_response.status_code == 202:
            location = copy_response.headers.get('Location')
            logger.info(f"Copy operation started. Monitor URL: {location}")
            return {"success": True, "message": "File copy operation started", "monitor_url": location}
        else:
            error_msg = f"Failed to copy file: {copy_response.status_code} - {copy_response.text}"
            logger.error(error_msg)
            return {"success": False, "error": error_msg}

    def get_list_items_with_fields(self) -> List[Dict[str, Any]]:
        """Fetch SharePoint list items with custom fields including FileNames"""
        logger.info("Fetching SharePoint list items with custom fields")
        
        try:
            # Get access token
            token = self._get_access_token()
            headers = {
                'Authorization': f'Bearer {token}',
                'Accept': 'application/json'
            }
            
            # Construct site ID from environment configuration
            site_id = settings.SHAREPOINT_SITE_ID
            
            # First, get the list ID for eDMS_DraftDocuments
            lists_url = f"https://graph.microsoft.com/v1.0/sites/{site_id}/lists"
            logger.info(f"Getting lists from: {lists_url}")
            
            lists_response = requests.get(lists_url, headers=headers)
            if lists_response.status_code != 200:
                logger.error(f"Failed to get lists: {lists_response.status_code} {lists_response.text}")
                return []
            
            lists_data = lists_response.json()
            target_list = None
            
            # Find the eDMS_DraftDocuments list
            for list_item in lists_data.get('value', []):
                if list_item.get('displayName') == self.library_name:
                    target_list = list_item
                    break
            
            if not target_list:
                logger.error(f"Could not find list: {self.library_name}")
                return []
            
            list_id = target_list['id']
            logger.info(f"Found list '{self.library_name}' with ID: {list_id}")
            
            # Get list items with expanded fields including lookup fields
            items_url = f"https://graph.microsoft.com/v1.0/sites/{site_id}/lists/{list_id}/items"
            params = {
                'expand': 'fields',
                '$top': 1000  # Increase limit to get more items
            }
            
            logger.info(f"Getting list items from: {items_url}")
            items_response = requests.get(items_url, headers=headers, params=params)
            
            if items_response.status_code != 200:
                logger.error(f"Failed to get list items: {items_response.status_code} {items_response.text}")
                return []
            
            items_data = items_response.json()
            items = items_data.get('value', [])
            logger.info(f"Retrieved {len(items)} list items with fields")
            
            # Process items and extract custom fields
            processed_items = []
            for item in items:
                fields = item.get('fields', {})
                
                # Log available fields for debugging (first item only)
                if len(processed_items) == 0:
                    logger.info(f"Available fields in first item: {list(fields.keys())}")
                    # Log fields that contain 'name' or 'filename' for debugging
                    name_fields = {k: v for k, v in fields.items() if 'name' in k.lower() or 'filename' in k.lower()}
                    logger.info(f"Name/Filename related fields: {name_fields}")
                    # Log FileNames and FileNamesLookupid specifically
                    logger.info(f"FileNames field value: '{fields.get('FileNames', 'NOT_FOUND')}'")
                    logger.info(f"FileNamesLookupid field value: '{fields.get('FileNamesLookupid', 'NOT_FOUND')}'")
                    # Log DisplayName field specifically
                    logger.info(f"DisplayName field value: '{fields.get('DisplayName', 'NOT_FOUND')}'")
                    # Log Title field specifically
                    logger.info(f"Title field value: '{fields.get('Title', 'NOT_FOUND')}'")
                    # Log FileLeafRef field specifically
                    logger.info(f"FileLeafRef field value: '{fields.get('FileLeafRef', 'NOT_FOUND')}'")
                    
                    # Log ALL fields with their values for comprehensive analysis
                    logger.info("=== ALL SHAREPOINT FIELDS AND VALUES ===")
                    for field_name in sorted(fields.keys()):
                        field_value = fields[field_name]
                        # Truncate long values for readability
                        if isinstance(field_value, str) and len(field_value) > 200:
                            display_value = field_value[:200] + "..."
                        else:
                            display_value = field_value
                        logger.info(f"  {field_name}: {display_value}")
                    
                    # Log fields that contain 'name' or 'filename' for debugging
                    name_fields = {k: v for k, v in fields.items() if 'name' in k.lower() or 'filename' in k.lower()}
                    logger.info(f"=== NAME/FILENAME RELATED FIELDS ===")
                    for field_name, field_value in name_fields.items():
                        logger.info(f"  {field_name}: {field_value}")
                    
                    # Look for potential file name fields
                    potential_fields = {k: v for k, v in fields.items() if any(term in k.lower() for term in ['name', 'title', 'display', 'file', 'document'])}
                    logger.info(f"=== POTENTIAL FILE NAME FIELDS ===")
                    for field_name, field_value in potential_fields.items():
                        logger.info(f"  {field_name}: {field_value}")
                    
                    # Log FileNames and FileNamesLookupid specifically
                    logger.info(f"=== SPECIFIC FIELD CHECKS ===")
                    logger.info(f"FileNames field value: '{fields.get('FileNames', 'NOT_FOUND')}'")
                    logger.info(f"FileNamesLookupid field value: '{fields.get('FileNamesLookupid', 'NOT_FOUND')}'")
                    logger.info(f"FileLeafRef field value: '{fields.get('FileLeafRef', 'NOT_FOUND')}'")
                    logger.info(f"Title field value: '{fields.get('Title', 'NOT_FOUND')}'")
                    logger.info("=== END FIELD ANALYSIS ===")
                
                # Extract file information
                file_name = fields.get('FileLeafRef', '')  # SharePoint internal name for file name
                file_names_field = fields.get('FileNames', '')  # Custom FileNames field
                file_names_lookup_id = fields.get('FileNamesLookupid', '')  # FileNames lookup ID field
                
                # Check if it's a folder or file
                content_type = fields.get('ContentType', '')
                is_folder = content_type == 'Folder' or fields.get('FSObjType') == '1'
                
                # Extract folder path from FolderPathText
                folder_path_text = fields.get('FolderPathText', '')
                folder_path = ''
                if folder_path_text:
                    # Extract folder name from full path like "eDMS_DraftDocuments/Log/"
                    # Remove the base path and trailing slash
                    if folder_path_text.startswith('eDMS_DraftDocuments/'):
                        folder_path = folder_path_text.replace('eDMS_DraftDocuments/', '').rstrip('/')
                        # If it's just the base folder, set to empty
                        if not folder_path:
                            folder_path = ''
                
                processed_item = {
                    "id": item.get('id'),
                    "name": file_name,
                    "isFolder": is_folder,
                    "folder_path": folder_path,
                    "fileNames": file_names_field,  # Custom FileNames field (often empty)
                    "fileNamesLookupId": file_names_lookup_id,  # FileNames lookup ID
                    "metadata": {
                        "documentCode": fields.get('DocumentCode', ''),
                        "version": fields.get('Version', ''),
                        "approvalStatus": fields.get('ApprovalStatus', ''),
                        "status": fields.get('Status', ''),
                        "lastModifiedDateTime": fields.get('Modified', ''),
                        "lastModifiedBy": fields.get('Editor', {}).get('LookupValue', 'Unknown') if isinstance(fields.get('Editor'), dict) else fields.get('Editor', 'Unknown'),
                        "webUrl": fields.get('EncodedAbsUrl', ''),
                        "contentType": content_type,
                        "fileDirRef": fields.get('FileDirRef', ''),
                        # Include all custom fields for debugging
                        "allFields": fields
                    }
                }
                
                processed_items.append(processed_item)
            
            # Resolve FileNames lookup values for items that have FileNamesLookupid
            processed_items = self._resolve_filenames_lookup_values(processed_items, headers, site_id)
            
            logger.info(f"Processed {len(processed_items)} items with custom fields")
            return processed_items
            
        except Exception as e:
            logger.exception(f"Error fetching list items with fields: {str(e)}")
            return []
    
    def _resolve_filenames_lookup_values(self, processed_items: List[Dict[str, Any]], headers: Dict[str, str], site_id: str) -> List[Dict[str, Any]]:
        """Resolve FileNames lookup field values by querying the lookup target list"""
        try:
            # Collect all unique lookup IDs that need resolution
            lookup_ids = set()
            for item in processed_items:
                lookup_id = item.get('fileNamesLookupId')
                if lookup_id and str(lookup_id).strip() and str(lookup_id) != '0':
                    lookup_ids.add(str(lookup_id))
            
            if not lookup_ids:
                logger.info("No FileNames lookup IDs found to resolve")
                return processed_items
            
            logger.info(f"Found {len(lookup_ids)} unique FileNames lookup IDs to resolve: {list(lookup_ids)}")
            
            # First, we need to find what list the FileNames field is looking up to
            # This requires getting the list schema to understand the lookup configuration
            
            # Get the eDMS_DraftDocuments list schema to find lookup field configuration
            lists_url = f"https://graph.microsoft.com/v1.0/sites/{site_id}/lists"
            lists_response = requests.get(lists_url, headers=headers)
            
            if lists_response.status_code != 200:
                logger.error(f"Failed to get lists for lookup resolution: {lists_response.status_code}")
                return processed_items
            
            lists_data = lists_response.json()
            target_list = None
            
            # Find the eDMS_DraftDocuments list
            for list_item in lists_data.get('value', []):
                if list_item.get('displayName') == self.library_name:
                    target_list = list_item
                    break
            
            if not target_list:
                logger.error(f"Could not find list: {self.library_name} for lookup resolution")
                return processed_items
            
            list_id = target_list['id']
            
            # Get the list columns to understand the FileNames lookup configuration
            columns_url = f"https://graph.microsoft.com/v1.0/sites/{site_id}/lists/{list_id}/columns"
            columns_response = requests.get(columns_url, headers=headers)
            
            if columns_response.status_code != 200:
                logger.error(f"Failed to get list columns: {columns_response.status_code}")
                return processed_items
            
            columns_data = columns_response.json()
            filenames_column = None
            
            # Find the FileNames column configuration
            for column in columns_data.get('value', []):
                if column.get('name') == 'FileNames':
                    filenames_column = column
                    break
            
            if not filenames_column:
                logger.error("Could not find FileNames column configuration")
                return processed_items
            
            # Check if it's a lookup column and get the lookup list ID
            lookup_config = filenames_column.get('lookup')
            if not lookup_config:
                logger.error("FileNames column is not configured as a lookup field")
                return processed_items
            
            lookup_list_id = lookup_config.get('listId')
            lookup_column_name = lookup_config.get('columnName', 'Title')
            
            if not lookup_list_id:
                logger.error("Could not find lookup list ID for FileNames field")
                return processed_items
            
            logger.info(f"FileNames field looks up to list ID: {lookup_list_id}, column: {lookup_column_name}")
            
            # Now fetch the lookup values from the target list
            lookup_values = {}
            
            # Get items from the lookup list
            lookup_items_url = f"https://graph.microsoft.com/v1.0/sites/{site_id}/lists/{lookup_list_id}/items"
            lookup_params = {
                'expand': 'fields',
                '$top': 1000
            }
            
            lookup_response = requests.get(lookup_items_url, headers=headers, params=lookup_params)
            
            if lookup_response.status_code == 200:
                lookup_data = lookup_response.json()
                lookup_items = lookup_data.get('value', [])
                
                # Build a mapping of ID to display value
                for lookup_item in lookup_items:
                    item_id = str(lookup_item.get('id', ''))
                    fields = lookup_item.get('fields', {})
                    display_value = fields.get(lookup_column_name, fields.get('Title', ''))
                    
                    if item_id and display_value:
                        lookup_values[item_id] = display_value
                
                logger.info(f"Resolved {len(lookup_values)} lookup values from target list")
                
                # Update processed items with resolved lookup values
                for item in processed_items:
                    lookup_id = str(item.get('fileNamesLookupId', ''))
                    if lookup_id in lookup_values:
                        # Update the fileNames field with the resolved value
                        resolved_value = lookup_values[lookup_id]
                        item['fileNames'] = resolved_value
                        item['fileNamesResolved'] = resolved_value  # Keep a separate field for clarity
                        logger.info(f"Resolved FileNames lookup ID {lookup_id} to: '{resolved_value}'")
            else:
                logger.error(f"Failed to get lookup list items: {lookup_response.status_code}")
            
            return processed_items
            
        except Exception as e:
            logger.exception(f"Error resolving FileNames lookup values: {str(e)}")
            return processed_items
