# 2028 就业备考工作台

按北京时间从 2026-12-18 到 2028-06-30 自动生成学习安排。每个完整滚动周 7 天、每天 60 分钟，其中 5 天是事业编／公务员方向（约 71%），2 天是辅导员方向（约 29%）。教师资格证备考独立安排，不在此处重复计时。

## 使用
- 今日总览：打开网页自动定位到北京时间当天；可以选择其他日期。任务步骤支持勾选，实际学习时长、题数、答对数、笔记和完成状态需要手动记录。
- 周计划与考核：汇总实际时长、完成率及客观题正确率；填写周复盘。记录足够且正确率低于初期参考线时，可选择替换下周一个事业编任务为补弱复测，不增加总时间。
- 学习记录：按月汇总，保存月度复盘、导出 CSV。
- 错题本：记录错因、方法和复测状态。
- 阶段路线：五个阶段的目标、验收点与报考准备。
- 备份与设置：JSON 导出/恢复。导入会按日期及编号合并，冲突时导入值覆盖本机记录。

所有实际学习数据仅保存在当前网站来源的浏览器 localStorage 中。无服务器、无账号、无第三方统计。切换设备、浏览器或从离线页面换到 GitHub Pages 时，请导出再导入。清除站点数据可能丢失记录，建议每周备份。不要把备份文件提交到公开仓库。

## 在 Windows 上首次部署到 GitHub
1. 打开 https://github.com/new，新建仓库 `career-prep-2028`。如果使用免费公开 GitHub Pages，请选择 Public（公开），不勾选 Add a README、.gitignore 或 License，避免初次推送冲突。此项目不包含姓名、学校、个人履历和实际学习记录。
2. 解压源码包。确保隐藏目录 `.github/workflows/deploy.yml` 保留。建议在解压后的项目目录使用 Git Bash 或 PowerShell 执行下列命令（将 YOUR-USERNAME 替换成自己的用户名）。
   ```powershell
   git init -b main
   git add .
   git commit -m "Initial career prep dashboard"
   git remote add origin https://github.com/YOUR-USERNAME/career-prep-2028.git
   git push -u origin main
   ```
   若已有 GitHub Desktop，也可选择 Add Local Repository，再 Publish repository；确保默认分支为 main。
3. 仓库页面进入 Settings → Pages，在 Build and deployment 下将 Source 改为 GitHub Actions。
4. 仓库进入 Actions，选择“每日计划检查与部署”，点击 Run workflow，等待 build、deploy 两个任务均变为绿色。
5. 在 Settings → Pages 打开已显示的站点网址。通常为 `https://YOUR-USERNAME.github.io/career-prep-2028/`，以仓库页面实际显示为准。

GitHub Actions 配置为每次 main 推送时运行，也可手动运行，并在北京时间每天 07:15 计划运行。它会执行自动测试、生成网页和 `daily-plan.json` 快照，再部署静态页面。无需购买 API 或设置密钥。Actions 的定时执行可能延迟；公开仓库长时间无活动可能停用定时工作流（需在 Actions 重新启用）。即使工作流未如期运行，网页仍按浏览器日期计算当天任务，不依赖每日服务器任务。定时部署不是招聘公告爬虫，也不发送每日推送通知。

GitHub 官方说明：
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule

## 本地调试
要求 Node.js 20+，无第三方 npm 依赖。
```powershell
npm test
npm run build
```
生成的 `dist/index.html` 是完整离线文件，可直接打开；`dist/daily-plan.json` 是构建日期的计划快照。离线文件方式的本地存储是否持久保留取决于浏览器，仍需备份。

## 规划边界
- 前期以判断推理、言语理解、资料分析和数量关系为主；网课拆分至每日可用时间。具体教材与课程章节尚未指定。
- 2027 年第二季度后引入综应A类与申论，后期任务为可调整的通用训练。根据届时公告核查专业资格、考试科目和招聘时间。
- 70%正确率是初期诊断参考值，不是官方录取标准。没有题数就不显示实际正确率。
- 不自动采集招聘信息，不自动报名，不自动发送消息，也不把个人记录提交至 GitHub。
