// 選取所有具有 .next-btn 類別的導覽按鈕（支援第 1 頁底線列與第 2～4 頁膠囊按鈕）
const nextButtons = document.querySelectorAll('.next-btn');

// 為每一個按鈕加上點擊事件監聽器
nextButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    // 讀取按鈕上設定的目標區塊 id（例如：page2、page3、page4、page1）
    const targetId = btn.getAttribute('data-target');
    const targetSection = document.getElementById(targetId);

    // 如果有找到對應的頁面區塊，就平滑地滑動到該區塊
    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});