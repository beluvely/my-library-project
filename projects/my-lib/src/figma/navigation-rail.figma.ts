import { figma, html } from '@figma/code-connect/html';

// Navigation Rail Component - Complete navigation rail with menu, FAB, and navigation items
figma.connect('https://www.figma.com/design/gFn35ORSKDlheWGqDdN4T8/B-West-Material-3-Design-Kit?node-id=59800-64153', {
  props: {
    navigationItems: figma.children(['NavigationItem'])
  },
  example: ({ navigationItems }) => html`
<acme-navigation-rail
  [navigationItems]="navigationItems">
</acme-navigation-rail>`
});

// Default navigation rail example with typical items
figma.connect('https://www.figma.com/design/gFn35ORSKDlheWGqDdN4T8/B-West-Material-3-Design-Kit--Community-?node-id=59800-64153', {
  example: () => html`
<acme-navigation-rail
  [navigationItems]="[
    { label: 'Profile', icon: 'person', iconSelected: 'person', active: true },
    { label: 'Account', icon: 'account_circle', iconSelected: 'account_circle', active: false },
    { label: 'Security', icon: 'security', iconSelected: 'security', active: false }
  ]">
</acme-navigation-rail>`
});