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
        crust: '#dce0e8',
        mantle: '#e6e9ef',
        base: '#eff1f5',
        'surface-0': '#ccd0da',
        'surface-1': '#bcc0cc',
        'subtext-0': '#6c6f85',
        'subtext-1': '#5c5f77',
        text: '#4c4f69',
        muted: '#6c6f85',
        blue: '#1e66f5',
        lavender: '#7287fd',
        green: '#40a02b',
        mauve: '#8839ef',
        peach: '#fe640b',
        teal: '#179299',
        'on-accent': '#eff1f5',
      },
      frappe: {
        label: 'Frappé',
        crust: '#232634',
        mantle: '#292c3c',
        base: '#303446',
        'surface-0': '#414559',
        'surface-1': '#51576d',
        'subtext-0': '#a5adce',
        'subtext-1': '#b5bfe2',
        text: '#c6d0f5',
        muted: '#949cbb',
        blue: '#8caaee',
        lavender: '#babbf1',
        green: '#a6d189',
        mauve: '#ca9ee6',
        peach: '#ef9f76',
        teal: '#81c8be',
        'on-accent': '#232634',
      },
      macchiato: {
        label: 'Macchiato',
        crust: '#181926',
        mantle: '#1e2030',
        base: '#24273a',
        'surface-0': '#363a4f',
        'surface-1': '#494d64',
        'subtext-0': '#a5adcb',
        'subtext-1': '#b8c0e0',
        text: '#cad3f5',
        muted: '#939ab7',
        blue: '#8aadf4',
        lavender: '#b7bdf8',
        green: '#a6da95',
        mauve: '#c6a0f6',
        peach: '#f5a97f',
        teal: '#8bd5ca',
        'on-accent': '#181926',
      },
      mocha: {
        label: 'Mocha',
        crust: '#11111b',
        mantle: '#181825',
        base: '#1e1e2e',
        'surface-0': '#313244',
        'surface-1': '#45475a',
        'subtext-0': '#a6adc8',
        'subtext-1': '#bac2de',
        text: '#cdd6f4',
        muted: '#9399b2',
        blue: '#89b4fa',
        lavender: '#b4befe',
        green: '#a6e3a1',
        mauve: '#cba6f7',
        peach: '#fab387',
        teal: '#94e2d5',
        'on-accent': '#11111b',
      },
    };
    const paletteStyles = Object.entries(palettes).map(([id, { label, ...colors }]) => {
      const variables = Object.entries(colors)
        .map(([name, value]) => `  --compact-palette-${name}: ${value};`)
        .join('\n');
      return `body[data-dsh-compact-layout][data-dsh-compact-palette="${id}"] {\n${variables}\n}`;
    }).join('\n');

    const css = `
${paletteStyles}

body[data-dsh-compact-layout][data-dsh-compact-palette] {
  --dsw-alias-bg-base: var(--compact-palette-base) !important;
  --dsw-alias-bg-layer-1: var(--compact-palette-mantle) !important;
  --dsw-alias-bg-layer-2: var(--compact-palette-surface-0) !important;
  --dsw-alias-bg-layer-3: var(--compact-palette-surface-1) !important;
  --dsw-alias-bg-module-platform: var(--compact-palette-mantle) !important;
  --dsw-specific-sidebar-fill: var(--compact-palette-mantle) !important;
  --dsw-alias-label-primary: var(--compact-palette-text) !important;
  --dsw-alias-label-secondary: var(--compact-palette-subtext-1) !important;
  --dsw-alias-label-tertiary: var(--compact-palette-subtext-0) !important;
  --dsw-alias-label-caption: var(--compact-palette-muted);
  --dsw-alias-label-primary-inverted: var(--compact-palette-on-accent);
  --dsw-alias-border-l1: var(--compact-palette-surface-0);
  --dsw-alias-border-l2: var(--compact-palette-surface-0);
  --dsw-alias-border-l3: var(--compact-palette-surface-0);
  --dsw-alias-border-l4: var(--compact-palette-surface-1);
  --dsw-alias-button-elevated-fill: var(--compact-palette-surface-0);
  --dsw-alias-button-floating-fill: var(--compact-palette-mantle);
  --dsw-alias-button-floating-hover: var(--compact-palette-surface-0);
  --dsw-alias-interactive-bg-hover: var(--compact-palette-surface-0);
  --dsw-alias-state-business-primary: var(--compact-palette-blue);
  --dsw-alias-state-success-primary: var(--compact-palette-green);
  --dsw-focus-ring-color: var(--compact-palette-lavender);
  --dsh-content-font-size: 13px !important;
}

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
  --dsw-menu-surface-fill: var(--compact-palette-mantle);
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
  background-color: var(--compact-palette-mantle);
}

html[data-windows-titlebar] [data-dsh-compact-layout][data-dsh-compact-palette]
  [class$="_frame"]:has(> [data-shell-bottom])::before,
[data-dsh-compact-layout][data-dsh-compact-palette] [class$="_sidebarCol"],
[data-dsh-compact-layout][data-dsh-compact-palette]
  :is([class$="_root"], [class*="_root "]):has([data-sidebar-scrollport]) {
  background-color: var(--compact-palette-mantle);
}

[data-dsh-compact-layout][data-dsh-compact-palette] [class$="_centerCol"],
[data-dsh-compact-layout][data-dsh-compact-palette] [class$="_root"]:has([data-conversation-variant="main"]) {
  background-color: var(--compact-palette-base);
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
  inline-size: var(--compact-sidebar-rail-width);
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

/* Chat Markdown uses the native Shiki CSS-variable theme. Keep the renderer
   and its toolbar and use the Macchiato palette for the reading surfaces. */
body[data-dsh-compact-layout][data-dsh-compact-palette] [data-conversation-variant="main"] {
  --dsw-alias-markdown-code-block: var(--compact-palette-mantle);
  --dsw-alias-markdown-code-block-banner: color-mix(in srgb, var(--compact-palette-surface-0) 45%, var(--compact-palette-mantle));
  --dsw-alias-markdown-inline-code: var(--compact-palette-surface-0);
  --shiki-foreground: var(--compact-palette-text);
  --shiki-background: var(--dsw-alias-markdown-code-block);
  --shiki-token-constant: var(--compact-palette-peach);
  --shiki-token-string: var(--compact-palette-green);
  --shiki-token-comment: var(--compact-palette-muted);
  --shiki-token-keyword: var(--compact-palette-mauve);
  --shiki-token-parameter: var(--compact-palette-peach);
  --shiki-token-function: var(--compact-palette-blue);
  --shiki-token-string-expression: var(--compact-palette-teal);
  --shiki-token-punctuation: var(--compact-palette-subtext-1);
  --shiki-token-link: var(--compact-palette-blue);
}

body[data-dsh-compact-layout][data-dsh-compact-palette] [data-conversation-variant="main"] .md-code-block {
  --dsl-code-block-border-radius: 12px;
  box-shadow: 0 0 0 1px var(--compact-palette-surface-0);
}

body[data-dsh-compact-layout][data-dsh-compact-palette] [data-conversation-variant="main"]
  :is([class$="_markdown"], [class*="_markdown "]) blockquote {
  border-inline-start-color: var(--compact-palette-surface-1);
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
  --dsh-content-font-size-secondary: 12px;
  gap: 4px;
  padding-block-start: 7px;
  border: 1px solid var(--compact-palette-surface-1);
  border-radius: var(--dsw-radius-panel);
  background: color-mix(in srgb, var(--compact-palette-surface-0) 65%, var(--compact-palette-base));
  box-shadow: none;
  font-size: 12px;
  line-height: 19px;
}

[data-dsh-compact-layout] [data-conversation-variant="main"]
  [data-composer-card]:has([data-composer-input][contenteditable="true"]:focus) {
  border-color: color-mix(in srgb, var(--compact-palette-blue) 55%, var(--compact-palette-surface-1));
}

[data-dsh-compact-layout] [data-conversation-variant="main"]
  [data-composer-card]:is([class$="_cardWorkspaceTrigger"], [class*="_cardWorkspaceTrigger "]) {
  border-color: transparent;
}

[data-dsh-compact-layout] [data-conversation-variant="main"] [data-composer-card]
  :is(button, select, [data-composer-input], textarea) {
  font-size: 12px;
}

[data-dsh-compact-layout] [data-content-phase="hero"][data-conversation-variant="main"]
  [data-composer-card] [data-composer-input] {
  /* Two 19 px placeholder lines plus the native 4 px top inset. */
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
  color: var(--compact-palette-subtext-1);
}

[data-dsh-compact-layout] [data-conversation-variant="main"] [data-composer-card]
  button[class$="_primary"] {
  /* Keep the native 32px hit target and center a 26px painted circle in it. */
  box-sizing: border-box;
  padding: 3px;
  border-radius: 50%;
  background-color: var(--compact-palette-blue);
  background-clip: content-box;
  color: var(--compact-palette-on-accent);
}

[data-dsh-compact-layout] [data-conversation-variant="main"] [data-composer-card]
  button[class$="_primary"]:disabled:not([data-sending]) {
  background-color: var(--compact-palette-surface-1);
  color: var(--compact-palette-subtext-0);
  opacity: 1;
}

@media (hover: hover) {
  [data-dsh-compact-layout] [data-conversation-variant="main"] [data-composer-card]
    button[class$="_add"]:hover:not(:disabled) {
    background: var(--compact-palette-surface-1);
  }

  [data-dsh-compact-layout] [data-conversation-variant="main"] [data-composer-card]
    button[class$="_primary"]:hover:not(:disabled) {
    background-color: var(--compact-palette-lavender);
  }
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
    background: var(--compact-palette-surface-0);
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

    return {
      inject: ['slots', 'theme'],
      apply(ctx) {
        const theme = ctx.get('theme');
        const storageKey = 'dsh-compact-layout.dark-palette';
        let darkPalette = 'macchiato';
        try {
          const saved = window.localStorage.getItem(storageKey);
          if (saved !== 'latte' && Object.hasOwn(palettes, saved)) darkPalette = saved;
        } catch {
          // A temporary renderer can still use a palette without local storage.
        }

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

        function PaletteRow() {
          const selected = React.useSyncExternalStore(subscribe, getPalette);
          const [open, setOpen] = React.useState(false);
          const items = Object.entries(palettes).map(([id, palette]) => ({
            id,
            label: palette.label,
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
                if (choice !== 'latte') {
                  darkPalette = choice;
                  try { window.localStorage.setItem(storageKey, choice); } catch { /* Live selection still works. */ }
                }
                theme.setTheme(choice === 'latte' ? 'light' : 'dark');
                syncPalette();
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
          syncPalette();
          document.head.append(style);
          const stopThemeListener = ctx.on('theme/change', syncPalette);
          const stopSyncingSidebarRail = syncSidebarRail();
          const stopWatchingRightbar = watchRightbar(document.body);
          return () => {
            stopThemeListener();
            stopWatchingRightbar();
            stopSyncingSidebarRail();
            style.remove();
            delete document.body.dataset.dshCompactLayout;
            delete document.body.dataset.dshCompactPalette;
          };
        }, 'dsh-compact-layout: appearance');
      },
    };
  },
});
