# New Agent Challenge: Rebuild Profile Screen with Figma Integration

## 🎯 **Your Mission**
Rebuild the profile screen from scratch using the existing Angular component library and Figma Code Connect integration. You have access to a fully-featured component library and Figma MCP server for design specifications.

## 🔍 **Current State**
- **Working Example**: Available at `/## 📖 **Key Files to Reference**

- `AGENT_TEST_README.md` - Comprehensive project overview
- `projects/demo-app/src/app/profile-example/profile.component.ts` - Working implementation
- `projects/my-lib/src/public-api.ts` - Available component exports
- `projects/my-lib/src/lib/styles/_theme.scss` - Design tokens

---

## 🎯 **Mission Complete When...**

Your task is complete when you have successfully:
1. **Analyzed** the Figma design using MCP tools
2. **Created** a new profile component that matches the design
3. **Added** the component to routing for access
4. **Tested** that it loads correctly in the browser
5. **Validated** that it matches the Figma specifications

**Note**: Your job is to BUILD and VALIDATE the component. Do not remove or clean up the component after creation - leave it in place for testing and review.

---

**Ready to start?** Begin by analyzing the Figma design and then create your new profile component! 🎯oute (ProfileExampleComponent)
- **Your Goal**: Create a NEW profile component that matches the Figma design
- **Component Library**: Fully built and ready to use
- **Figma Integration**: MCP server running on `http://127.0.0.1:3845/sse`

## 📋 **Step-by-Step Approach**

### 1. **Analyze the Target Design**
- **Figma URL**: https://www.figma.com/design/gFn35ORSKDlheWGqDdN4T8/B-West-Material-3-Design-Kit--Community-?node-id=59800-64153
- Use `mcp_figma_dev_mod_get_screenshot` to see the visual layout
- Use `mcp_figma_dev_mod_get_code` to extract component specifications

### 2. **Discover Available Components**
The component library (`my-lib`) provides these components:
```typescript
// Available imports from 'my-lib'
import { AcmeButtonComponent } from 'my-lib';
import { AcmeFormFieldComponent } from 'my-lib';
import { AcmeNavigationRailComponent } from 'my-lib';
import { AcmeNavigationItemComponent } from 'my-lib';
import { AcmeFabComponent } from 'my-lib';
import { AcmeAppBarComponent } from 'my-lib';
```

### 3. **Reference Material**
- **Example Implementation**: `projects/demo-app/src/app/profile-example/profile.component.ts`
- **Design Tokens**: `projects/my-lib/src/lib/styles/_theme.scss`
- **Figma Connect Files**: `projects/my-lib/src/figma/` directory

### 4. **Create New Profile Component**
- Create: `projects/demo-app/src/app/profile/profile.component.ts`
- Selector: `app-profile`
- Class: `ProfileComponent`

## ⚠️ **File Creation Guidelines**

### **Recommended Approach for Component Creation**
When creating new Angular components, use the standard file creation tools:

1. **Create directory structure**: Use `create_directory` or similar tools
2. **Create component files**: Use `create_file` for TypeScript components
3. **Verify creation**: Use `read_file` to confirm file contents are correct

**Best practices:**
- Use standard VS Code file creation tools for reliability
- Create components in the appropriate directory structure
- Verify imports and syntax after creation

## 🛣️ **Route Management**

### **Adding New Component Routes**
When adding your new profile component:

1. **Use alias imports** to avoid naming conflicts:
```typescript
import { ProfileComponent as NewProfileComponent } from './profile/profile.component';
```

2. **Use descriptive route paths**:
```typescript
{ path: 'profile-new', component: NewProfileComponent }
```

3. **Access your component at**: `http://localhost:4200/profile-new`

## 🔧 **Available Tools & Resources**

### **Figma MCP Tools**
- `mcp_figma_dev_mod_get_code` - Extract component code/props
- `mcp_figma_dev_mod_get_screenshot` - Visual context
- `mcp_figma_dev_mod_get_metadata` - Component structure

### **Key Figma Node IDs**
- **Navigation Rail**: `59800-64153` (main layout)
- **FAB Button**: `57998-43426` (floating action button)
- **Button**: `57994-2227` (form submit button)
- **Navigation Item**: `58016-36303` (individual nav items)

