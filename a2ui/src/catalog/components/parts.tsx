// Shared parts for the Pippa A2UI components: icons (from the Design System registry) and the Pipon mark.
import '../../../../js/icons.js';

declare global {
  interface Window {
    PippaDS?: {iconMarkup?: (name: string, opts?: {size?: 'sm' | 'md' | 'lg' | 'xl'; label?: string}) => string};
  }
}

/** A Design System icon (js/icons.js registry: Pippa brand glyphs + Phosphor). Decorative unless `label` is given. */
export function Icon({name, size = 'sm', label, className}: {name: string; size?: 'sm' | 'md' | 'lg' | 'xl'; label?: string; className?: string}) {
  // Render the registry's <svg> as the element itself (no wrapper), so Design System selectors such as
  // `.pp-slot__num > *` and `.pp-btn > svg` reach it, and it sits on the text baseline the way the CSS expects.
  const html = window.PippaDS?.iconMarkup?.(name, {size, label}) ?? '';
  const m = html.match(/^<svg([^>]*)>([\s\S]*)<\/svg>\s*$/);
  if (!m) return null;
  const attr = (n: string) => m[1].match(new RegExp(`\\s${n}="([^"]*)"`))?.[1];
  const cls = [className, attr('class')].filter(Boolean).join(' ');
  return (
    <svg
      className={cls}
      viewBox={attr('viewBox')}
      data-icon={attr('data-icon')}
      data-icon-set={attr('data-icon-set')}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      dangerouslySetInnerHTML={{__html: m[2]}}
    />
  );
}

export const PIPON_A =
  'M122.31123,67.93764C63.59677,90.71673,42.36337,163.09633,85.9956,210.745c45.37667,46.84534,90.11434,14.44591,116.0335,34.97952c12.67348,11.90863,10.40016,30.93875,10.72585,46.84296c-0.02753,8.67126,0.88892,17.91104-2.21271,26.22424c-3.62396,10.62354-16.31282,14.90414-26.63702,12.15973c-7.64322-1.88788-14.74818-9.33191-17.02274-17.22107c-1.51633-4.99844-1.37239-10.81302-2.06502-16.14981c-0.59219-13.44031-12.62834-11.09296-22.11896-11.77396c-40.6604-1.61273-79.99915-22.22079-103.46796-55.55463C-26.488,140.02095,41.87937,22.05704,147.96271,13.53838';
export const PIPON_B =
  'M70.65509,114.19234c29.31187-56.9673,104.91556-70.11284,147.17517-19.5923c15.25728,18.58832,22.26196,43.54348,18.90611,67.28794c-0.56535,15.43758-6.19836,32.11797-0.51028,47.175c9.79976,20.51083,36.29198,18.23833,55.46663,21.19281c11.48654,0.97418,24.96429,4.86412,35.29974-2.19141c8.91312-6.50134,11.03943-20.44505,5.5983-29.75742c-4.32281-7.50308-12.33871-13.46039-21.11401-14.23915c-19.62671-0.69347-28.73724-7.51044-26.2963-28.10054c2.49078-40.34889-14.02423-80.99265-44.21573-107.8239C157.89015-27.5412,34.73326,29.3033,14.89413,134.08011';

/** The Pipon as stroked paths (pathLength 100), as PiponThinking draws it. */
export function PiponSvg() {
  return (
    <svg viewBox="-20 -20 389 385" focusable="false">
      <path pathLength={100} d={PIPON_A} />
      <path pathLength={100} d={PIPON_B} />
    </svg>
  );
}

/** The animated thinking mark (PiponThinking). */
export function ThinkingMark({className = 'pp-activity__mark'}: {className?: string}) {
  return (
    <span className={'pp-thinking ' + className} data-state="understanding" aria-hidden="true">
      <span className="pp-thinking__mark" aria-hidden="true">
        <PiponSvg />
      </span>
    </span>
  );
}
