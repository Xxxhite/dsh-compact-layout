# DSH Compact Layout

DeepSeek Harness 的紧凑对话布局插件，同时提供 Catppuccin Latte、Frappé、Macchiato 和 Mocha 四套官方配色。当前版本针对 Harness `0.3.0-rc.2` 构建并验证，`engines.dsh` 暂时锁定到该版本；布局依赖宿主的内部 DOM 结构，升级 Harness 前请先检查兼容性。

## 界面预览

深色 Macchiato（折叠为图标栏，新会话页）：

![深色 Macchiato 新会话页](assets/screenshots/dark-hero.png)

浅色 Latte（折叠为图标栏，新会话页）：

![浅色 Latte 新会话页](assets/screenshots/light-hero.png)

「设置 → 常规 → Catppuccin」配色选择：

![设置页 Catppuccin 配色菜单](assets/screenshots/settings-palette.png)

## 功能

- 新会话页使用底部输入框，工作区和模式选择器移到主面板顶部，并隐藏点击空白处时播放的背景动画。
- 压低左侧导航的行高和对比度，弱化「新会话」的大色块。
- Windows 桌面折叠左栏后保留 56 px 图标栏，顶部显示 DeepSeek 标识，下方保留新会话、新建工作区、搜索和底部头像菜单中的设置入口；图标栏随宿主外轨道宽度过渡，不会先收缩成图标后留下空白。开关固定在标题栏。
- 输入框改为圆角卡片和圆形发送按钮，工具栏更紧凑。字号遵循「设置 → 常规 → 字体大小」的原生设置，不再强制锁死正文或输入框字号。
- 主对话的代码块、行内代码和语法高亮随配色切换，折叠左栏时聊天列保持居中。

## Catppuccin 主题

四套配色基于完整官方色板，并通过宿主主题服务的 `theme.overrideTokens()` 以 token 图层叠加：

- 覆盖约 150 个语义 token：背景与层级、文字、边框、按钮、交互态、卡片、菜单（含 macOS 的 `--dsw-specific-menu`）、浮层、提示、滚动条、图表、语义状态色（成功、警告、错误、完成）、代码差异背景、JSON 检查器和 Shiki 语法高亮。
- 界面文字、链接、状态前景和语法高亮会自动沿色板文字色校准，确保在 base、mantle 与常用卡片表面上达到 WCAG AA 普通文字对比度；焦点环在常用表面上达到 3:1。图形和差异背景仍使用原始官方色值。
- 悬停、按下、选中与边框状态使用与宿主一致的半透明文字色叠层，而不是与卡片同色的实心填充，因此在主界面、设置卡片、菜单项和提问选项上都保持可见。
- 提问卡片的已选项使用强调色显示序号或复选框，悬停项保持中性叠层，二者不会混淆。
- 颜色 token 不再用带 `!important` 的原始 CSS 声明。外壳、侧栏、输入框卡片、焦点边框和发送按钮也只是使用宿主语义 token，并以内部配色变量作为旧环境回退；与其他主题插件的 token 图层可以正常叠加。
- 在「设置 → 常规 → Catppuccin」选择 Latte、Frappé、Macchiato 或 Mocha。默认深色配色为 Macchiato。
- 选择 Latte 会把原生外观切到浅色，选择任一深色配色会切到深色。原生外观设为「跟随系统」时，浅色使用 Latte，深色使用上次选中的深色配色。
- 插件会记住被自己改写的原生外观偏好（包括仍处于注册状态的第三方主题 id）。停用插件约 2 秒后恢复宿主布局、颜色以及该偏好；如果原第三方主题已经不存在，则回退到「跟随系统」。在这期间你也可以在原生「外观」中重新选择，宿主以你的新选择为准。
- 代码热更新或覆盖重装不会触发上述恢复：新实例挂载会取消待执行的恢复并保留当前配色与外观偏好。
- 深色清单保存在浏览器本地存储 `dsh-compact-layout.dark-palette`。不支持本地存储的临时渲染器仍可使用配色并在同一次会话内恢复外观，但不会跨重启记住上次选择。

主题层只负责语义颜色；侧栏折叠、输入框圆角等几何样式仍由插件自己的样式表完成，因此这些布局规则依然依赖当前 Harness 版本的内部 DOM 标记。

## 从 GitHub 安装

在 Windows 的 PowerShell 中运行以下命令。

```powershell
dsh plugin --profile desktop add github:Xxxhite/dsh-compact-layout
```

在 Harness 的插件页启用 **dsh-compact-layout**，完全退出并重新打开后，在「设置 → 常规 → Catppuccin」选择配色。

在插件页停用 **dsh-compact-layout** 即可恢复宿主布局和配色。需要恢复原主题时，重新启用原来的主题插件并选择原外观。

## 从本地源码安装

在插件仓库根目录运行以下命令。

```powershell
$pluginArchive = npm pack --ignore-scripts
dsh plugin --profile desktop add (Resolve-Path -LiteralPath $pluginArchive).Path
```

## 开发说明

- 源码无需构建：`index.js` 是空的 Host 入口，`client.js` 以 `window.__ModuleLoader__.load` 注册浏览器模块。
- 修改后至少检查 `node --check client.js`、清单中的 `exports`/`files` 与实际文件一致，并在 Harness 的「设置 → 常规」实际切换浅色/深色和原生字体大小进行验证。
- 如果桌面端配置仍安装旧 tarball，重新执行上面的打包安装命令，否则运行中的 Harness 不会加载本仓库的修改。

[Catppuccin 官方色表](https://catppuccin.com/palette/#macchiato)
