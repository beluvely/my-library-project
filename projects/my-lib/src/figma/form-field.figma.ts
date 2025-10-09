import { figma, html } from '@figma/code-connect/html';

figma.connect('https://www.figma.com/design/gFn35ORSKDlheWGqDdN4T8/B-West-Material-3-Design-Kit?node-id=52798-24373', {
  props: {
    showSupportingText: figma.boolean('showSupportingText'),
    labelText: figma.string('labelText'),
    placeholderText: figma.string('placeholderText'),
    inputText: figma.string('inputText'),
    supportingText: figma.string('supportingText'),
    style: figma.enum('style', {
      'Filled': 'Filled',
      'Outlined': 'Outlined'
    }),
    state: figma.enum('state', {
      'Enabled': 'Enabled',
      'Hovered': 'Hovered',
      'Focused': 'Focused',
      'Error': 'Error',
      'Disabled': 'Disabled'
    }),
    leadingIcon: figma.enum('leadingIcon', {
      'False': 'False',
      'True': 'True'
    }),
    trailingIcon: figma.enum('trailingIcon', {
      'True': 'True',
      'False': 'False'
    })
  },
  example: ({ 
    showSupportingText = true, 
    labelText = "Label", 
    placeholderText = "Placeholder", 
    inputText = "Input", 
    supportingText = "Supporting text", 
    style = "Outlined", 
    state = "Enabled", 
    leadingIcon = "False", 
    trailingIcon = "False" 
  }) => html`
<acme-form-field
  [showSupportingText]="${showSupportingText}"
  labelText="${labelText}"
  placeholderText="${placeholderText}"
  inputText="${inputText}"
  supportingText="${supportingText}"
  style="${style}"
  state="${state}"
  leadingIcon="${leadingIcon}"
  trailingIcon="${trailingIcon}">
</acme-form-field>`
});
