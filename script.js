(function ChaiCSS() {
 
      // Color palette 
      const COLORS = {
        red:     '#ef4444',
        blue:    '#3b82f6',
        green:   '#22c55e',
        yellow:  '#eab308',
        orange:  '#f97316',
        purple:  '#a855f7',
        pink:    '#ec4899',
        white:   '#ffffff',
        black:   '#000000',
        gray:    '#6b7280',
        slate:   '#475569',
        coral:   '#ff6b6b',
        teal:    '#14b8a6',
        cyan:    '#06b6d4',
        indigo:  '#6366f1',
      };
 
      // Resolve a color token → CSS value
      function resolveColor(token) {
        if (COLORS[token]) return COLORS[token];
        if (/^#[0-9a-fA-F]{3,8}$/.test(token)) return token; // raw hex
        if (/^rgb|^hsl/.test(token)) return token;            // raw css color
        return null;
      }
 
      // Rule registry: [RegExp, resolver(match) → styleObject] ----------------------------->
      const RULES = [
 
        // Padding
        [/^chai-p-(\d+)$/,   m => ({ padding:        m[1] + 'px' })],
        [/^chai-pt-(\d+)$/,  m => ({ paddingTop:     m[1] + 'px' })],
        [/^chai-pb-(\d+)$/,  m => ({ paddingBottom:  m[1] + 'px' })],
        [/^chai-pl-(\d+)$/,  m => ({ paddingLeft:    m[1] + 'px' })],
        [/^chai-pr-(\d+)$/,  m => ({ paddingRight:   m[1] + 'px' })],
        [/^chai-px-(\d+)$/,  m => ({ paddingLeft:    m[1] + 'px', paddingRight:  m[1] + 'px' })],
        [/^chai-py-(\d+)$/,  m => ({ paddingTop:     m[1] + 'px', paddingBottom: m[1] + 'px' })],
 
        // Margin
        [/^chai-m-(\d+)$/,   m => ({ margin:         m[1] + 'px' })],
        [/^chai-mt-(\d+)$/,  m => ({ marginTop:      m[1] + 'px' })],
        [/^chai-mb-(\d+)$/,  m => ({ marginBottom:   m[1] + 'px' })],
        [/^chai-ml-(\d+)$/,  m => ({ marginLeft:     m[1] + 'px' })],
        [/^chai-mr-(\d+)$/,  m => ({ marginRight:    m[1] + 'px' })],
        [/^chai-mx-(\d+)$/,  m => ({ marginLeft:     m[1] + 'px', marginRight:   m[1] + 'px' })],
        [/^chai-my-(\d+)$/,  m => ({ marginTop:      m[1] + 'px', marginBottom:  m[1] + 'px' })],
        [/^chai-mx-auto$/,   () => ({ marginLeft: 'auto', marginRight: 'auto' })],
 
        // Background color
        [/^chai-bg-(.+)$/, m => {
          const c = resolveColor(m[1]);
          return c ? { backgroundColor: c } : null;
        }],
 
        // Text color
        [/^chai-text-(.+)$/, m => {
          const c = resolveColor(m[1]);
          return c ? { color: c } : null;
        }],
 
        // Font size (named tokens)
        [/^chai-text-(xs|sm|base|lg|xl|2xl|3xl|4xl)$/, m => ({
          fontSize: {
            xs: '12px', sm: '14px', base: '16px', lg: '18px',
            xl: '20px', '2xl': '24px', '3xl': '30px', '4xl': '36px'
          }[m[1]]
        })],
 
        // Font size (numeric px)
        [/^chai-text-(\d+)$/, m => ({ fontSize: m[1] + 'px' })],
 
        // Text alignment
        [/^chai-text-(left|right|center|justify)$/, m => ({ textAlign: m[1] })],
 
        // Font weight
        [/^chai-font-(thin|light|normal|medium|semibold|bold|extrabold|black)$/, m => ({
          fontWeight: {
            thin: '100', light: '300', normal: '400', medium: '500',
            semibold: '600', bold: '700', extrabold: '800', black: '900'
          }[m[1]]
        })],
 
        // Typography utilities
        [/^chai-italic$/,       () => ({ fontStyle:      'italic' })],
        [/^chai-uppercase$/,    () => ({ textTransform:  'uppercase' })],
        [/^chai-lowercase$/,    () => ({ textTransform:  'lowercase' })],
        [/^chai-capitalize$/,   () => ({ textTransform:  'capitalize' })],
        [/^chai-underline$/,    () => ({ textDecoration: 'underline' })],
        [/^chai-tracking-wide$/,() => ({ letterSpacing:  '0.05em' })],
        [/^chai-tracking-wider$/,()=> ({ letterSpacing:  '0.1em' })],
        [/^chai-leading-(\d+)$/,m => ({ lineHeight:      m[1] + 'px' })],
        [/^chai-truncate$/,     () => ({ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' })],
 
        // Border
        [/^chai-border$/,          () => ({ border: '1px solid currentColor' })],
        [/^chai-border-(\d+)$/,    m => ({ borderWidth: m[1] + 'px', borderStyle: 'solid' })],
        [/^chai-border-none$/,     () => ({ border: 'none' })],
        [/^chai-border-(.+)$/, m => {
          const c = resolveColor(m[1]);
          return c ? { borderColor: c, borderStyle: 'solid' } : null;
        }],
 
        // Border radius
        [/^chai-rounded-?(sm|md|lg|xl|2xl|full)?$/, m => ({
          borderRadius: {
            sm: '4px', md: '6px', lg: '12px',
            xl: '16px', '2xl': '24px', full: '9999px'
          }[m[1]] || '6px'
        })],
        [/^chai-rounded-(\d+)$/, m => ({ borderRadius: m[1] + 'px' })],
 
        // Sizing
        [/^chai-w-(\d+)$/,   m => ({ width:     m[1] + 'px' })],
        [/^chai-h-(\d+)$/,   m => ({ height:    m[1] + 'px' })],
        [/^chai-w-full$/,    () => ({ width:  '100%' })],
        [/^chai-h-full$/,    () => ({ height: '100%' })],
        [/^chai-max-w-(\d+)$/,m => ({ maxWidth: m[1] + 'px' })],
        [/^chai-min-h-(\d+)$/,m => ({ minHeight:m[1] + 'px' })],
 
        // Display
        [/^chai-flex$/,       () => ({ display: 'flex' })],
        [/^chai-grid$/,       () => ({ display: 'grid' })],
        [/^chai-block$/,      () => ({ display: 'block' })],
        [/^chai-inline$/,     () => ({ display: 'inline' })],
        [/^chai-hidden$/,     () => ({ display: 'none' })],
        [/^chai-inline-block$/,()=> ({ display: 'inline-block' })],
 
        // Flexbox
        [/^chai-flex-col$/,   () => ({ flexDirection: 'column' })],
        [/^chai-flex-row$/,   () => ({ flexDirection: 'row' })],
        [/^chai-flex-wrap$/,  () => ({ flexWrap: 'wrap' })],
        [/^chai-flex-1$/,     () => ({ flex: '1' })],
        [/^chai-items-(start|end|center|stretch)$/, m => ({
          alignItems: { start: 'flex-start', end: 'flex-end', center: 'center', stretch: 'stretch' }[m[1]]
        })],
        [/^chai-justify-(start|end|center|between|around)$/, m => ({
          justifyContent: {
            start: 'flex-start', end: 'flex-end', center: 'center',
            between: 'space-between', around: 'space-around'
          }[m[1]]
        })],
        [/^chai-gap-(\d+)$/,  m => ({ gap: m[1] + 'px' })],
 
        // Position
        [/^chai-(relative|absolute|fixed|sticky)$/, m => ({ position: m[1] })],
        [/^chai-top-(\d+)$/,    m => ({ top:    m[1] + 'px' })],
        [/^chai-bottom-(\d+)$/, m => ({ bottom: m[1] + 'px' })],
        [/^chai-left-(\d+)$/,   m => ({ left:   m[1] + 'px' })],
        [/^chai-right-(\d+)$/,  m => ({ right:  m[1] + 'px' })],
        [/^chai-z-(\d+)$/,      m => ({ zIndex: m[1] })],
 
        // Shadow
        [/^chai-shadow$/,    () => ({ boxShadow: '0 2px 8px rgba(0,0,0,0.15)' })],
        [/^chai-shadow-lg$/, () => ({ boxShadow: '0 8px 24px rgba(0,0,0,0.2)' })],
        [/^chai-shadow-xl$/, () => ({ boxShadow: '0 20px 40px rgba(0,0,0,0.25)' })],
        [/^chai-shadow-none$/,()=> ({ boxShadow: 'none' })],
 
        // Opacity
        [/^chai-opacity-(\d+)$/, m => ({ opacity: String(parseInt(m[1]) / 100) })],
 
        // Overflow
        [/^chai-overflow-(hidden|auto|scroll|visible)$/, m => ({ overflow: m[1] })],
 
        // Cursor
        [/^chai-cursor-(pointer|default|not-allowed|text|move)$/, m => ({ cursor: m[1] })],
      ];
 
      // Core: parse one class name → style object    ---------------------------------------->
      function parseClass(cls) {
        for (const [pattern, resolver] of RULES) {
          const match = cls.match(pattern);    // return array like ["chai-p-10",10] for parseClass("chai-p-10")
          if (match) {
            const result = resolver(match);
            return result || null;
          }
        }
        return null;
      }
 
      // Core: apply + clean up one element  --------------------------------------->
      function applyToElement(el) {
        // Snapshot the class list before mutating it
        const classes = Array.from(el.classList);
 
        for (const cls of classes) {
          if (!cls.startsWith('chai-')) continue;
 
          const styles = parseClass(cls);
 
          if (styles) {
            Object.assign(el.style, styles); // inject inline styles into el.styles
            el.classList.remove(cls);        // remove the chai-* class
          }
        }
      }
 
      // Core: traverse the entire DOM  -------------------------------------->
      function run() {
        const elements = document.querySelectorAll('[class*="chai-"]');
        elements.forEach(applyToElement);
      }
 
      //  Boot
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
      } else {
        run();
      }
 
    })();