const menu = ["짜장면", "짬뽕", "볶음밥", "김치찌개", "된장찌개", "부대찌개", "돈까스", "초밥", "파스타", "피자", "햄버거", "샌드위치", "샐러드", "떡볶이", "라면"];

const recommendBtn = document.getElementById("recommend-btn");
const menuDisplay = document.getElementById("menu-display");

recommendBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * menu.length);
  const recommendedMenu = menu[randomIndex];
  menuDisplay.textContent = `오늘의 추천 메뉴는 ${recommendedMenu} 입니다!`;
});