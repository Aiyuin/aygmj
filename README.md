# 给最爱的你

一个可以直接部署到 GitHub Pages 的手机情书网页。打开后需要先通过情侣姓名验证，再依次确认五个关于“爱”的问题，全部完成后才出现关闭按钮。

## 登录规则

- `艾宇` + `高曼郡`
- `高曼郡` + `艾宇`

两个名字的顺序可以互换，输入内容会直接显示。验证成功后先展示合照纪念页，再进入五个问题。

这是运行在浏览器中的趣味互动门槛，不是真正的账号认证或加密保护。

## 文件说明

- `index.html`：网页结构和文字
- `styles.css`：手机端情书样式与动画
- `script.js`：五个问题及按钮交互
- `photo.jpg`：登录后的合照纪念页
- `.nojekyll`：让 GitHub Pages 直接发布静态文件

## 发布到 GitHub Pages

1. 在 GitHub 新建一个公开仓库，例如 `aygmj`。
2. 把本文件夹里的全部文件上传到仓库根目录。
3. 打开仓库的 **Settings → Pages**。
4. 在 **Build and deployment** 中选择 **Deploy from a branch**。
5. 分支选择 `main`，目录选择 `/ (root)`，然后保存。
6. 等待约 1–3 分钟，GitHub 会显示可以访问的网址。

也可以在本文件夹中使用命令行：

```bash
git init
git add .
git commit -m "Add love letter website"
git branch -M main
git remote add origin https://github.com/你的用户名/aygmj.git
git push -u origin main
```

随后按照上面的第 3–6 步开启 GitHub Pages。

## 修改问题

使用文本编辑器打开 `script.js`，修改顶部 `questions` 数组中的五句话即可。
