/**
 * 점심 메뉴 추첨기 - 카테고리 선택 후 GO!로 랜덤 추천
 */

const MENUS = {
  한식: [
    "김치찌개", "된장찌개", "비빔밥", "불고기", "제육볶음", "갈비탕", "삼겹살",
    "냉면", "칼국수", "잡채", "불고기덮밥", "김치볶음밥", "순두부찌개", "감자탕",
    "닭볶음탕", "수육", "곱창", "족발", "파전", "전골", "닭갈비", "부대찌개"
  ],
  중식: [
    "짜장면", "짬뽕", "탕수육", "볶음밥", "유니짜장", "깐풍기", "양장피",
    "마파두부", "유니짬뽕", "간짜장", "삼선짜장", "쟁반짜장", "라조기",
    "동파육", "꿔바로우", "만두", "우동", "중화비빔밥", "팔보채", "춘권"
  ],
  양식: [
    "파스타", "피자", "스테이크", "햄버거", "리조또", "그라탕", "오므라이스",
    "크림파스타", "토마토파스타", "치킨커리", "필라프", "샐러드", "브런치",
    "베이글", "팬케이크", "오믈렛", "감자그라탕", "치즈스테이크", "치킨버거"
  ],
  일식: [
    "돈카츠", "라멘", "우동", "초밥", "돈부리", "가츠동", "오니기리",
    "규동", "오코노미야키", "타코야키", "덮밥", "소바", "카레", "사시미",
    "텐동", "야키소바", "오뎅", "오마카세", "참치덮밥", "연어덮밥"
  ],
  분식: [
    "떡볶이", "순대", "튀김", "김밥", "라면", "쫄면", "비빔냉면",
    "만두", "핫도그", "감자탕", "돈까스", "제육", "쌀국수", "칼국수",
    "라볶이", "돈까스덮밥", "김치찌개", "된장찌개", "비빔밥", "어묵"
  ],
  동남아식: [
    "쌀국수", "팟타이", "분짜", "반미", "타이커리", "똠얌꿍", "그린커리",
    "베트남쌀국수", "인도커리", "나시고렝", "쌀국수볶음", "봄롤", "반쎄오",
    "카오팟", "팟씨이유", "팟카파오", "꿀떡팟타이"
  ]
};

const EMOJIS = ["🍜", "🍲", "🥢", "🍽️", "✨", "🍴", "🥄", "💛", "🌸"];

const categoryBtns = document.querySelectorAll(".category-btn");
const goBtn = document.getElementById("goBtn");
const resultSection = document.getElementById("resultSection");
const resultMenu = document.getElementById("resultMenu");
const resultEmoji = document.getElementById("resultEmoji");

let selectedCategory = null;

function init() {
  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", () => selectCategory(btn));
  });
  goBtn.addEventListener("click", pickMenu);
}

function selectCategory(btn) {
  categoryBtns.forEach((b) => b.classList.remove("selected"));
  btn.classList.add("selected");
  selectedCategory = btn.dataset.category;
  goBtn.disabled = false;
  resultSection.classList.remove("visible");
  resultSection.setAttribute("aria-hidden", "true");
}

function pickMenu() {
  if (!selectedCategory) return;

  const list = MENUS[selectedCategory];
  const menu = list[Math.floor(Math.random() * list.length)];
  const emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];

  resultMenu.textContent = menu;
  resultEmoji.textContent = emoji;
  resultSection.classList.add("visible");
  resultSection.setAttribute("aria-hidden", "false");
}

init();
