# 蒋康 · 个人作品集网站

一个基于简历内容与 EarthGuard Hero 视觉风格搭建的单页个人作品集。

## 运行方式

直接用浏览器打开 `index.html` 即可，无需安装依赖或启动服务器。

页面使用了 Tailwind CSS CDN、Lucide Icons、Google Fonts 以及远程背景视频，
首次打开时需要联网加载这些资源。

## 文件结构

```text
portfolio/
  index.html   页面结构
  styles.css   自定义样式与动效
  script.js    导航、视频、弹窗、滚动动效
```

## 可修改内容

- 个人介绍、经历与项目文案集中在 `index.html` 对应 section 中。
- 品牌绿色等配色在 `index.html` 顶部 `tailwind.config` 与 `styles.css` 中定义。
- 联系邮箱、电话在 `index.html` 的联系区，如需更换直接替换 `mailto` / `tel` 链接即可。

## 一键部署

修改完内容后，在 `portfolio` 文件夹里运行：

```powershell
powershell -ExecutionPolicy Bypass -File .\deploy.ps1
```

脚本会提交改动并推送到 GitHub Pages，等 1-2 分钟后访问：

https://1lucjky.github.io/portfolio/
