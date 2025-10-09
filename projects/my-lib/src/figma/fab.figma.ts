import { figma, html } from '@figma/code-connect/html';

figma.connect('https://www.figma.com/design/gFn35ORSKDlheWGqDdN4T8/B-West-Material-3-Design-Kit?node-id=57998-43426', {
  props: {
    icon: figma.string('icon'),
    size: figma.enum('size', {
      'Default': 'Default',
      'Medium': 'Medium', 
      'Large': 'Large'
    }),
    style: figma.enum('style', {
      'Primary container': 'Primary container',
      'Secondary container': 'Secondary container',
      'Tertiary container': 'Tertiary container',
      'Primary': 'Primary',
      'Secondary': 'Secondary',
      'Tertiary': 'Tertiary'
    }),
    state: figma.enum('state', {
      'Enabled': 'Enabled',
      'Hovered': 'Hovered',
      'Focused': 'Focused',
      'Pressed': 'Pressed'
    })
  },
  example: ({ icon, size, style, state }) => html`
<acme-fab
  icon="${icon}"
  size="${size}"
  style="${style}"
  state="${state}">
</acme-fab>`
});

figma.connect('https://www.figma.com/design/gFn35ORSKDlheWGqDdN4T8/B-West-Material-3-Design-Kit--Community-?node-id=57998-43426', {
  variant: { 'size': 'Default', 'style': 'Primary container' },
  example: () => html`
<acme-fab
  icon="add"
  size="Default"
  style="Primary container">
</acme-fab>`
});