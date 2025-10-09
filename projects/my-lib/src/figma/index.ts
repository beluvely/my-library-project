/**
 * Figma Code Connect Registry
 * This file registers all Figma Code Connect mappings for the component library
 */

// Import all Figma Code Connect files to register them
import './button.figma';
import './fab.figma';
import './form-field.figma';
import './navigation-item.figma';
import './navigation-rail.figma';

// Export component mappings for external tools
export const FIGMA_COMPONENT_MAPPINGS = {
  'AcmeButtonComponent': {
    nodeId: '57994-2227',
    figmaFile: 'gFn35ORSKDlheWGqDdN4T8',
    importPath: 'my-lib'
  },
  'AcmeFabComponent': {
    nodeId: '57998-43426',
    figmaFile: 'gFn35ORSKDlheWGqDdN4T8',
    importPath: 'my-lib'
  },
  'AcmeNavigationItemComponent': {
    nodeId: '58016-36303',
    figmaFile: 'gFn35ORSKDlheWGqDdN4T8',
    importPath: 'my-lib'
  },
  'AcmeNavigationRailComponent': {
    nodeId: '59800-64153',
    figmaFile: 'gFn35ORSKDlheWGqDdN4T8',
    importPath: 'my-lib'
  }
};