import {basicCatalog} from '@a2ui/web_core/catalogs/basic/v1';
import {PIPPA_CATALOG_ID} from './ids';
import {PIPPA_INSTRUCTIONS} from './instructions';
import {pippaComponents} from './components';
import {pippaBasicComponents} from './components/basic';

/**
 * The Pippa catalog: A2UI's 18 basic components rendered as Pippa Design System components (same names and schemas,
 * so every A2UI agent works unchanged), plus the Pippa domain components. Functions (formatDate, required, openUrl…)
 * come from the basic catalog as they are.
 */
export const pippaCatalog = basicCatalog.derive({
  catalogId: PIPPA_CATALOG_ID,
  components: [...pippaBasicComponents, ...pippaComponents],
  instructions: PIPPA_INSTRUCTIONS,
});

/**
 * For comparison only (gallery): A2UI's own basic components, styled by the Pippa theme (src/theme/pippa-a2ui.css),
 * plus the Pippa domain components. Same catalog id, so the same messages render in both.
 */
export const pippaThemedBasicCatalog = basicCatalog.derive({
  catalogId: PIPPA_CATALOG_ID,
  components: [...Array.from(basicCatalog.components.keys()), ...pippaComponents],
  instructions: PIPPA_INSTRUCTIONS,
});