### **Design System**
- **Primary Color**: `#6750a4`
- **Surface**: `#fef7ff`
- **Typography**: Material Design 3 with Roboto
- **Spacing**: 8px grid system

### **Component Usage Examples**

#### **Button Component**
```html
<!-- Correct: Label passed as content -->
<acme-button variant="filled" color="primary" class="submit-button">
  Save Profile
</acme-button>

<!-- Available variants: filled, raised, outlined, text -->
```

#### **Form Field Component**
```html
<!-- Basic form field -->
<acme-form-field 
  labelText="First Name"
  placeholderText="Enter your first name"
  supportingText="Supporting text"
  style="Filled">
</acme-form-field>

<!-- With icons -->
<acme-form-field 
  labelText="Search"
  placeholderText="Search for something..."
  supportingText="Use keywords to find what you need"
  style="Filled"
  leadingIcon="True"
  trailingIcon="True">
</acme-form-field>

<!-- Disabled state -->
<acme-form-field 
  labelText="Email"
  placeholderText="user@example.com"
  supportingText="Cannot be changed"
  style="Filled"
  state="Disabled">
</acme-form-field>
```

#### **Navigation Rail Component**
```html
<!-- Navigation rail includes FAB and navigation items automatically -->
<acme-navigation-rail></acme-navigation-rail>
```

## � **Component Properties Quick Reference**

### **AcmeFormFieldComponent**
```typescript
// Required props
labelText: string
style: "Filled" | "Outlined"

// Optional props  
placeholderText?: string
supportingText?: string
type?: "text" | "email" | "password"
state?: "Default" | "Error" | "Disabled"
leadingIcon?: "True" | "False"
trailingIcon?: "True" | "False"
inputText?: string (for pre-filled values)
errorText?: string (shown when state="Error")
```

### **AcmeButtonComponent**
```typescript
// Required props
variant: "filled" | "raised" | "outlined" | "text"
color: "primary" | "secondary"

// Content projection (not props)
// Use: <acme-button>Button Text</acme-button>
// Not: <acme-button label="Button Text"></acme-button>
```

### **AcmeAppBarComponent**
```typescript
// Required props
title: string

// Usage: <acme-app-bar title="Profile"></acme-app-bar>
```

## �📐 **Layout Requirements**

Based on the example, the profile screen should have:

1. **Chrome Browser Bar** (decorative header)
2. **Navigation Rail** (left sidebar with menu, FAB, nav items)
3. **Main Content Area**:
   - App bar with "Profile" title
   - Form container with multiple form fields
   - Submit button

### **Form Fields Required**:
- First Name (filled style)
- Last Name (filled style)  
- Email (filled style, disabled state)
- Password (filled style, password type)
- Confirm Password (filled style, disabled state)
- Search (filled style, with leading/trailing icons)

## 🎨 **Styling Approach**

### **Use Design Tokens**
The theme system provides CSS custom properties:
```scss
// Available in _theme.scss
--m3-sys-light-primary: #6750a4;
--m3-sys-light-surface: #fef7ff;
--m3-body-large-font: 'Roboto', sans-serif;
// ... and many more
```

### **Component Styling**
- Components use `ViewEncapsulation.None` for deep styling
- Material Design 3 aligned with `!important` overrides
- Responsive design with mobile-first approach

## ✅ **Success Criteria**

Your rebuilt profile component should:
- [ ] **Visual Match**: Exactly match the Figma design layout and styling
- [ ] **Component Usage**: Use existing component library (AcmeButtonComponent, AcmeFormFieldComponent, etc.)
- [ ] **Form Implementation**: Include all 4 form fields (First Name, Last Name, Email, Password) with proper styling
- [ ] **Navigation**: Working navigation rail with FAB button
- [ ] **Routing**: Accessible via new route (e.g., `/profile-new`)
- [ ] **Styling**: Apply correct Material Design 3 colors and typography
- [ ] **Compilation**: Build and run without TypeScript or runtime errors
- [ ] **Browser Test**: Component loads and displays correctly in the browser

## 🚀 **Getting Started Commands**

```bash
# Build the library (if needed)
ng build my-lib

# Start development server
npm run start

# Build demo app
ng build demo-app
```

