# 瑞雪迎春 / Snowy Spring Festival

雪落宫檐，梅映灯火。换上喜欢的春联，让披着红斗篷的生肖伙伴陪你写代码。

![瑞雪迎春工作区 / Snowy Spring Festival workspace](preview.webp)

在支持生肖轮换的 Pi-Harness 中，主题按本地公历年份自动切换十二生肖，启动祝福也会随年份变化。预览图以羊年为例。

## 使用

在支持 `snowySpringFestival` 的 Pi-Harness 中，从「设置 → 资源市场」安装并应用「瑞雪迎春」，再到「设置 → 主题」调整装饰。默认使用「盛典」和中雪。喜欢清静时可选「雅致」，想保留雪景和宫灯可选「喜庆」。

- 在「春联」中选择经典新春、吉祥如意、程序员专属、开源开发者或 Agent 工作台。直接改字即可自动切换到「自定义春联」。上联在右，下联在左，各限 12 个字符，横批限 10 个字符。输入有效内容后自动保存在本机。
- 宫廷金边、传统红纸、吉祥卷轴、瑞雪金联共用同一份文字。可调整字号、缩放、颜色，分别隐藏横批或竖联。「恢复默认文案」清除自定义文字，保留外观设置。
- 使用默认楷体时，点「文字颜色」打开调色板，在横批上预览效果。点「确认」应用颜色，点「取消」或按 Esc 保留原色。「跟随样式」恢复当前样式的配色。黑色毛笔字固定使用黑色，切回楷体可继续使用之前的颜色。
- 「动态效果」可调整雪量、速度、大小和不透明度，也可分别控制灯笼摆动、烟花、花瓣、灯光和呼吸。应用共用的动画开关和系统减少动态效果设置优先。
- 「景物」可调整生肖装饰、宫灯、飞檐、梅花、山水、波纹、纸纹和装饰强度。聊天区过窄时，部分景物自动隐藏。收起文件面板或缩小侧栏可为装饰留出空间。
- 「恢复主题默认值」重置本主题的景物和春联，保留其他主题与全局动画设置。

## Local preview / 本地预览

在配套的 Pi-Harness 源码目录运行以下命令。此主题需要 Pi-Harness 2.4.39 或更高版本。

```sh
pnpm dev:packs ../pi-Harness-packages/theme-snowy-spring-festival
```

## Use

Pi-Harness builds with automatic zodiac selection use the local calendar year for the animal and startup greeting. All twelve animals are included. The preview shows the Year of the Goat.

In a compatible Pi-Harness build, apply Snowy Spring Festival from Resource Market. Open Settings → Themes for a live preview. Grand mode starts with medium snowfall. Festive retains the winter scenery with fewer effects. Elegant keeps a quieter arrangement.

Choose a preset or type your own couplet. Each vertical line holds up to 12 characters. The first appears on the right. The banner holds up to 10 characters. Switch frames without losing your custom verse. Valid changes save locally. Reset text clears your custom verse. Reset theme restores the pack defaults and leaves the shared animation preference intact.

With the default font, open the lettering palette to preview colors on your banner. Confirm to apply, or press Esc to keep the previous color. Match style restores the frame’s default ink. Black brush calligraphy keeps your previous color available when you switch back.

Use Motion for snow, lights, petals, fireworks and breathing. Use Scenery for the zodiac animal, architecture, flowers and background. System reduced motion takes precedence. Narrow panes hide large decorations to protect the transcript.

Requires Pi-Harness 2.4.39 or later.

[License](LICENSE) · [Artwork and attribution](NOTICE)
