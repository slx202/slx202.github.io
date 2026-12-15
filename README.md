# 苏麟翔 · Linxiang Su

[个人主页](https://slx202.github.io) · 纯静态 HTML、CSS 和原生 JavaScript。默认中文和浅色，支持英文、深色模式与 A4 简历打印。所有字体来自系统，图形均为内嵌 SVG。

## 预览与发布

1. 直接打开 `index.html` 即可预览。需要测试根路径跳转时，在本目录运行 `python -m http.server 8000 --bind 127.0.0.1`，然后打开 `http://127.0.0.1:8000/`。
2. 只把本目录的内容放到 GitHub 仓库 `slx202/slx202.github.io` 的根目录，保留空文件 `.nojekyll`。无需安装依赖或执行构建。
3. 在仓库的 **Settings → Pages** 选择从分支发布，指定 `main` 和 `/ (root)`。发布后访问上方主页，检查语言切换和无效路径的回跳。

## 维护

- `index.html` 保存默认中文、联系方式和插图。搜索 `MODELSCOPE_PROFILE_URL`，填好本人公开链接后再取消该行注释。
- `assets/app.js` 的 `en` 对象按 `data-i18n` 和 `data-label` 对应英文正文和无障碍标签。新增内容时同步维护两种语言及页脚日期。
- `assets/style.css` 管理主题、响应式布局和打印。点击“打印简历”或使用浏览器打印，建议选择 A4、100% 缩放，关闭浏览器自带页眉页脚。打印会显示全部项目。
