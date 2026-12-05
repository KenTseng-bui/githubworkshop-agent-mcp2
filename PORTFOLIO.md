# 我的待辦清單 Web App

這是在 GitHub Copilot 實戰工作坊中完成的待辦清單 Web App。使用者可以新增待辦、管理完成狀態，並依照個人偏好切換主題與篩選清單。

## 線上展示

GitHub Pages 網址：`https://<你的帳號>.github.io/<你的repo名稱>/`

## 功能

- 新增待辦、標記完成或未完成，並可逐筆刪除。
- 依「全部」、「未完成」或「已完成」篩選待辦；重新整理後保留上次選擇。
- 顯示未完成項目數量，並在清單沒有符合項目時提供提示。
- 一次清除所有已完成項目；清除前會要求確認，沒有已完成項目時按鈕會隱藏。
- 支援淺色與深色主題：預設跟隨作業系統偏好，也可手動切換並記住選擇。
- 採用響應式版面，並為表單、篩選與操作按鈕提供基本的無障礙標示。

## 技術

- 使用純 HTML、CSS 與原生 JavaScript 製作。
- 不使用前端框架或外部套件，亦不依賴外部 CDN。
- 待辦資料、主題偏好與篩選條件儲存在瀏覽器的 `localStorage`。
- 使用 CSS 變數管理色彩，並以 `prefers-color-scheme` 支援系統深色模式偏好。

## 開發方式

專案在 GitHub Copilot 實戰工作坊中以 Copilot Agent Mode 協助開發。透過 MCP 工具查閱 Microsoft Learn 文件與 GitHub Issue，並將專案規則整理在 `.github/copilot-instructions.md`。

另外，`.github/prompts/fix-issue.prompt.md` 將 Issue 處理流程整理成可重複使用的 agentic workflow：先閱讀需求並提出計畫，取得確認後再建立分支、修改程式、驗證結果，接著提交推送並建立 Pull Request。

## 我學到什麼

- 如何把使用者回報的問題拆解成可驗證的需求與修改計畫。
- 如何使用 `localStorage` 保存待辦資料及篩選、主題偏好。
- 如何結合 `prefers-color-scheme` 與手動選擇，支援淺色和深色主題。
- 如何透過 MCP 查閱官方文件與 GitHub Issue，並把重複工作整理成 prompt workflow。
- 如何在瀏覽器驗證互動行為，並以分支、提交與 Pull Request 管理變更。
