console.log("作品集已開啟");

// 第 13 頁
const theme = document.querySelector(".theme");
function changeTheme() {
  document.body.classList.toggle("dark");
}
theme.addEventListener("click", changeTheme);

// 第 14 頁
const cards = document.querySelectorAll(".work");
for (const card of cards) {
  console.log(card.querySelector("h3").textContent, card.classList.contains("schedule"));
}

// 第 15、16 頁
const filter = document.querySelector(".filter");
let filtered = false;
function buttonText(active) {
  if (active) {
    return "顯示全部";
  }
  return "只看排班";
}

function updateWorks() {
  for (const card of document.querySelectorAll(".work")) {
    card.hidden = filtered && !card.classList.contains("schedule");
  }
  filter.textContent = buttonText(filtered);
}
updateWorks();

filter.addEventListener("click", function () {
  filtered = !filtered;
  updateWorks();
});
