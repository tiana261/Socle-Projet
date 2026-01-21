import requests
import json
import logging

# Set up logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

def test_users_endpoint():
    """Test the users list debug endpoint."""
    try:
        logger.info("Testing users list endpoint...")
        # Use the service name as hostname in Docker network
        response = requests.get('http://backend:8000/api/v1/debug/edms-users-list-debug')
        logger.info(f"Status code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            logger.info(f"Success: {data.get('success', False)}")
            logger.info(f"Total users: {data.get('total_count', 0)}")
            logger.info(f"Users on this page: {len(data.get('users', []))}")
            
            # Print first few users
            for i, user in enumerate(data.get('users', [])[:3]):
                logger.info(f"User {i+1}: {json.dumps(user)}")
        else:
            logger.error(f"Error response: {response.text}")
    except Exception as e:
        logger.error(f"Error testing users endpoint: {str(e)}")

def test_process_endpoint():
    """Test the process list debug endpoint."""
    try:
        logger.info("Testing process list endpoint...")
        # Use the service name as hostname in Docker network
        response = requests.get('http://backend:8000/api/v1/debug/edms-process-list-debug')
        logger.info(f"Status code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            logger.info(f"Success: {data.get('success', False)}")
            logger.info(f"Total processes: {data.get('total_count', 0)}")
            logger.info(f"Processes on this page: {len(data.get('processes', []))}")
            
            # Print first few processes
            for i, process in enumerate(data.get('processes', [])[:3]):
                logger.info(f"Process {i+1}: {json.dumps(process)}")
        else:
            logger.error(f"Error response: {response.text}")
    except Exception as e:
        logger.error(f"Error testing process endpoint: {str(e)}")

if __name__ == "__main__":
    test_users_endpoint()
    print("\n" + "-" * 50 + "\n")
    test_process_endpoint()
