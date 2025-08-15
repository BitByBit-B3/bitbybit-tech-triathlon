# Centralized Styles System

This directory contains all the centralized styles for the BitByBit Tech Triathlon app. All styles are organized by category and use consistent design tokens.

## 📁 File Structure

```
src/styles/
├── index.ts          # Main export file
├── common.ts         # Common styles, colors, typography, spacing
├── buttons.ts        # Button styles
├── forms.ts          # Form input styles
├── cards.ts          # Card and list item styles
├── headers.ts        # Header and navigation styles
├── fileUpload.ts     # File upload component styles
├── navigation.ts     # Navigation and screen layout styles
├── services.ts       # Services screen specific styles
└── README.md         # This documentation
```

## 🎨 Design Tokens

### Colors
```typescript
colors = {
  primary: '#000000',        // Main brand color
  secondary: '#666666',      // Secondary text
  accent: '#007AFF',         // Interactive elements
  background: '#FFFFFF',     // Main background
  backgroundLight: '#F8F9FA', // Light backgrounds
  success: '#28A745',        // Success states
  error: '#DC3545',          // Error states
  warning: '#FFC107',        // Warning states
  // ... more colors
}
```

### Spacing
```typescript
spacing = {
  xs: 4,    // Extra small
  sm: 8,    // Small
  md: 12,   // Medium
  lg: 16,   // Large
  xl: 20,   // Extra large
  xxl: 24,  // 2x large
  xxxl: 32, // 3x large
  huge: 40, // Huge
}
```

### Typography
```typescript
typography = {
  h1: { fontSize: 28, fontWeight: 'bold' },
  h2: { fontSize: 24, fontWeight: 'bold' },
  h3: { fontSize: 20, fontWeight: 'bold' },
  h4: { fontSize: 18, fontWeight: '600' },
  body: { fontSize: 16 },
  bodySmall: { fontSize: 14 },
  caption: { fontSize: 12 },
  label: { fontSize: 14, fontWeight: '500' },
  button: { fontSize: 16, fontWeight: '600' },
}
```

### Border Radius
```typescript
borderRadius = {
  sm: 4,    // Small
  md: 8,    // Medium
  lg: 12,   // Large
  xl: 16,   // Extra large
  xxl: 20,  // 2x large
  round: 50, // Round
}
```

## 🔧 Usage

### Import Styles
```typescript
import { 
  commonStyles, 
  buttonStyles, 
  colors, 
  spacing,
  typography 
} from '../styles';
```

### Use in Components
```typescript
const MyComponent = () => (
  <View style={commonStyles.container}>
    <Text style={typography.h1}>Title</Text>
    <TouchableOpacity style={buttonStyles.primary}>
      <Text style={buttonStyles.primaryText}>Button</Text>
    </TouchableOpacity>
  </View>
);
```

### Combine Styles
```typescript
const combinedStyle = [
  commonStyles.container,
  { backgroundColor: colors.backgroundLight }
];
```

## 📱 Style Categories

### 1. Common Styles (`common.ts`)
- **Layout**: `container`, `content`, `center`, `row`
- **Spacing**: `paddingHorizontal`, `marginBottom`, etc.
- **Shadows**: `shadow`, `shadowLight`
- **Borders**: `border`, `borderRadius`

### 2. Button Styles (`buttons.ts`)
- **Primary**: `primary`, `primaryText`
- **Secondary**: `secondary`, `secondaryText`
- **States**: `success`, `danger`, `small`
- **Icons**: `icon`, `iconSmall`
- **Chips**: `chip`, `chipActive`

### 3. Form Styles (`forms.ts`)
- **Inputs**: `input`, `inputFocused`, `inputError`
- **Labels**: `label`, `errorText`, `helperText`
- **Checkboxes**: `checkbox`, `checkboxSelected`
- **Pickers**: `pickerContainer`, `pickerOption`

### 4. Card Styles (`cards.ts`)
- **Cards**: `card`, `cardSmall`, `listCard`
- **List Items**: `listItem`, `listItemIcon`
- **Status Badges**: `statusBadge`, `statusPending`
- **Content**: `cardTitle`, `cardSubtitle`

