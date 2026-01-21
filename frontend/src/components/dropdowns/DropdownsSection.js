import React, { useState } from 'react';
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { Dropdown } from './Dropdown';

export const DropdownsSection = () => {
  const [selectedValue1, setSelectedValue1] = useState('');
  const [selectedValue2, setSelectedValue2] = useState('');
  const [selectedValue3, setSelectedValue3] = useState('');

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 6, p: 4 }}>
      <Box>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>Dropdown Component</Typography>
        <Typography variant="body2" sx={{ color: '#596574' }}>
          A flexible dropdown component with support for light/dark themes, multiple sizes, and display types.
        </Typography>
      </Box>

      <Box>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Properties</Typography>
        <TableContainer sx={{ border: '1px solid #E5E5E7', borderRadius: 1 }}>
          <Table size="small">
            <TableHead sx={{ bgcolor: '#F8F9FB' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 600, fontSize: '14px' }}>Property</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: '14px' }}>Type</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: '14px' }}>Default</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: '14px' }}>Description</TableCell>
              </TableRow>
            </TableHead>
            <TableBody sx={{ bgcolor: 'white' }}>
              <TableRow>
                <TableCell sx={{ fontFamily: 'monospace', fontSize: '13px' }}>type</TableCell>
                <TableCell sx={{ fontSize: '13px', color: '#596574' }}>'button' | 'icon' | 'link' | 'link-icon'</TableCell>
                <TableCell sx={{ fontSize: '13px', color: '#596574' }}>'button'</TableCell>
                <TableCell sx={{ fontSize: '13px', color: '#596574' }}>Display type of the dropdown</TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ fontFamily: 'monospace', fontSize: '13px' }}>size</TableCell>
                <TableCell sx={{ fontSize: '13px', color: '#596574' }}>'small' | 'medium'</TableCell>
                <TableCell sx={{ fontSize: '13px', color: '#596574' }}>'medium'</TableCell>
                <TableCell sx={{ fontSize: '13px', color: '#596574' }}>Dropdown size (small: 40px, medium: 46px)</TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ fontFamily: 'monospace', fontSize: '13px' }}>theme</TableCell>
                <TableCell sx={{ fontSize: '13px', color: '#596574' }}>'light' | 'dark'</TableCell>
                <TableCell sx={{ fontSize: '13px', color: '#596574' }}>'light'</TableCell>
                <TableCell sx={{ fontSize: '13px', color: '#596574' }}>Color theme</TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ fontFamily: 'monospace', fontSize: '13px' }}>searchable</TableCell>
                <TableCell sx={{ fontSize: '13px', color: '#596574' }}>boolean</TableCell>
                <TableCell sx={{ fontSize: '13px', color: '#596574' }}>false</TableCell>
                <TableCell sx={{ fontSize: '13px', color: '#596574' }}>Enable search functionality</TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ fontFamily: 'monospace', fontSize: '13px' }}>multiple</TableCell>
                <TableCell sx={{ fontSize: '13px', color: '#596574' }}>boolean</TableCell>
                <TableCell sx={{ fontSize: '13px', color: '#596574' }}>false</TableCell>
                <TableCell sx={{ fontSize: '13px', color: '#596574' }}>Enable multi-selection mode</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      <Box>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>Usage - Interactive Examples</Typography>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Box sx={{ p: 3, border: '1px solid #E5E5E7', borderRadius: 2, bgcolor: 'white' }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>Basic Button Dropdown</Typography>
            <Typography variant="body2" sx={{ color: '#596574', mb: 2 }}>
              A standard dropdown with a list. Selected: <strong>{selectedValue1 || 'None'}</strong>
            </Typography>
            <Dropdown
              type="button"
              size="medium"
              theme="light"
              headline="Select an option"
              placeholder="Choose..."
              selectedValue={selectedValue1}
              onSelect={setSelectedValue1}
            />
          </Box>

          <Box sx={{ p: 3, border: '1px solid #E5E5E7', borderRadius: 2, bgcolor: 'white' }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>Dropdown with Custom Items</Typography>
            <Typography variant="body2" sx={{ color: '#596574', mb: 2 }}>
              Customize the list items. Selected: <strong>{selectedValue2 || 'None'}</strong>
            </Typography>
            <Dropdown
              type="button"
              size="medium"
              theme="light"
              headline="Language"
              placeholder="Select a language"
              items={[
                { label: 'French', value: 'fr' },
                { label: 'English', value: 'en' },
                { label: 'Spanish', value: 'es' },
                { label: 'German', value: 'de' }
              ]}
              selectedValue={selectedValue2}
              onSelect={setSelectedValue2}
            />
          </Box>

          <Box sx={{ p: 3, border: '1px solid #E5E5E7', borderRadius: 2, bgcolor: 'white' }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>Dropdown Link Style</Typography>
            <Typography variant="body2" sx={{ color: '#596574', mb: 2 }}>
              Minimal style for links and navigation
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Dropdown type="link" size="medium" theme="light" placeholder="Options" />
              <Dropdown type="link" size="small" theme="light" placeholder="Menu" />
            </Box>
          </Box>

          <Box sx={{ p: 3, border: '1px solid #E5E5E7', borderRadius: 2, bgcolor: 'white' }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>Dropdown Icon (Menu)</Typography>
            <Typography variant="body2" sx={{ color: '#596574', mb: 2 }}>
              Three-dot menu for contextual actions. Selected: <strong>{selectedValue3 || 'None'}</strong>
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Dropdown
                type="icon"
                size="medium"
                theme="light"
                items={[
                  { label: 'Edit', value: 'edit' },
                  { label: 'Duplicate', value: 'duplicate' },
                  { label: 'Delete', value: 'delete' }
                ]}
                selectedValue={selectedValue3}
                onSelect={setSelectedValue3}
              />
              <Dropdown
                type="link-icon"
                size="medium"
                theme="light"
                items={[
                  { label: 'Export', value: 'export' },
                  { label: 'Share', value: 'share' },
                  { label: 'Print', value: 'print' }
                ]}
              />
            </Box>
          </Box>

          <Box sx={{ p: 3, border: '1px solid #E5E5E7', borderRadius: 2, bgcolor: 'white' }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>Searchable Dropdown</Typography>
            <Typography variant="body2" sx={{ color: '#596574', mb: 2 }}>
              Dropdown with search for long lists
            </Typography>
            <Dropdown
              type="button"
              size="medium"
              theme="light"
              headline="Country"
              placeholder="Search a country..."
              searchable={true}
              items={[
                { label: 'France', value: 'fr' },
                { label: 'Germany', value: 'de' },
                { label: 'Italy', value: 'it' },
                { label: 'Spain', value: 'es' },
                { label: 'Belgium', value: 'be' },
                { label: 'Switzerland', value: 'ch' },
                { label: 'Austria', value: 'at' },
                { label: 'Netherlands', value: 'nl' }
              ]}
            />
          </Box>

          <Box sx={{ p: 3, border: '1px solid #E5E5E7', borderRadius: 2, bgcolor: 'white' }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>Multi-Select Dropdown</Typography>
            <Typography variant="body2" sx={{ color: '#596574', mb: 2 }}>
              Multiple selection with item toggling
            </Typography>
            <Dropdown
              type="button"
              size="medium"
              theme="light"
              headline="Permissions"
              placeholder="Select permissions..."
              multiple={true}
              searchable={true}
              items={[
                { label: 'Read', value: 'read' },
                { label: 'Write', value: 'write' },
                { label: 'Delete', value: 'delete' },
                { label: 'Admin', value: 'admin' }
              ]}
            />
          </Box>
        </Box>
      </Box>

      <Box>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Variants - Sizes and Themes</Typography>
        <Typography variant="body2" sx={{ color: '#596574', mb: 3 }}>
          All available combinations of sizes and themes
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 3 }}>Light Theme</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Box>
                <Typography variant="caption" sx={{ color: '#979AA0', fontWeight: 500, mb: 1, display: 'block' }}>
                  Button - Medium
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Dropdown type="button" size="medium" theme="light" headline="Headline" placeholder="Dropdown" />
                  <Dropdown type="button" size="medium" theme="light" headline="Headline" placeholder="Dropdown" selectedValue="item1" />
                </Box>
              </Box>

              <Box>
                <Typography variant="caption" sx={{ color: '#979AA0', fontWeight: 500, mb: 1, display: 'block' }}>
                  Button - Small
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Dropdown type="button" size="small" theme="light" headline="Headline" placeholder="Dropdown" />
                  <Dropdown type="button" size="small" theme="light" headline="Headline" placeholder="Dropdown" selectedValue="item1" />
                </Box>
              </Box>

              <Box>
                <Typography variant="caption" sx={{ color: '#979AA0', fontWeight: 500, mb: 1, display: 'block' }}>
                  Link - Medium & Small
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <Dropdown type="link" size="medium" theme="light" placeholder="Dropdown" />
                  <Dropdown type="link" size="small" theme="light" placeholder="Dropdown" />
                </Box>
              </Box>

              <Box>
                <Typography variant="caption" sx={{ color: '#979AA0', fontWeight: 500, mb: 1, display: 'block' }}>
                  Icon - Medium & Small
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <Dropdown type="icon" size="medium" theme="light" />
                  <Dropdown type="link-icon" size="medium" theme="light" />
                  <Dropdown type="icon" size="small" theme="light" />
                  <Dropdown type="link-icon" size="small" theme="light" />
                </Box>
              </Box>
            </Box>
          </Box>

          <Box sx={{ bgcolor: '#181818', p: 4, borderRadius: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 3, color: '#F9F9F9' }}>Dark Theme</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Box>
                <Typography variant="caption" sx={{ color: '#979AA0', fontWeight: 500, mb: 1, display: 'block' }}>
                  Button - Medium
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Dropdown type="button" size="medium" theme="dark" headline="Headline" placeholder="Dropdown" />
                  <Dropdown type="button" size="medium" theme="dark" headline="Headline" placeholder="Dropdown" selectedValue="item1" />
                </Box>
              </Box>

              <Box>
                <Typography variant="caption" sx={{ color: '#979AA0', fontWeight: 500, mb: 1, display: 'block' }}>
                  Button - Small
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Dropdown type="button" size="small" theme="dark" headline="Headline" placeholder="Dropdown" />
                  <Dropdown type="button" size="small" theme="dark" headline="Headline" placeholder="Dropdown" selectedValue="item1" />
                </Box>
              </Box>

              <Box>
                <Typography variant="caption" sx={{ color: '#979AA0', fontWeight: 500, mb: 1, display: 'block' }}>
                  Link - Medium & Small
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <Dropdown type="link" size="medium" theme="dark" placeholder="Dropdown" />
                  <Dropdown type="link" size="small" theme="dark" placeholder="Dropdown" />
                </Box>
              </Box>

              <Box>
                <Typography variant="caption" sx={{ color: '#979AA0', fontWeight: 500, mb: 1, display: 'block' }}>
                  Icon - Medium & Small
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <Dropdown type="icon" size="medium" theme="dark" />
                  <Dropdown type="link-icon" size="medium" theme="dark" />
                  <Dropdown type="icon" size="small" theme="dark" />
                  <Dropdown type="link-icon" size="small" theme="dark" />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default DropdownsSection;
