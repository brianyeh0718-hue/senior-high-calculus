# 高中微積分互動教學網

高中微積分（數學甲選修）各章的互動教學網頁：NotebookLM 簡報輪播、互動視覺化、隨堂評量、資訊圖表、YouTube 教學影片，以及抽籤、計時器、畫筆等課堂工具。

網站網址：https://brianyeh0718-hue.github.io/senior-high-calculus/

## 資料夾結構

```
senior-high-calculus/
├─ index.html          網站首頁（自動列出所有章節）
├─ data/
│   ├─ chapters.js     ★ 目錄資料：新增或上線章節只要改這裡
│   ├─ render.js       依 chapters.js 產生章節卡片
│   └─ site.css        首頁、冊別目錄共用樣式
└─ calculus/           微積分
    ├─ index.html      微積分目錄
    └─ ch7/            第七章 導數的應用與函數圖形
        ├─ index.html
        └─ assets/     簡報圖、資訊圖表、封面（JPG）
```

網址規則：`…/senior-high-calculus/calculus/ch{章}/`，例如第七章是 `/calculus/ch7/`。

## 新增一章

1. 在本機的備課資料夾完成該章的 `05_教學網頁`。
2. 把 `05_教學網頁` 裡的所有檔案複製到 `calculus/chN/`（N 為章號）。
3. 確認章節網頁導覽列最前面有回到目錄的連結：`<a href="../"><b>⌂</b>微積分</a>`。
4. 打開 `data/chapters.js`，在 `chapters` 加一筆（`no`、`title`、`path`、`ready: true`、`desc`、`cover`）。
5. 提交並推送到 GitHub，約 1～2 分鐘後網站就會更新。

## 注意事項

- 本倉庫為公開倉庫，請勿放入學生個資、成績或有版權疑慮的課本內容。
- 教學影片放在 YouTube，不放進倉庫。
