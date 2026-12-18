// 第 24、25 頁
const works = document.querySelector(".works");
console.log("作品區", works);
const layout = document.querySelector(".layout-toggle");
layout.addEventListener("click", function () {
  const list = works.classList.toggle("is-list");
  layout.textContent = list ? "改用網格" : "改用清單";
});

// 第 26 頁
const addWork = document.querySelector(".add-work");
addWork.addEventListener("click", function () {
  const card = document.createElement("section");
  card.className = "work";
  const title = document.createElement("h3");
  title.textContent = "外場交接";
  const note = document.createElement("p");
  note.textContent = "記下今天還沒完成的工作。";
  card.append(title, note);
  works.append(card);
  updateWorks();
  addWork.disabled = true;
  addWork.textContent = "已新增外場交接";
});

// 第 27 頁
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
menu.addEventListener("click", function () {
  const open = nav.classList.toggle("is-open");
  menu.setAttribute("aria-expanded", String(open));
});
