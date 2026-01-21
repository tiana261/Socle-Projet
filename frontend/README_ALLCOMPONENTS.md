# AllComponents - Design System Showcase

## Quick Start

### 1. Install Dependencies

```bash
cd c:\Projects\EDMS\vision-edms\frontend
npm install
```

### 2. Start Development Server

```bash
npm start
```

### 3. Access the Page

Open your browser and navigate to:
```
http://localhost:3000/all-components
```

## What is AllComponents?

AllComponents is a comprehensive design system showcase page that displays all UI components used in the vision-edms application. It serves as:

- **Component Library**: Visual catalog of all available components
- **Design Reference**: Standardized design patterns and styles
- **Developer Tool**: Interactive examples with code snippets
- **Documentation**: Usage guidelines for each component

## Features

### Currently Available

✅ **Color System**
- Primary colors (Coral, Fushia)
- Secondary colors (Error, Warning, Success, Ocean Blue)
- Neutral and Gray scales
- Base colors (Black, White)

✅ **Gradient System**
- Main gradients
- Pastel gradients
- Configurable angles and color stops

✅ **Internationalization**
- English (en)
- French (fr)
- Easy language switching

✅ **Theme Support**
- Light theme (default)
- Dark theme (ready for implementation)
- MUI integration

### Coming Soon

⏳ Typography styles
⏳ Effect styles (shadows, borders)
⏳ Button variants
⏳ Form components
⏳ Navigation components
⏳ Data display components

## Component Categories

The AllComponents page organizes components into 23 categories:

1. **Colors** - Color palette and tokens
2. **Gradients** - Gradient definitions
3. **Typography 1** - Primary typography styles
4. **Typography 2** - Secondary typography styles
5. **Effect Styles** - Shadows, borders, effects
6. **Buttons** - Button variants and states
7. **Labels & Tags** - Label components
8. **Breadcrumbs** - Navigation breadcrumbs
9. **Pagination & Steppers** - Pagination controls
10. **Sliders** - Slider components
11. **Date Picker** - Date selection
12. **Progress Indicator** - Progress bars
13. **Radio Group** - Radio button groups
14. **Alerts** - Alert messages
15. **Input Fields** - Text inputs
16. **Checkboxes** - Checkbox components
17. **Toggles** - Toggle switches
18. **Accordions** - Collapsible sections
19. **Tooltips** - Tooltip overlays
20. **Tabs** - Tab navigation
21. **Dropdowns** - Dropdown menus
22. **Freeze Block** - Freeze block component
23. **Standard Table** - Data tables

## Using Components

### Import Components

```javascript
// Colors
import { ColorPalette, ColorSection } from './components/colors';

// Gradients
import { GradientPalette, GradientSection } from './components/gradients';

// Theme
import { ColorTokens, GradientTokens } from './theme';
```

### Use in Your Code

```javascript
import { Box } from '@mui/material';
import { ColorTokens } from './theme';

function MyComponent() {
  return (
    <Box sx={{
      backgroundColor: ColorTokens.coral[600],
      color: ColorTokens.base.white,
      padding: 2,
      borderRadius: 1
    }}>
      Styled with design tokens
    </Box>
  );
}
```

### Access Translations

```javascript
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation();
  
  return (
    <h1>{t('allComponents.title')}</h1>
  );
}
```

## Technology Stack

- **React** 18.2.0
- **Material-UI (MUI)** 5.17.1
- **Emotion** (CSS-in-JS)
- **react-i18next** (Internationalization)
- **Lucide React** (Icons)
- **dayjs** (Date handling)

## File Structure

```
src/
├── components/
│   ├── colors/           # Color components
│   └── gradients/        # Gradient components
├── i18n/
│   ├── config.js         # i18n configuration
│   └── locales/          # Translation files
├── pages/
│   └── AllComponents.js  # Main page
├── theme/
│   ├── colors.js         # Color tokens
│   ├── appColors.js      # App color mappings
│   ├── palette.js        # Theme palettes
│   └── index.js          # Theme exports
├── App.js                # Main app
├── AppWithProviders.js   # App with providers
└── index.js              # Entry point
```

## Navigation

The AllComponents page includes:

- **Quick Links**: Jump to any component section
- **Section Headers**: Clear category organization
- **Scroll Anchors**: Smooth scrolling to sections
- **Responsive Layout**: Works on all screen sizes

## Customization

### Change Theme Colors

Edit `src/theme/colors.js`:

```javascript
export const ColorTokens = {
  coral: {
    600: '#YOUR_COLOR',
    // ...
  }
};
```

### Add Translations

Edit `src/i18n/locales/en.json`:

```json
{
  "allComponents": {
    "sections": {
      "yourSection": "Your Section Name"
    }
  }
}
```

### Add New Component Section

1. Create component in `src/components/`
2. Import in `AllComponents.js`
3. Add to `renderSectionContent()`
4. Add translation key

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lazy loading ready
- Optimized rendering
- Minimal bundle size for current components

## Accessibility

- Semantic HTML
- ARIA labels (where applicable)
- Keyboard navigation support
- Screen reader friendly

## Known Issues

1. **PowerShell Execution Policy**: May need to adjust execution policy to run npm commands
2. **Component Placeholders**: Most components show placeholder text until migrated
3. **Dark Theme**: Theme switching UI not yet implemented

## Roadmap

### Phase 1 (Current)
- [x] Setup foundation
- [x] Migrate colors
- [x] Migrate gradients

### Phase 2
- [ ] Migrate typography
- [ ] Migrate effect styles
- [ ] Migrate buttons

### Phase 3
- [ ] Migrate form components
- [ ] Migrate navigation components
- [ ] Migrate data display components

## Contributing

To add new components:

1. Copy from ets-core source
2. Convert TypeScript to JavaScript
3. Update imports
4. Add to AllComponents page
5. Test thoroughly

## License

Part of the vision-edms project.

## Contact

For questions or issues, refer to the main project documentation.

---

**Version**: 1.0.0 (Initial Migration)
**Last Updated**: January 13, 2026
