# Angular Component Library with Figma Code Connect

This project demonstrates a complete Angular component library integrated with Figma Code Connect for automated design-to-code workflow.

## 🎯 **For New Agent Testing**

A fresh agent should be able to rebuild the profile screen by referencing the existing components and Figma specifications.

## 📁 **Project Structure**

```
projects/
├── my-lib/                          # Component library
│   ├── src/lib/
│   │   ├── fab/                     # FAB component ✅
│   │   ├── button/                  # Button component ✅
│   │   ├── form-field/              # Form field component ✅
│   │   ├── navigation-item/         # Navigation item component ✅
│   │   ├── navigation-rail/         # Navigation rail component ✅
│   │   ├── app-bar/                 # App bar component ✅
│   │   └── styles/_theme.scss       # Material Design 3 tokens
│   └── src/figma/                   # Figma Code Connect files
│       ├── fab.figma.ts            # Node: 57998-43426
│       ├── button.figma.ts         # Node: 57994-2227
│       ├── navigation-item.figma.ts # Node: 58016-36303
│       └── navigation-rail.figma.ts # Node: 59800-64153
└── demo-app/
    └── src/app/
        └── profile-example/         # 📋 REFERENCE IMPLEMENTATION
            └── profile.component.ts # Complete working example
```

## 🔗 **Figma Integration**

### MCP Server
- **URL**: `http://127.0.0.1:3845/sse`
- **Status**: Running and connected to Figma

### Component Mappings
| Component | Figma Node ID | Status |
|-----------|---------------|---------|
| FAB | `57998-43426` | ✅ Connected |
| Button | `57994-2227` | ✅ Connected |
| Navigation Item | `58016-36303` | ✅ Connected |
| Navigation Rail | `59800-64153` | ✅ Connected |

## 🎨 **Design System**

### Material Design 3 Tokens (in `_theme.scss`)
- Primary: `#6750a4`
- Surface: `#fef7ff`
- Typography: Roboto with proper weights/sizes
- State layers: Hover/focus/pressed states

### Component Features
- **ViewEncapsulation.None**: Deep Material styling control
- **CSS Custom Properties**: Design token system
- **State Management**: Proper interaction states
- **Responsive**: Mobile-first approach

## 🚀 **For New Agent: Rebuild Challenge**

### Goal
Rebuild the profile screen from scratch using:
1. **Figma specifications** (via MCP server)
2. **Existing component library** 
3. **Reference implementation** (profile-example)

### Available Tools
- `mcp_figma_dev_mod_get_code` - Extract component specs
- `mcp_figma_dev_mod_get_screenshot` - Visual context
- Component imports from `my-lib` package

### Target URL
- **Figma**: https://www.figma.com/design/gFn35ORSKDlheWGqDdN4T8/B-West-Material-3-Design-Kit--Community-?node-id=59800-64153
- **Current Example**: http://localhost:4200/profile

### Success Criteria
- [ ] New profile component created
- [ ] Uses imported library components
- [ ] Matches Figma design specifications
- [ ] Proper Material Design 3 styling
- [ ] Responsive layout

## 🛠 **Available Commands**

```bash
# Build library
ng build my-lib

# Build demo app  
ng build demo-app

# Start dev server
npm run start
```

## 📚 **Reference Files**

- **Working Example**: `projects/demo-app/src/app/profile-example/profile.component.ts`
- **Component Library**: `projects/my-lib/src/public-api.ts`
- **Design Tokens**: `projects/my-lib/src/lib/styles/_theme.scss`
- **Figma Connects**: `projects/my-lib/src/figma/`

---

*Good luck with the rebuild! 🎯*