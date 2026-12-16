window.__ModuleLoader__.load({
  id: 'dsh-compact-layout',
  factory(require) {
    const React = require('react');
    const { FISH_LOGO_PATH, FISH_LOGO_VIEWBOX, IconChevronDownOutlineRegular, Menu } =
      require('@deepseek-ai/dsh-client-ui-primitives');
    const { width, height } = FISH_LOGO_VIEWBOX;
    const whaleMask = encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><path d="${FISH_LOGO_PATH}"/></svg>`,
    );

    // https://catppuccin.com/palette/
    const palettes = {
      latte: {
        label: 'Latte',
        rosewater: '#dc8a78',
        flamingo: '#dd7878',
        pink: '#ea76cb',
        mauve: '#8839ef',
        red: '#d20f39',
        maroon: '#e64553',
        peach: '#fe640b',
        yellow: '#df8e1d',
        green: '#40a02b',
        teal: '#179299',
        sky: '#04a5e5',
        sapphire: '#209fb5',
        blue: '#1e66f5',
        lavender: '#7287fd',
        text: '#4c4f69',
        'subtext-1': '#5c5f77',
        'subtext-0': '#6c6f85',
        'overlay-2': '#7c7f93',
        muted: '#6c6f85',
        'overlay-1': '#8c8fa1',
        'overlay-0': '#9ca0b0',
        'surface-2': '#acb0be',
        'surface-1': '#bcc0cc',
        'surface-0': '#ccd0da',
        base: '#eff1f5',
        mantle: '#e6e9ef',
        crust: '#dce0e8',
        'on-accent': '#eff1f5',
      },
      frappe: {
        label: 'Frappé',
        rosewater: '#f2d5cf',
        flamingo: '#eebebe',
        pink: '#f4b8e4',
        mauve: '#ca9ee6',
        red: '#e78284',
        maroon: '#ea999c',
        peach: '#ef9f76',
        yellow: '#e5c890',
        green: '#a6d189',
        teal: '#81c8be',
        sky: '#99d1db',
        sapphire: '#85c1dc',
        blue: '#8caaee',
        lavender: '#babbf1',
        text: '#c6d0f5',
        'subtext-1': '#b5bfe2',
        'subtext-0': '#a5adce',
        'overlay-2': '#949cbb',
        muted: '#949cbb',
        'overlay-1': '#838ba7',
        'overlay-0': '#737994',
        'surface-2': '#626880',
        'surface-1': '#51576d',
        'surface-0': '#414559',
        base: '#303446',
        mantle: '#292c3c',
        crust: '#232634',
        'on-accent': '#232634',
      },
      macchiato: {
        label: 'Macchiato',
        rosewater: '#f4dbd6',
        flamingo: '#f0c6c6',
        pink: '#f5bde6',
        mauve: '#c6a0f6',
        red: '#ed8796',
        maroon: '#ee99a0',
        peach: '#f5a97f',
        yellow: '#eed49f',
        green: '#a6da95',
        teal: '#8bd5ca',
        sky: '#91d7e3',
        sapphire: '#7dc4e4',
        blue: '#8aadf4',
        lavender: '#b7bdf8',
        text: '#cad3f5',
        'subtext-1': '#b8c0e0',
        'subtext-0': '#a5adcb',
        'overlay-2': '#939ab7',
        muted: '#939ab7',
        'overlay-1': '#8087a2',
        'overlay-0': '#6e738d',
        'surface-2': '#5b6078',
        'surface-1': '#494d64',
        'surface-0': '#363a4f',
        base: '#24273a',
        mantle: '#1e2030',
        crust: '#181926',
        'on-accent': '#181926',
      },
      mocha: {
        label: 'Mocha',
        rosewater: '#f5e0dc',
        flamingo: '#f2cdcd',
        pink: '#f5c2e7',
        mauve: '#cba6f7',
        red: '#f38ba8',
        maroon: '#eba0ac',
        peach: '#fab387',
        yellow: '#f9e2af',
        green: '#a6e3a1',
        teal: '#94e2d5',
        sky: '#89dceb',
        sapphire: '#74c7ec',
        blue: '#89b4fa',
        lavender: '#b4befe',
        text: '#cdd6f4',
        'subtext-1': '#bac2de',
        'subtext-0': '#a6adc8',
        'overlay-2': '#9399b2',
        muted: '#9399b2',
        'overlay-1': '#7f849c',
        'overlay-0': '#6c7086',
        'surface-2': '#585b70',
        'surface-1': '#45475a',
        'surface-0': '#313244',
        base: '#1e1e2e',
        mantle: '#181825',
        crust: '#11111b',
        'on-accent': '#11111b',
      },
    };
    const paletteStyles = Object.entries(palettes).map(([id, { label, ...colors }]) => {
      const variables = Object.entries(colors)
        .map(([name, value]) => `  --compact-palette-${name}: ${value};`)
        .join('\n');
      return `body[data-dsh-compact-layout][data-dsh-compact-palette="${id}"] {\n${variables}\n}`;
    }).join('\n');

    function parseHexColor(hex) {
      const value = Number.parseInt(hex.slice(1), 16);
      return [(value >> 16) & 0xff, (value >> 8) & 0xff, value & 0xff];
    }
    function mixHexColors(from, to, weight) {
      const a = parseHexColor(from);
      const b = parseHexColor(to);
      const channels = a.map((channel, index) => Math.round(channel + (b[index] - channel) * weight));
      return `#${channels.map(channel => channel.toString(16).padStart(2, '0')).join('')}`;
    }
    function relativeLuminance(hex) {
      const [r, g, b] = parseHexColor(hex).map(channel => {
        const value = channel / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }
    function contrastRatio(a, b) {
      const first = relativeLuminance(a);
      const second = relativeLuminance(b);
      return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
    }
    /**
     * Keep the Catppuccin hue but walk it toward the palette's ink colour until
     * the foreground clears WCAG AA/UI contrast on every supplied surface.
     */
    function readableColor(color, ink, backgrounds, minimum = 4.5) {
      if (backgrounds.every(background => contrastRatio(color, background) >= minimum)) return color;
      for (let weight = 0.04; weight <= 1; weight += 0.04) {
        const candidate = mixHexColors(color, ink, weight);
        if (backgrounds.every(background => contrastRatio(candidate, background) >= minimum)) return candidate;
      }
      return ink;
    }

    /**
     * Translate one Catppuccin palette into the host's semantic design tokens.
     * The host theme service applies these through `theme.overrideTokens`, so
     * they follow the active color scheme and compose with other token layers.
     */
    function buildTokens(c) {
      const mix = (percent, color, ground) => `color-mix(in srgb, ${color} ${percent}%, ${ground})`;
      const alpha = (percent, color) => `color-mix(in srgb, ${color} ${percent}%, transparent)`;
      const textGrounds = [c.base, c.mantle, c['surface-0']];
      const secondaryText = readableColor(c['subtext-1'], c.text, textGrounds);
      const tertiaryText = readableColor(c['subtext-0'], c.text, textGrounds);
      const captionText = readableColor(c.muted, c.text, textGrounds);
      const accentTint = mixHexColors(c.blue, c.base, 0.82);
      const linkColor = readableColor(c.blue, c.text, [...textGrounds, accentTint]);
      const accentHover = mixHexColors(linkColor, c.text, 0.12);
      const warnTint = mixHexColors(c.peach, c.base, 0.82);
      const successTint = mixHexColors(c.green, c.base, 0.82);
      const errorTint = mixHexColors(c.red, c.base, 0.82);
      const warnColor = readableColor(c.peach, c.text, [c.base, c.mantle, warnTint]);
      const warnSecondary = readableColor(mixHexColors(c.peach, c.base, 0.2), c.text, [c.base, c.mantle, warnTint]);
      const errorColor = readableColor(c.red, c.text, [c.base, c.mantle, errorTint]);
      const errorSecondary = readableColor(mixHexColors(c.red, c.base, 0.2), c.text, [c.base, c.mantle, errorTint]);
      const successColor = readableColor(c.green, c.text, [c.base, c.mantle, successTint]);
      const successSecondary = readableColor(mixHexColors(c.green, c.base, 0.2), c.text, [c.base, c.mantle, successTint]);
      const doneColor = readableColor(c.mauve, c.text, [c.base, c.mantle]);
      const focusRing = readableColor(c.lavender, c.text, textGrounds, 3);
      const shikiConstant = readableColor(c.peach, c.text, [c.mantle]);
      const shikiString = readableColor(c.green, c.text, [c.mantle]);
      const shikiComment = readableColor(c.muted, c.text, [c.mantle]);
      const shikiKeyword = readableColor(c.mauve, c.text, [c.mantle]);
      const shikiFunction = readableColor(c.blue, c.text, [c.mantle]);
      const shikiTeal = readableColor(c.teal, c.text, [c.mantle]);
      const shikiPunctuation = readableColor(c['subtext-1'], c.text, [c.mantle]);
      return {
        // Surfaces
        '--dsw-alias-bg-base': c.base,
        '--dsw-alias-bg-layer-1': c.mantle,
        '--dsw-alias-bg-layer-2': c['surface-0'],
        '--dsw-alias-bg-layer-3': c['surface-1'],
        '--dsw-alias-bg-overlay': c['surface-0'],
        '--dsw-alias-bg-module-platform': c.mantle,
        '--dsw-alias-bg-multi-select': c.mantle,
        '--dsw-alias-bg-document-preview': c.mantle,
        '--dsw-alias-bg-document-selection': alpha(40, c.blue),
        '--dsw-alias-bg-presentation-stage': c.crust,
        '--dsw-alias-bg-skeleton': alpha(8, c.text),
        '--dsw-specific-sidebar-fill': c.mantle,
        '--dsw-specific-bubble': c['surface-0'],
        '--dsw-specific-bubble-highlight': c['surface-1'],
        '--dsw-specific-input-major': c['surface-0'],
        '--dsw-specific-login-input': c.mantle,
        '--dsw-specific-selector': c['surface-0'],
        '--dsw-specific-tip': c['surface-1'],
        '--dsw-specific-guide-hero': c['surface-0'],
        '--dsw-specific-sidebar-nav-item-active': c['surface-0'],
        '--dsw-specific-sidebar-nav-item-active-accent': mix(18, c.blue, c.base),
        '--dsw-specific-file-upload-track': alpha(8, c.text),
        '--dsw-specific-sidebar-right-flash': c.text,

        // Text, links, and icons
        '--dsw-alias-label-primary': c.text,
        '--dsw-alias-label-secondary': secondaryText,
        '--dsw-alias-label-tertiary': tertiaryText,
        '--dsw-alias-label-caption': captionText,
        '--dsw-alias-label-primary-inverted': c['on-accent'],
        '--dsw-alias-label-on-color': c['on-accent'],
        '--dsw-alias-label-primary-foreground': c['on-accent'],
        '--dsw-alias-label-primary-bluish': c.text,
        '--dsw-alias-label-primary-dimmed': secondaryText,
        '--dsw-alias-label-dimmed': c['overlay-0'],
        '--dsw-alias-label-shimmer': alpha(45, c.text),
        '--dsw-alias-label-document-preview': secondaryText,
        '--dsw-alias-label-deep-diving': linkColor,
        '--dsw-alias-label-deep-diving-shimmer': mix(65, c.lavender, c.blue),
        '--dsw-alias-link': linkColor,
        '--dsw-alias-menu-icon': secondaryText,

        // Brand and controls
        '--dsw-alias-brand-primary': c.text,
        '--dsw-alias-brand-primary-invert': c.text,
        '--dsw-alias-brand-text': c.text,
        '--dsw-alias-brand-primary-new-colorprimary-new-color': linkColor,
        '--dsw-alias-button-elevated-fill': c['surface-1'],
        '--dsw-alias-button-floating-fill': c.mantle,
        '--dsw-alias-button-floating-hover': c['surface-0'],
        '--dsw-alias-interactive-bg-hover': alpha(8, c.text),
        '--dsw-alias-interactive-bg-active': alpha(14, c.text),
        '--dsw-alias-interactive-bg-hover-solid': c['surface-0'],
        '--dsw-alias-interactive-bg-hover-accent': alpha(22, c.blue),
        '--dsw-alias-interactive-bg-hover-danger': alpha(15, c.red),
        '--dsw-alias-button-ghost-active-fill': alpha(10, c.text),
        '--dsw-alias-button-ghost-active-border': alpha(20, c.text),
        '--dsw-alias-button-ghost-active-hover': alpha(16, c.text),
        '--dsw-alias-button-primary-fill': linkColor,
        '--dsw-alias-button-primary-hover': accentHover,
        '--dsw-alias-button-primary-dimmed': alpha(12, c.text),
        '--dsw-alias-button-info-fill': linkColor,
        '--dsw-alias-button-info-hover': accentHover,
        '--dsw-alias-button-contrast-fill': c.text,
        '--dsw-alias-appearance-selected-fill': alpha(10, c.text),
        '--dsw-alias-appearance-selected-border': tertiaryText,
        '--dsw-focus-ring-color': focusRing,

        // Borders
        '--dsw-alias-border-l1': alpha(6, c.text),
        '--dsw-alias-border-l2': alpha(12, c.text),
        '--dsw-alias-border-l3': alpha(16, c.text),
        '--dsw-alias-border-l4': alpha(22, c.text),
        '--dsw-alias-border-l2-darkmode-thin': alpha(6, c.text),
        '--dsw-alias-border-selected': c['overlay-0'],

        // Cards, menus, and overlays
        '--dsw-menu-surface-fill': c.mantle,
        '--dsw-specific-menu': c.mantle,
        '--dsw-alias-card-fill': c['surface-0'],
        '--dsw-alias-card-fill-hover': c['surface-1'],
        '--dsw-alias-card-tile-fill': alpha(5, c.text),
        '--dsw-alias-hovercard-bg': c['surface-0'],
        '--dsw-alias-hovercard-label-primary': c.text,
        '--dsw-alias-hovercard-label-secondary': tertiaryText,
        '--dsw-alias-hovercard-label-tertiary': captionText,
        '--dsw-alias-hovercard-state-done': doneColor,
        '--dsw-alias-hovercard-state-error': errorColor,
        '--dsw-alias-toast-bg': c['surface-1'],
        '--dsw-alias-toast-label': c.text,
        '--dsw-alias-toast-action': linkColor,
        '--dsw-alias-tooltip-bg': c['surface-1'],
        '--dsw-alias-tooltip-label': c.text,
        '--dsw-alias-tooltip-key-bg': mix(82, c['surface-1'], c.text),
        '--dsw-alias-menu-group-header-fill': alpha(94, c['surface-1']),
        '--dsw-alias-switch-thumb': tertiaryText,
        '--dsw-alias-turn-trigger-bg': c['surface-0'],
        '--dsw-alias-turn-trigger-bg-hover': c['surface-1'],
        '--dsw-alias-trajectory-accent': linkColor,

        // Markdown and code
        '--dsw-alias-markdown-code-block': c.mantle,
        '--dsw-alias-markdown-code-block-banner': mix(45, c['surface-0'], c.mantle),
        '--dsw-alias-markdown-inline-code': c['surface-0'],
        '--dsw-alias-markdown-code-segment-selected': c['surface-0'],
        '--dsw-alias-markdown-code-segment-unselected': c.mantle,
        '--dsw-alias-markdown-citation': c['surface-0'],
        '--dsw-alias-markdown-placeholder': c['surface-0'],
        '--dsw-alias-markdown-tag': c['surface-0'],
        '--shiki-foreground': c.text,
        '--shiki-background': c.mantle,
        '--shiki-token-constant': shikiConstant,
        '--shiki-token-string': shikiString,
        '--shiki-token-comment': shikiComment,
        '--shiki-token-keyword': shikiKeyword,
        '--shiki-token-parameter': shikiConstant,
        '--shiki-token-function': shikiFunction,
        '--shiki-token-string-expression': shikiTeal,
        '--shiki-token-punctuation': shikiPunctuation,
        '--shiki-token-link': shikiFunction,

        // JSON inspector and charts
        '--dsw-alias-json-tree-hover': alpha(5, c.text),
        '--dsw-alias-json-tree-icon': captionText,
        '--dsw-alias-json-tree-keyword': shikiKeyword,
        '--dsw-alias-json-tree-number': shikiConstant,
        '--dsw-alias-json-tree-property': shikiTeal,
        '--dsw-alias-json-tree-punctuation': shikiPunctuation,
        '--dsw-alias-json-tree-string': shikiString,
        '--dsw-alias-chart-messages': c.blue,
        '--dsw-alias-chart-system': c['overlay-0'],
        '--dsw-alias-chart-tools': c.mauve,

        // Scrollbars and illustrations
        '--dsw-alias-scrollbar-bg-l1': c['surface-0'],
        '--dsw-alias-scrollbar-bg-l2': c['surface-1'],
        '--dsw-alias-scrollbar-hover-l1': c['surface-1'],
        '--dsw-alias-scrollbar-hover-l2': c['surface-1'],
        '--dsw-alias-illustration-background': c.base,
        '--dsw-alias-illustration-backing': c['surface-0'],
        '--dsw-alias-illustration-detail': c['surface-1'],
        '--dsw-alias-illustration-inset': c['surface-0'],
        '--dsw-alias-illustration-shadow': c['surface-0'],
        '--dsw-alias-illustration-surface': c['surface-0'],

        // Semantic states and diffs
        '--dsw-alias-state-business-primary': linkColor,
        '--dsw-alias-state-business-tertiary': mix(18, c.blue, c.base),
        '--dsw-alias-state-success-primary': successColor,
        '--dsw-alias-state-success-secondary': successSecondary,
        '--dsw-alias-state-success-tertiary': mix(18, c.green, c.base),
        '--dsw-alias-state-done-primary': doneColor,
        '--dsw-alias-state-error-primary': errorColor,
        '--dsw-alias-state-error-secondary': errorSecondary,
        '--dsw-alias-state-warn-primary': warnColor,
        '--dsw-alias-state-warn-secondary': warnSecondary,
        '--dsw-alias-state-warn-tertiary': mix(18, c.peach, c.base),
        '--dsw-alias-state-warn-label': warnColor,
        '--dsw-alias-state-idle-primary': c['overlay-0'],
        '--dsw-alias-code-diff-added': alpha(12, c.green),
        '--dsw-alias-code-diff-deleted': alpha(12, c.red),
        '--dsw-alias-file-diff-added-bg': alpha(12, c.green),
        '--dsw-alias-file-diff-added-gutter': alpha(6, c.green),
        '--dsw-alias-file-diff-added-marker': c.green,
        '--dsw-alias-file-diff-deleted-bg': alpha(12, c.red),
        '--dsw-alias-file-diff-deleted-gutter': alpha(6, c.red),
        '--dsw-alias-file-diff-deleted-marker': c.red,
      };
    }
    const paletteTokens = Object.fromEntries(
      Object.entries(palettes).map(([id, palette]) => [id, buildTokens(palette)]),
    );

    const css = `
${paletteStyles}

[data-dsh-compact-palette-picker] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  padding-block: 12px;
  border-block-end: 0.5px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
}

[data-dsh-compact-palette-trigger] {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-inline-size: min(100%, 9rem);
  max-inline-size: 100%;
  min-block-size: 32px;
  padding-inline: 10px;
  border: 1px solid var(--dsw-alias-border-l4);
  border-radius: 8px;
  background-color: var(--dsw-alias-bg-module-platform);
  color: inherit;
  font: inherit;
  cursor: pointer;
}

[data-dsh-compact-palette-trigger]:hover,
[data-dsh-compact-palette-trigger][aria-expanded="true"] {
  background-color: var(--dsw-alias-interactive-bg-hover);
}

.dsh-compact-palette-menu {
  --dsw-radius-lg: 10px;
  --dsw-menu-backdrop-filter: none;
}

[data-dsh-compact-palette-swatch] {
  display: inline-block;
  width: 12px;
  height: 12px;
  border: 1px solid var(--dsw-alias-border-l4);
  border-radius: 50%;
  background: linear-gradient(135deg, var(--swatch-base) 50%, var(--swatch-accent) 50%);
}

/* Windows draws the caption and the shell on their own frame surfaces. */
html[data-windows-titlebar] [data-dsh-compact-layout][data-dsh-compact-palette]
  [class$="_frame"]:has(> [data-shell-bottom]) {
  background-color: var(--dsw-specific-sidebar-fill, var(--compact-palette-mantle));
}

html[data-windows-titlebar] [data-dsh-compact-layout][data-dsh-compact-palette]
  [class$="_frame"]:has(> [data-shell-bottom])::before,
[data-dsh-compact-layout][data-dsh-compact-palette] [class$="_sidebarCol"],
[data-dsh-compact-layout][data-dsh-compact-palette]
  :is([class$="_root"], [class*="_root "]):has([data-sidebar-scrollport]) {
  background-color: var(--dsw-specific-sidebar-fill, var(--compact-palette-mantle));
}

[data-dsh-compact-layout][data-dsh-compact-palette] [class$="_centerCol"],
[data-dsh-compact-layout][data-dsh-compact-palette] [class$="_root"]:has([data-conversation-variant="main"]) {
  background-color: var(--dsw-alias-bg-base, var(--compact-palette-base));
}

html[data-windows-titlebar] [data-dsh-compact-layout] [class$="_centerCol"] {
  border-radius: var(--dsh-windows-content-radius, 16px) 0 0 var(--dsh-windows-content-radius, 16px);
}

/* Keep the native caption toggle and use a 56px rail for the collapsed actions. */
html[data-windows-titlebar]:has(
  [data-dsh-compact-layout] [data-sidebar-collapsed] > [class$="_sidebarCol"] [data-sidebar-toggle]
) {
  --dsh-windows-menu-start: 48px;
}

html[data-windows-titlebar] [data-dsh-compact-layout]
  [data-sidebar-collapsed]:has(> [class$="_sidebarCol"] [data-sidebar-toggle]) {
  --compact-sidebar-rail-width: 56px;
  --compact-sidebar-action-gap: 6px;
  --dsh-windows-sidebar-width: var(--compact-sidebar-rail-width) !important;
}

html[data-windows-titlebar] [data-dsh-compact-layout]
  [data-sidebar-collapsed][data-dsh-compact-rail-grid] {
  grid-template-columns: var(--dsh-compact-rail-grid) !important;
}

/* Reserve the rail while the shell is being mounted or when its grid
   template does not have an explicit pixel track. */
html[data-windows-titlebar] [data-dsh-compact-layout]
  [data-sidebar-collapsed]:not([data-dsh-compact-rail-grid]):has(> [class$="_sidebarCol"] [data-sidebar-toggle]) {
  padding-inline-start: var(--compact-sidebar-rail-width);
}

html[data-windows-titlebar] [data-dsh-compact-layout]
  [data-sidebar-collapsed]:not([data-dsh-compact-rail-grid])
  > [class$="_sidebarCol"]:has([data-sidebar-toggle]) {
  position: absolute;
  grid-area: auto;
  inset-block: var(--dsh-windows-titlebar-height) 0;
  inset-inline-start: 0;
  inline-size: var(--compact-sidebar-rail-width);
}

html[data-windows-titlebar] [data-dsh-compact-layout] [data-sidebar-collapsed]
  > [class$="_sidebarCol"] :is([class$="_root"], [class*="_root "]):has(> [class$="_logoRow"]) {
  /* The host animates the outer grid track from the wide width to the rail
     width. Fill that shrinking track instead of snapping to 56px, so the rail
     background and icons follow the transition without a blank gap. */
  inline-size: 100%;
  padding: 9px 10px 8px;
  overflow-y: auto;
  scrollbar-width: none;
}

/* Only the outer track should resize during a toggle. The native sidebar's
   own width transition would make its newly expanded children reflow mid-slide. */
html[data-windows-titlebar] [data-dsh-compact-layout] [class$="_sidebarCol"]
  [data-sidebar-animating]:has(> [class$="_logoRow"]) {
  transition: none;
}

@media (prefers-reduced-motion: no-preference) {
  html[data-windows-titlebar] [data-dsh-compact-layout] [data-dsh-compact-sidebar-opening] > [class$="_sidebarCol"]
    [data-sidebar-animating] > :is([class$="_newSessionRow"], [class$="_scrollRegion"], [class$="_footArea"]),
  html[data-windows-titlebar] [data-dsh-compact-layout] [data-dsh-compact-sidebar-opening] > [class$="_sidebarCol"]
    [class$="_logoRow"] > :is([class$="_brand"], [class*="_brand "]) {
    animation: compact-sidebar-content-in 115ms ease-out 60ms both;
  }
}

@keyframes compact-sidebar-content-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

html[data-windows-titlebar] [data-dsh-compact-layout] [data-sidebar-collapsed] > [class$="_sidebarCol"]
  [class$="_logoRow"] {
  flex: none;
  height: 36px;
  margin-block-end: var(--compact-sidebar-action-gap);
  justify-content: center;
}

html[data-windows-titlebar] [data-dsh-compact-layout] [data-sidebar-collapsed] > [class$="_sidebarCol"]
  [class$="_logoRow"]::before {
  content: '';
  width: 24px;
  height: 18px;
  background-color: var(--dsw-alias-label-primary);
  mask: url("data:image/svg+xml,${whaleMask}") center / contain no-repeat;
  pointer-events: none;
}

html[data-windows-titlebar] [data-dsh-compact-layout] [data-sidebar-collapsed] > [class$="_sidebarCol"]
  [class$="_newSession"] {
  position: static;
  width: 36px;
  height: 36px;
  border-radius: 10px;
}

html[data-windows-titlebar] [data-dsh-compact-layout] [data-sidebar-collapsed] > [class$="_sidebarCol"]
  [class$="_newSessionRow"] {
  align-items: center;
  margin-block-end: var(--compact-sidebar-action-gap);
}

html[data-windows-titlebar] [data-dsh-compact-layout] [data-sidebar-collapsed] > [class$="_sidebarCol"]
  [class$="_regionArea"] [data-sidebar-workspace-header] {
  margin-block-end: var(--compact-sidebar-action-gap);
}

html[data-windows-titlebar] [data-dsh-compact-layout] [data-sidebar-collapsed] > [class$="_sidebarCol"]
  [class$="_scrollRegion"] {
  min-block-size: 92px;
}

html[data-windows-titlebar] [data-dsh-compact-layout] [data-sidebar-collapsed] > [class$="_sidebarCol"]
  :is([class$="_regionArea"], [class$="_footArea"]) {
  display: flex;
  align-items: center;
}

html[data-windows-titlebar] [data-dsh-compact-layout] [data-sidebar-collapsed] > [class$="_sidebarCol"]
  [class$="_footerActions"] {
  display: none;
}

/* The grid moves as one piece, so the rail controls can appear in place. */
html[data-windows-titlebar] [data-dsh-compact-layout] [data-sidebar-collapsed] > [class$="_sidebarCol"]
  :is([class$="_regionArea"], [class$="_footArea"], [data-slot="sidebar.session.action"] > *,
    [data-slot-children="sidebar.session.action"] > *) {
  animation: none;
}

/* Move the docked panel and its reserved conversation space together. */
[data-dsh-compact-layout] [data-dsh-compact-rightbar-toggle][data-animating],
[data-dsh-compact-layout] [data-dsh-compact-rightbar-toggle][data-animating] > [data-side="rightbar"] {
  transition: none;
}

[data-dsh-compact-layout] [data-rightbar-col] [data-sidebar-right-panel="push"]
  :is([data-dockkit-host="dock"], [data-dockkit-empty], [data-dockkit-divider]) {
  /* Keep transitionend available to the native SidebarRight opening state. */
  transition-duration: 1ms, 0s;
  transition-delay: 0s;
}

/* Dockkit places its 28px close button 6px from the right and 10px from the
   top. Match that slot in the conversation header (28px right padding). */
html[data-windows-titlebar] [data-dsh-compact-layout]
  [data-conversation-header-corner]:has([data-sidebar-right-expand]) {
  align-self: flex-start;
  margin-inline-end: -22px;
}

/* Better Sidebar's blank-session toggle lives in a portal and normally
   remeasures after the right column changes. Let it follow the center column. */
@supports (right: anchor(right)) {
  @media (pointer: fine) {
    html[data-windows-titlebar] [data-dsh-compact-layout] #root [data-dsh-center-col] {
      anchor-name: --compact-palette-bottom-toggle-edge;
    }

    html[data-windows-titlebar] [data-dsh-compact-layout] [data-dsh-dock-fallback] {
      position-anchor: --compact-palette-bottom-toggle-edge;
      top: calc(anchor(top, var(--dsh-windows-titlebar-height, 40px)) + 10px) !important;
      left: auto !important;
      right: calc(anchor(right, 0px) + 44px);
    }

    /* The pinned toggle stays to the left of the native corner controls. */
    html[data-windows-titlebar] [data-dsh-compact-layout]
      :has(> [data-rightbar-col]):not([data-rightbar-collapsed]) {
      --compact-palette-hero-controls-end: 88px;
    }
  }
}

/* Native 0.3 conversation markers scope these changes to the main pane. */
[data-dsh-compact-layout] [data-conversation-variant="main"] {
  --dsh-chat-content-width-resolved: var(
    --dsh-chat-user-width,
    clamp(460px, calc(var(--dsh-conversation-column-width) - 72px), 768px)
  );
}

/* A folded rail keeps the transcript centered in its conversation pane. */
[data-dsh-compact-layout] [data-sidebar-collapsed] [data-conversation-content][data-conversation-variant="main"] {
  --dsh-chat-end-reserve: 0px;
}

[data-dsh-compact-layout] [data-sidebar-collapsed] [data-conversation-variant="main"] [data-session-panel-probe] {
  /* Dock only when the existing gutter on each side already fits the panel. */
  --dsh-session-panel-reserve-room: clamp(
    0px,
    calc((round(nearest, 100cqw, 1px) - var(--dsh-chat-content-width, 0px) -
      2 * (var(--panel-clear) + var(--panel-edge) + var(--panel-min-width))) * 10000000 + 1px),
    1px
  );
}

[data-dsh-compact-layout] [data-sidebar-collapsed] [data-conversation-variant="main"] [data-width-handle] {
  display: none;
}

/* Chat Markdown keeps the native Shiki renderer and reads the palette tokens
   supplied by the theme override layer. These rules only tune the geometry. */
body[data-dsh-compact-layout][data-dsh-compact-palette] [data-conversation-variant="main"] .md-code-block {
  --dsl-code-block-border-radius: 12px;
  box-shadow: 0 0 0 1px var(--dsw-alias-border-l2, var(--compact-palette-surface-0));
}

body[data-dsh-compact-layout][data-dsh-compact-palette] [data-conversation-variant="main"]
  :is([class$="_markdown"], [class*="_markdown "]) blockquote {
  border-inline-start-color: var(--dsw-alias-border-l4, var(--compact-palette-surface-1));
}

[data-dsh-compact-layout] [data-conversation-variant="main"][data-content-phase="hero"] {
  position: relative;
}

[data-dsh-compact-layout] [data-conversation-variant="main"] canvas[data-home-whale] {
  display: none;
}

[data-dsh-compact-layout] [data-content-phase="hero"][data-conversation-variant="main"]
  [data-conversation-scroll] {
  justify-content: flex-start;
}

[data-dsh-compact-layout] [data-content-phase="hero"][data-conversation-variant="main"]
  [data-composer-seat] {
  margin-block-start: auto;
}

[data-dsh-compact-layout] [data-conversation-variant="main"] [data-composer-seat] {
  box-sizing: border-box;
  padding-block-end: 16px;
}

[data-dsh-compact-layout] [data-conversation-variant="main"]
  :is([class$="_composerHero"], [class*="_composerHero "]) {
  padding-block-end: 0;
}

/* These two components lack public DOM markers. A class suffix matches the
   component and survives a change to the generated CSS module hash. */
[data-dsh-compact-layout] [data-conversation-variant="main"]
  :is([class$="_composerHero"], [class*="_composerHero "])
  > :is([class$="_root"], [class*="_root "]):has([class$="_fishHitbox"]) {
  display: none;
}

[data-dsh-compact-layout] :has(> [data-rightbar-col]):not([data-rightbar-collapsed]) {
  /* The right sidebar owns its own window-edge controls while docked. */
  --compact-palette-hero-controls-end: 56px;
}

[data-dsh-compact-layout] [data-conversation-variant="main"]
  :is([class$="_heroWorkspaceRow"], [class*="_heroWorkspaceRow "]) {
  position: absolute;
  inset: -32px var(--compact-palette-hero-controls-end, 112px) auto 10px;
  flex-wrap: wrap;
  gap: 4px;
  margin: 0;
  padding: 4px 10px;
  z-index: 2;
  font-size: 13px;
  -webkit-app-region: no-drag;
}

[data-dsh-compact-layout] [data-conversation-variant="main"]
  :is([class$="_heroWorkspaceRow"], [class*="_heroWorkspaceRow "])
  > :is([class$="_heroOptions"], [class*="_heroOptions "]) {
  margin-inline-start: 8px;
}

@media (max-width: 720px) {
  [data-dsh-compact-layout] [data-conversation-variant="main"]
    :is([class$="_heroWorkspaceRow"], [class*="_heroWorkspaceRow "]) {
    inset: 0 10px auto;
  }
}

[data-dsh-compact-layout] [data-conversation-variant="main"] [data-composer-card] {
  max-width: min(var(--dsh-composer-card-max-width, 800px), 800px);
  --dsw-radius-panel: 24px;
  gap: 4px;
  padding-block-start: 7px;
  border: 1px solid var(--dsw-alias-border-l4, var(--compact-palette-surface-1));
  border-radius: var(--dsw-radius-panel);
  background: color-mix(in srgb,
    var(--dsw-alias-bg-layer-2, var(--compact-palette-surface-0)) 65%,
    var(--dsw-alias-bg-base, var(--compact-palette-base)));
  box-shadow: none;
}

[data-dsh-compact-layout] [data-conversation-variant="main"]
  [data-composer-card]:has([data-composer-input][contenteditable="true"]:focus) {
  border-color: color-mix(in srgb,
    var(--dsw-alias-state-business-primary, var(--compact-palette-blue)) 55%,
    var(--dsw-alias-border-l4, var(--compact-palette-surface-1)));
}

[data-dsh-compact-layout] [data-conversation-variant="main"]
  [data-composer-card]:is([class$="_cardWorkspaceTrigger"], [class*="_cardWorkspaceTrigger "]) {
  border-color: transparent;
}

[data-dsh-compact-layout] [data-content-phase="hero"][data-conversation-variant="main"]
  [data-composer-card] [data-composer-input] {
  /* A compact minimum for two placeholder lines at the default size; larger
     user-selected font sizes still grow the field normally. */
  min-height: 42px;
}

[data-dsh-compact-layout] [data-conversation-variant="main"] [data-composer-card]
  > [class$="_row"] {
  gap: 6px 10px;
  padding: 3px 12px 10px;
}

[data-dsh-compact-layout] [data-conversation-variant="main"] [data-composer-card]
  :is([class$="_tools"], [class$="_modes"], [class*="_trailing "], [class$="_trailing"]) {
  gap: 8px;
}

[data-dsh-compact-layout] [data-conversation-variant="main"] [data-composer-card]
  button[class$="_add"] {
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, var(--compact-palette-subtext-1));
}

[data-dsh-compact-layout] [data-conversation-variant="main"] [data-composer-card]
  button[class$="_primary"] {
  /* Keep the native 32px hit target and center a 26px painted circle in it. */
  box-sizing: border-box;
  padding: 3px;
  border-radius: 50%;
  background-color: var(--dsw-alias-button-primary-fill, var(--compact-palette-blue));
  background-clip: content-box;
  color: var(--dsw-alias-label-primary-inverted, var(--compact-palette-on-accent));
}

[data-dsh-compact-layout] [data-conversation-variant="main"] [data-composer-card]
  button[class$="_primary"]:disabled:not([data-sending]) {
  background-color: var(--dsw-alias-button-primary-dimmed, var(--compact-palette-surface-1));
  color: var(--dsw-alias-label-tertiary, var(--compact-palette-subtext-0));
  opacity: 1;
}

@media (hover: hover) {
  [data-dsh-compact-layout] [data-conversation-variant="main"] [data-composer-card]
    button[class$="_add"]:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-active, var(--compact-palette-surface-1));
  }

  [data-dsh-compact-layout] [data-conversation-variant="main"] [data-composer-card]
    button[class$="_primary"]:hover:not(:disabled) {
    background-color: var(--dsw-alias-button-primary-hover, var(--compact-palette-lavender));
  }
}

/* The question composer has no public state hooks. Colour the selected
   option's number or checkbox with the accent so it stays distinguishable
   from a hovered row, whose highlight remains neutral. */
[data-dsh-compact-layout] [data-conversation-variant="main"] [class$="_optionSelected"] {
  background-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent);
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 60%, transparent);
}

[data-dsh-compact-layout] [data-conversation-variant="main"]
  [class$="_optionSelected"] > [class$="_option"] > [class$="_number"] {
  background-color: var(--dsw-alias-state-business-primary);
  color: var(--dsw-alias-label-primary-inverted);
  font-weight: 600;
}

[data-dsh-compact-layout] [data-conversation-variant="main"] [class$="_checkboxChecked"] {
  color: var(--dsw-alias-label-primary-inverted);
}

[data-dsh-compact-layout] [data-conversation-variant="main"] [class$="_checkboxChecked"]::before {
  border-color: var(--dsw-alias-state-business-primary);
  background-color: var(--dsw-alias-state-business-primary);
}

[data-dsh-compact-layout] :has(> [data-sidebar-scrollport]),
[data-dsh-compact-layout] [data-sidebar-scrollport] {
  font-size: 13px;
}

[data-dsh-compact-layout] [data-sidebar-scrollport]
  :is([class$="_title"], [class$="_searchResultTitle"], [class$="_renameInput"]) {
  font-size: 13px;
}

/* Match the expanded sidebar even when _quietBars follows _root. */
[data-dsh-compact-layout] :is([class$="_root"], [class*="_root "]):has([data-sidebar-scrollport])
  > [class$="_newSessionRow"] {
  margin-block-end: 0;
}

[data-dsh-compact-layout] [class$="_scrollRegion"]:has(> [data-sidebar-scrollport]) {
  margin-block-start: 0;
}

[data-dsh-compact-layout] :is([class$="_root"], [class*="_root "]):has([data-sidebar-scrollport])
  [class$="_newSession"] {
  height: 32px;
  padding-inline: 8px;
  background: transparent;
  border-color: transparent;
  font-size: 13px;
}

@media (hover: hover) {
  [data-dsh-compact-layout] :is([class$="_root"], [class*="_root "]):has([data-sidebar-scrollport])
    [class$="_newSession"]:hover {
    background: var(--dsw-alias-interactive-bg-hover, var(--compact-palette-surface-0));
  }

  [data-dsh-compact-layout] [data-row-key^="session:"]
    :is([class$="_timestamp"], [class*="_timestamp "]) {
    display: none;
  }
}

[data-dsh-compact-layout] :is([class$="_root"], [class*="_root "]):has([data-sidebar-scrollport])
  [class$="_newSessionContent"] {
  justify-content: flex-start;
}

[data-dsh-compact-layout] [data-sidebar-scrollport] [class$="_panelList"] {
  row-gap: 4px;
  margin-block-end: 4px;
}

[data-dsh-compact-layout] [data-sidebar-scrollport] [class$="_panelRow"] {
  min-height: 28px;
  padding-block: 3px;
}
`;

    function syncSidebarRail() {
      if (!document.documentElement.hasAttribute('data-windows-titlebar')) return () => {};

      const marker = 'data-dsh-compact-rail-grid';
      const property = '--dsh-compact-rail-grid';
      const openingMarker = 'data-dsh-compact-sidebar-opening';
      let frame;
      const sync = () => {
        const columns = frame.style.gridTemplateColumns.trim();
        const firstTrack = /^\d+(?:\.\d+)?px(?=\s)/;
        if (!firstTrack.test(columns)) {
          frame.removeAttribute(marker);
          return;
        }
        const railGrid = columns.replace(firstTrack, 'var(--compact-sidebar-rail-width)');
        if (frame.style.getPropertyValue(property) !== railGrid) frame.style.setProperty(property, railGrid);
        if (!frame.hasAttribute(marker)) frame.setAttribute(marker, '');
      };
      const frameChanges = new MutationObserver(records => {
        if (records.some(record => record.attributeName === 'style')) sync();

        if (frame.hasAttribute('data-sidebar-collapsed') || !frame.hasAttribute('data-animating')) {
          frame.removeAttribute(openingMarker);
        } else if (records.some(record => record.attributeName === 'data-sidebar-collapsed' && record.oldValue !== null)) {
          frame.setAttribute(openingMarker, '');
        }
      });
      const mount = new MutationObserver(attach);
      function attach() {
        frame = document.querySelector('[class$="_frame"]:has(> [data-shell-bottom])');
        if (frame === null) return;
        mount.disconnect();
        sync();
        frameChanges.observe(frame, {
          attributes: true,
          attributeOldValue: true,
          attributeFilter: ['style', 'data-sidebar-collapsed', 'data-animating'],
        });
      }
      attach();
      if (frame === null) mount.observe(document.body, { childList: true, subtree: true });

      return () => {
        mount.disconnect();
        frameChanges.disconnect();
        frame?.removeAttribute(marker);
        frame?.removeAttribute(openingMarker);
        frame?.style.removeProperty(property);
      };
    }

    function watchRightbar(body) {
      const marker = 'data-dsh-compact-rightbar-toggle';
      const pending = new Set();
      const observer = new MutationObserver(records => {
        for (const { target, attributeName, oldValue } of records) {
          if (attributeName !== 'data-rightbar-collapsed' ||
              oldValue === target.getAttribute(attributeName) ||
              !target.matches(':has(> [data-rightbar-col])')) continue;
          target.setAttribute(marker, '');
          pending.add(target);
        }

        for (const frame of pending) {
          if (frame.isConnected && frame.hasAttribute('data-animating')) continue;
          frame.removeAttribute(marker);
          pending.delete(frame);
        }
      });
      observer.observe(body, {
        subtree: true,
        attributes: true,
        attributeOldValue: true,
        attributeFilter: ['data-rightbar-collapsed', 'data-animating'],
      });
      return () => {
        observer.disconnect();
        for (const frame of pending) frame.removeAttribute(marker);
      };
    }

    const activeInstanceKey = Symbol.for('dsh-compact-layout.active-instance');
    const pendingRestoreKey = Symbol.for('dsh-compact-layout.pending-restore');
    const restoreDelayMs = 2000;

    return {
      inject: ['slots', 'theme', 'locale'],
      apply(ctx) {
        const theme = ctx.get('theme');
        const locale = ctx.get('locale');
        try {
          const pending = window[pendingRestoreKey];
          if (pending !== undefined) {
            window.clearTimeout(pending.timer);
            delete window[pendingRestoreKey];
          }
        } catch {
          // No pending restore to cancel.
        }
        const instanceToken = {};
        try { window[activeInstanceKey] = instanceToken; } catch { /* The UI still works without the global marker. */ }

        const storageKey = 'dsh-compact-layout.dark-palette';
        let darkPalette = 'macchiato';
        try {
          const saved = window.localStorage.getItem(storageKey);
          if (saved !== 'latte' && Object.hasOwn(palettes, saved)) darkPalette = saved;
        } catch {
          // A temporary renderer can still use a palette without local storage.
        }

        const restoreKey = 'dsh-compact-layout.previous-appearance';
        const builtinPreferences = new Set(['light', 'dark', 'system']);
        let memoryRestoreRecord = null;
        const readRestoreRecord = () => {
          try {
            const raw = window.localStorage.getItem(restoreKey);
            if (raw !== null) {
              const record = JSON.parse(raw);
              if (record !== null && typeof record === 'object' &&
                  typeof record.previous === 'string' && record.previous.length > 0 &&
                  builtinPreferences.has(record.applied)) {
                memoryRestoreRecord = { previous: record.previous, applied: record.applied };
                return memoryRestoreRecord;
              }
            }
          } catch {
            // Storage is unavailable; fall back to the same-session record.
          }
          return memoryRestoreRecord;
        };
        const writeRestoreRecord = record => {
          memoryRestoreRecord = record;
          try {
            window.localStorage.setItem(restoreKey, JSON.stringify(record));
          } catch {
            // The palette and same-session restore still work without storage.
          }
        };
        const clearRestoreRecord = () => {
          memoryRestoreRecord = null;
          try { window.localStorage.removeItem(restoreKey); } catch { /* Nothing was persisted. */ }
        };

        let observedPreference = theme.getTheme().preference;
        let ownThemeWrite = false;
        let disposeThemeLayer = null;

        const applyThemeLayer = () => {
          const light = paletteTokens.latte;
          const dark = paletteTokens[darkPalette];
          const layer = {};
          for (const name of new Set([...Object.keys(light), ...Object.keys(dark)])) {
            layer[name] = { light: light[name] ?? dark[name], dark: dark[name] ?? light[name] };
          }
          // Calling again with the same source replaces the previous layer.
          disposeThemeLayer = theme.overrideTokens('dsh-compact-layout', layer);
        };

        const listeners = new Set();
        const getPalette = () => theme.getTheme().active.colorScheme === 'light' ? 'latte' : darkPalette;
        const syncPalette = () => {
          const palette = getPalette();
          if (document.body.dataset.dshCompactPalette === palette) return;
          document.body.dataset.dshCompactPalette = palette;
          for (const listener of listeners) listener();
        };
        const subscribe = listener => {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        };
        const onThemeChange = () => {
          const preference = theme.getTheme().preference;
          if (!ownThemeWrite && preference !== observedPreference) {
            // An explicit change from the native Appearance row or another
            // plugin supersedes the preference our picker temporarily set.
            clearRestoreRecord();
          }
          observedPreference = preference;
          syncPalette();
        };
        const setThemePreference = preference => {
          const current = theme.getTheme().preference;
          if (current === preference) return;
          const saved = readRestoreRecord();
          if (saved !== null) {
            writeRestoreRecord({ previous: saved.previous, applied: preference });
          } else if (typeof current === 'string' && current.length > 0) {
            writeRestoreRecord({ previous: current, applied: preference });
          }
          ownThemeWrite = true;
          try {
            theme.setTheme(preference);
          } finally {
            ownThemeWrite = false;
          }
        };
        const selectPalette = choice => {
          if (!Object.hasOwn(palettes, choice)) return;
          if (choice !== 'latte' && darkPalette !== choice) {
            darkPalette = choice;
            try { window.localStorage.setItem(storageKey, choice); } catch { /* Live selection still works. */ }
            applyThemeLayer();
          }
          setThemePreference(choice === 'latte' ? 'light' : 'dark');
          syncPalette();
        };
        const translate = locale === undefined ? key => key : locale.bind('dsh-compact-layout');
        if (locale !== undefined) {
          ctx.effect(() => {
            const disposeEnglish = locale.register('dsh-compact-layout', 'en', { current: 'current' });
            const disposeChinese = locale.register('dsh-compact-layout', 'zh', { current: '当前' });
            return () => {
              disposeChinese();
              disposeEnglish();
            };
          }, 'dsh-compact-layout: locale');
        }

        function PaletteRow() {
          const selected = React.useSyncExternalStore(subscribe, getPalette);
          const [open, setOpen] = React.useState(false);
          const currentLabel = translate('current');
          const srOnly = {
            position: 'absolute',
            width: '1px',
            height: '1px',
            padding: 0,
            margin: '-1px',
            overflow: 'hidden',
            clip: 'rect(0, 0, 0, 0)',
            clipPath: 'inset(50%)',
            whiteSpace: 'nowrap',
            border: 0,
          };
          const items = Object.entries(palettes).map(([id, palette]) => ({
            id,
            label: id === selected
              ? React.createElement('span', null,
                palette.label,
                React.createElement('span', { style: srOnly }, ` (${currentLabel})`))
              : palette.label,
            icon: React.createElement('span', {
              'aria-hidden': true,
              'data-dsh-compact-palette-swatch': '',
              style: { '--swatch-base': palette.base, '--swatch-accent': palette.blue },
            }),
          }));
          const anchor = React.createElement('button', {
            type: 'button',
            'data-dsh-compact-palette-trigger': '',
            'aria-label': `Catppuccin · ${palettes[selected].label}`,
            'aria-haspopup': 'menu',
            'aria-expanded': open,
            onClick: () => { setOpen(value => !value); },
            onKeyDown(event) {
              if (open || (event.key !== 'ArrowDown' && event.key !== 'ArrowUp')) return;
              event.preventDefault();
              setOpen(true);
            },
          }, palettes[selected].label, React.createElement(IconChevronDownOutlineRegular, { size: 12 }));
          return React.createElement('div', { 'data-dsh-compact-palette-picker': '' },
            'Catppuccin',
            React.createElement(Menu, {
              open,
              anchor,
              items,
              selectedId: selected,
              align: 'end',
              portal: true,
              autoFocus: true,
              minWidthFromAnchor: true,
              listClassName: 'dsh-compact-palette-menu',
              onClose: () => { setOpen(false); },
              onSelect(choice) {
                if (!Object.hasOwn(palettes, choice)) return;
                setOpen(false);
                selectPalette(choice);
              },
            }),
          );
        }

        ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item',
          id: 'dsh-compact-layout:palette',
          order: 10.5,
        }, PaletteRow));

        ctx.effect(() => {
          const style = document.createElement('style');
          style.dataset.dshPlugin = 'dsh-compact-layout';
          style.textContent = css;
          document.body.dataset.dshCompactLayout = '';
          document.head.append(style);
          syncPalette();
          const stopThemeListener = ctx.on('theme/change', onThemeChange);
          applyThemeLayer();
          const stopSyncingSidebarRail = syncSidebarRail();
          const stopWatchingRightbar = watchRightbar(document.body);
          return () => {
            stopThemeListener();
            stopWatchingRightbar();
            stopSyncingSidebarRail();
            disposeThemeLayer?.();
            disposeThemeLayer = null;
            try {
              if (window[activeInstanceKey] === instanceToken) delete window[activeInstanceKey];
            } catch {
              // The global marker was unavailable; continue with the restore.
            }
            const anotherInstanceActive = (() => {
              try { return window[activeInstanceKey] !== undefined; } catch { return false; }
            })();
            if (anotherInstanceActive) {
              // HMR/reinstall already mounted the replacement instance. Keep
              // its appearance preference and restore record untouched.
            } else {
              const restore = readRestoreRecord();
              if (restore !== null) {
                if (restore.previous === restore.applied) {
                  clearRestoreRecord();
                } else {
                  const pending = (() => {
                    try { return window[pendingRestoreKey]; } catch { return undefined; }
                  })();
                  if (pending !== undefined) {
                    try { window.clearTimeout(pending.timer); } catch { /* Already gone. */ }
                  }
                  const token = {};
                  const timer = window.setTimeout(() => {
                    let current = null;
                    try { current = window[pendingRestoreKey]; } catch { /* No global access. */ }
                    if (current !== undefined && current.token !== token) return;
                    try { delete window[pendingRestoreKey]; } catch { /* Nothing to clean. */ }
                    let replaced = false;
                    try { replaced = window[activeInstanceKey] !== undefined; } catch { /* Ignore. */ }
                    if (replaced) return;
                    const latest = readRestoreRecord();
                    if (latest === null) return;
                    if (theme.getTheme().preference === latest.applied) {
                      ownThemeWrite = true;
                      try {
                        theme.setTheme(latest.previous);
                      } catch {
                        if (!builtinPreferences.has(latest.previous)) {
                          try { theme.setTheme('system'); } catch { /* Host is shutting down. */ }
                        }
                      } finally {
                        ownThemeWrite = false;
                      }
                    }
                    clearRestoreRecord();
                  }, restoreDelayMs);
                  try {
                    window[pendingRestoreKey] = { timer, token };
                  } catch {
                    // Without a shared window handle, restore synchronously.
                    window.clearTimeout(timer);
                    if (theme.getTheme().preference === restore.applied) {
                      try { theme.setTheme(restore.previous); } catch { /* Host is gone. */ }
                    }
                    clearRestoreRecord();
                  }
                }
              }
            }
            style.remove();
            delete document.body.dataset.dshCompactLayout;
            delete document.body.dataset.dshCompactPalette;
          };
        }, 'dsh-compact-layout: appearance');
      },
    };
  },
});
