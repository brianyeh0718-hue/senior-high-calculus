/*
  網站目錄資料：新增或上線一個章節時，只要修改這個檔案。
  - ready: true  → 首頁與冊別目錄會顯示可點選的卡片
  - ready: false → 顯示「準備中」
  - path 是相對於網站根目錄的資料夾（結尾要有 /）；章節資料夾用 ch7 這種寫法
  - desc 格式：「各小節主題（頓號分隔）；含心智圖與 N 張學習卡」，沒有心智圖、學習卡時寫隨堂評量題數
*/
window.SITE = {
  title: '高中微積分互動教學網',
  books: [
    {
      id: 'calculus',
      title: '微積分',
      grade: '數學甲（選修）',
      path: 'calculus/',
      chapters: [
        { no: '第六章', title: '導數與微分法', path: 'calculus/ch6/', ready: true,
          desc: '代數函數的導數、三角反三角指數與對數函數的導數、隱函數微分、導數的近似值、反函數的導數、高階導數、不定型與羅必達法則；含 84 題隨堂評量', cover: 'calculus/ch6/assets/cover.jpg' },
        { no: '第七章', title: '導數的應用與函數圖形', path: 'calculus/ch7/', ready: true,
          desc: '三大定理、判斷函數行為、描繪函數圖形、導函數的圖形、參數式極座標與向量；含 60 題隨堂評量', cover: 'calculus/ch7/assets/cover.jpg' }
      ]
    }
  ]
};