### 5. Header Styles (`headers.ts`)
- **Navigation**: `container`, `leftSection`, `center`
- **Buttons**: `iconButton`, `profileButton`
- **Text**: `title`, `iconText`
- **Welcome**: `welcomeSection`, `welcomeTitle`

### 6. File Upload Styles (`fileUpload.ts`)
- **Container**: `container`, `header`
- **Upload Button**: `uploadButton`, `uploadButtonText`
- **File Preview**: `filePreview`, `imagePreview`
- **Progress**: `progressBar`, `progressFill`

### 7. Navigation Styles (`navigation.ts`)
- **Headers**: `header`, `backButton`, `title`
- **Submit**: `submitButton`, `submitButtonText`
- **Layout**: `description`, `submitSection`
- **Dividers**: `divider`, `dividerLine`

### 8. Services Styles (`services.ts`)
- **Tabs**: `tabContainer`, `tab`, `activeTab`
- **Service Cards**: `serviceCard`, `servicesGrid`
- **Active Services**: `activeServiceCard`, `activeServiceHeader`
- **Status**: `statusPending`, `statusInProgress`

## 🚀 Best Practices

### 1. Use Design Tokens
```typescript
// ✅ Good - Uses design tokens
<View style={{ padding: spacing.lg, backgroundColor: colors.background }}>

// ❌ Bad - Hardcoded values
<View style={{ padding: 16, backgroundColor: '#FFFFFF' }}>
```

### 2. Extend Existing Styles
```typescript
// ✅ Good - Extends typography
const customText = { ...typography.body, color: colors.accent };

// ❌ Bad - Duplicates styles
const customText = { fontSize: 16, color: '#007AFF' };
```

### 3. Combine Styles Properly
```typescript
// ✅ Good - Array of styles
<View style={[commonStyles.container, { marginTop: spacing.xl }]}>

// ❌ Bad - Object spread (can cause issues)
<View style={{ ...commonStyles.container, marginTop: 20 }}>
```

### 4. Use Semantic Names
```typescript
// ✅ Good - Semantic naming
<Text style={typography.h1}>Main Title</Text>
<Text style={typography.caption}>Helper text</Text>

// ❌ Bad - Generic naming
<Text style={{ fontSize: 28, fontWeight: 'bold' }}>Main Title</Text>
```

## 🔄 Adding New Styles

### 1. Create New Style File
```typescript
// src/styles/newCategory.ts
import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from './common';

export const newCategoryStyles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  // ... more styles
});
```

### 2. Export from Index
```typescript
// src/styles/index.ts
export * from './newCategory';
```

### 3. Use in Components
```typescript
import { newCategoryStyles } from '../styles';

<View style={newCategoryStyles.container}>
  {/* content */}
</View>
```

## 🎯 Migration Guide

### From Inline Styles
```typescript
// Before - Inline styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
});

// After - Centralized styles
import { commonStyles, spacing } from '../styles';

<View style={[commonStyles.container, { padding: spacing.lg }]}>
```

### From Component-Specific Styles
```typescript
// Before - Component styles
const componentStyles = StyleSheet.create({
  button: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
  },
});

// After - Centralized button styles
import { buttonStyles } from '../styles';

<TouchableOpacity style={buttonStyles.primary}>
```

## 🧪 Testing Styles

### Visual Testing
- Test on different screen sizes
- Verify dark/light mode compatibility
- Check accessibility (contrast ratios)

### Code Quality
- Ensure consistent naming conventions
- Verify no duplicate styles
- Check for unused styles

## 📚 Resources

- [React Native StyleSheet Documentation](https://reactnative.dev/docs/stylesheet)
- [Design System Best Practices](https://www.designsystem.digital.gov/)
- [Material Design Guidelines](https://material.io/design)

## 🤝 Contributing

When adding new styles:
1. Follow existing naming conventions
2. Use design tokens from `common.ts`
3. Add to appropriate category file
4. Update this documentation
5. Test across different components

---

**Remember**: The goal is to have a single source of truth for all styles, making the app consistent and maintainable!
