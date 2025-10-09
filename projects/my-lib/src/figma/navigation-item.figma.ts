import { figma, html } from '@figma/code-connect/html';

// Navigation Item Component - Building Blocks for vertical and horizontal nav items
figma.connect('https://www.figma.com/design/gFn35ORSKDlheWGqDdN4T8/B-West-Material-3-Design-Kit?node-id=58016-36303', {
  props: {
    labelText: figma.string('labelText'),
    icon: figma.string('icon'),
    iconSelected: figma.string('iconSelected'),
    selected: figma.boolean('selected'),
    showLabel: figma.boolean('showLabel'),
    badge: figma.enum('badge', {
      'None': 'None',
      'Small': 'Small',
      'Large': 'Large'
    }),
    badgeText: figma.string('badgeText'),
    state: figma.enum('state', {
      'Enabled': 'Enabled',
      'Hovered': 'Hovered', 
      'Focused': 'Focused',
      'Pressed': 'Pressed'
    })
  },
  example: ({ labelText, icon, iconSelected, selected, showLabel, badge, badgeText, state }) => html`
<acme-navigation-item
  labelText="${labelText}"
  icon="${icon}"
  iconSelected="${iconSelected}"
  [selected]="${selected}"
  [showLabel]="${showLabel}"
  badge="${badge}"
  badgeText="${badgeText}"
  state="${state}">
</acme-navigation-item>`
});

// Default navigation item example
figma.connect('https://www.figma.com/design/gFn35ORSKDlheWGqDdN4T8/B-West-Material-3-Design-Kit--Community-?node-id=58016-36303', {
  variant: { 'selected': false, 'showLabel': true },
  example: () => html`
<acme-navigation-item
  labelText="Profile"
  icon="person"
  iconSelected="person"
  [selected]="false"
  [showLabel]="true"
  badge="None">
</acme-navigation-item>`
});