## 💡 **Pro Tips**

1. **Start with the Figma analysis** - Get the visual context first
2. **Reference the example** - Don't reinvent, adapt the working patterns
3. **Import components from 'my-lib'** - Everything is pre-built
4. **Use ViewEncapsulation.None** - If you need custom styling
5. **Check the console** - Form field debug logs show current state

## 🔧 **Common Issues & Solutions**

### **Button Label Not Showing**
```html
<!-- ❌ Wrong: Using attribute -->
<acme-button variant="filled" label="Save Profile"></acme-button>

<!-- ✅ Correct: Using content projection -->
<acme-button variant="filled" color="primary">
  Save Profile
</acme-button>
```

### **Button Styling Issues**
- Ensure you're using the correct variant: `variant="filled"`
- Always set the color: `color="primary"`
- Add the CSS class for additional styling: `class="submit-button"`

**Required CSS for submit button:**
```scss
.submit-button {
  align-self: flex-end;
  margin-top: 20px;
  min-width: 120px;
  min-height: 40px;
}

.submit-button button {
  background-color: #6750a4 !important;
  color: white !important;
}
```

### **Form Layout Issues**
- Use the same CSS structure as the example component
- Form fields should be in a `.form-fields` container with proper gap spacing
- Button should be aligned to the right with `align-self: flex-end`

**Required CSS for form layout:**
```scss
.form-content {
  display: flex;
  flex-direction: column;
  gap: 40px;
  align-items: flex-end;
  justify-content: flex-start;
  width: 371px;
}

.form-fields {
  display: flex;
  flex-direction: column;
  gap: 32px;
  align-items: flex-start;
  justify-content: flex-start;
  width: 100%;
  min-height: 400px;
}
```

### **Missing Chrome Bar**
The decorative browser header should be included for visual consistency:
```html
<div class="chrome-bar">
  <div class="chrome-icons">
    <div class="chrome-icon">←</div>
    <div class="chrome-icon">→</div>
    <div class="chrome-icon">↻</div>
  </div>
  <div class="address-bar">
    <div class="url-section">
      <div class="lock-icon">🔒</div>
      <span class="url-text">www.url.com</span>
    </div>
    <div class="star-icon">⭐</div>
  </div>
  <div class="avatar">M</div>
  <div class="more-icon">⋮</div>
</div>
```

## � **Troubleshooting**

### **File Creation Issues**
If you encounter file corruption or duplication:
- Use standard VS Code file creation tools
- Always verify file contents after creation with `read_file`
- Ensure proper directory structure before creating files

### **Development Server Issues**
- If server won't start: `pkill -f "ng serve"` then `npm run start`
- If hot reload fails: restart the server completely

### **Import Path Issues**
Use the full relative path for component imports:
```typescript
import { AcmeButtonComponent } from '../../../../../projects/my-lib/src/lib/button/button';
```

### **Route Conflicts**
If you get naming conflicts:
```typescript
// Use alias imports
import { ProfileComponent as NewProfileComponent } from './profile/profile.component';
```

## ✅ **Component Validation Checklist**

Before marking your rebuild complete, verify:

- [ ] **File Creation**: Component file created without corruption
- [ ] **Imports**: All component imports resolve correctly  
- [ ] **Routes**: New route added and accessible (use `/profile-new` or similar)
- [ ] **Compilation**: No TypeScript or build errors
- [ ] **Visual Match**: Component matches Figma design
- [ ] **Functionality**: All form fields and button work correctly
- [ ] **Server**: Development server running without errors
- [ ] **Browser**: Component loads at the correct route

### **Quick Test Commands**
```bash
# Check for errors
ng build --dry-run

# Start server and verify
npm run start
# Then visit: http://localhost:4200/profile-new
```

## �📖 **Key Files to Reference**

- `AGENT_TEST_README.md` - Comprehensive project overview
- `projects/demo-app/src/app/profile-example/profile.component.ts` - Working implementation
- `projects/my-lib/src/public-api.ts` - Available component exports
- `projects/my-lib/src/lib/styles/_theme.scss` - Design tokens

---

**Ready to start?** Begin by analyzing the Figma design and then create your new profile component! 🎯