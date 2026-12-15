# DSH Compact Layout

DeepSeek Harness 的紧凑对话布局插件，提供 Catppuccin Latte、Frappé、Macchiato 和 Mocha 四套官方配色。适配和开发基准为 Harness 0.3.0-rc.2。

- 新会话页使用底部输入框，工作区和模式选择器移到主面板顶部，并隐藏点击空白处时播放的背景动画。
- 压低左侧导航的行高和对比度，弱化「新会话」的大色块。
- Windows 桌面折叠左栏后保留 56 px 图标栏，顶部显示 DeepSeek 标识，下方保留新会话、新建工作区、搜索和设置入口。开关固定在标题栏。
- 主要界面文字使用 13 px。输入框使用 12 px 字号、圆形发送按钮和紧凑工具栏。
- 主对话的代码块、行内代码和语法高亮随配色切换，折叠左栏时聊天列保持居中。

## 从 GitHub 安装

在 Windows 的 PowerShell 中运行以下命令。

```powershell
dsh plugin --profile desktop add github:Xxxhite/dsh-compact-layout
```

在 Harness 的插件页启用 **dsh-compact-layout**，完全退出并重新打开后，在「设置 → 常规 → Catppuccin」选择配色。默认深色配色为 Macchiato。使用原生外观的「跟随系统」时，浅色使用 Latte，深色使用上次选中的深色配色。

在插件页停用 **dsh-compact-layout** 即可恢复宿主布局。需要恢复原配色时，再启用原来的主题插件并选择原外观。

## 从本地源码安装

在插件仓库根目录运行以下命令。

```powershell
$pluginArchive = npm pack --ignore-scripts
dsh plugin --profile desktop add (Resolve-Path -LiteralPath $pluginArchive).Path
```

[Catppuccin 官方色表](https://catppuccin.com/palette/#macchiato)
