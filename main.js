const menu = [
  { name: "짜장면", img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=800" },
  { name: "짬뽕", img: "https://images.unsplash.com/photo-1627286333941-32ca14328f4e?auto=format&fit=crop&q=80&w=800" },
  { name: "볶음밥", img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=800" },
  { name: "김치찌개", img: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&q=80&w=800" },
  { name: "된장찌개", img: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&q=80&w=800" },
  { name: "부대찌개", img: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&q=80&w=800" },
  { name: "돈까스", img: "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?auto=format&fit=crop&q=80&w=800" },
  { name: "초밥", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=800" },
  { name: "파스타", img: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=800" },
  { name: "피자", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800" },
  { name: "햄버거", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800" },
  { name: "샌드위치", img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800" },
  { name: "샐러드", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800" },
  { name: "떡볶이", img: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&q=80&w=800" },
  { name: "라면", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=800" }
];

const recommendBtn = document.getElementById("recommend-btn");
const menuDisplay = document.getElementById("menu-display");

recommendBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * menu.length);
  const recommendedMenu = menu[randomIndex];
  
  menuDisplay.innerHTML = `
    <div class="card">
      <img src="${recommendedMenu.img}" alt="${recommendedMenu.name}" class="food-img">
      <div class="card-content">
        <h2>오늘의 추천 메뉴: ${recommendedMenu.name}</h2>
        <p>어때요? 오늘은 ${recommendedMenu.name} 어떠신가요?</p>
      </div>
    </div>
  `;
});