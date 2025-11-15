const board = document.getElementById("game-board");
const movesCount = document.getElementById("moves-count");
const message = document.getElementById("message");
const winSound = document.getElementById("sound-win");

// الحيوانات من ملفاتك الأصلية
const animals = [
  {id:"lion", img:"assets/images/lion.png", sound:"assets/sounds/lion.mp3"},
  {id:"dog", img:"assets/images/dog.png", sound:"assets/sounds/dog.mp3"},
  {id:"cat", img:"assets/images/2.jpg", sound:"assets/sounds/cat.mp3"},
  {id:"donkey", img:"assets/images/donke.png", sound:"assets/sounds/donke.mp3"},
  {id:"duck", img:"assets/images/duck.png", sound:"assets/sounds/duck.mp3"},
  {id:"horse", img:"assets/images/horse.png", sound:"assets/sounds/horse.mp3"},
  {id:"rooster", img:"assets/images/rooster.png", sound:"assets/sounds/rooster.mp3"},
  {id:"sheep", img:"assets/images/sheep.png", sound:"assets/sounds/sheep.mp3"}
];

// عمل 2 كرت لكل حيوان
let deck = [...animals, ...animals];

let firstCard = null;
let secondCard = null;
let lock = false;
let moves = 0;

// خلط البطاقات
deck.sort(() => Math.random() - 0.5);

deck.forEach(animal => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.id = animal.id;

  const img = document.createElement("img");
  img.src = animal.img;
  img.style.display = "none";

  card.appendChild(img);
  board.appendChild(card);

  // عند النقر على البطاقة
  card.addEventListener("click", () => {
    if (lock || card.classList.contains("flipped")) return;

    card.classList.add("flipped");
    img.style.display = "block";

    new Audio(animal.sound).play();

    if (!firstCard) {
      firstCard = card;
    } else {
      secondCard = card;
      lock = true;
      moves++;
      movesCount.textContent = moves;

      checkMatch();
    }
  });
});

function checkMatch() {
  if (firstCard.dataset.id === secondCard.dataset.id) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");

    firstCard = null;
    secondCard = null;
    lock = false;

    checkWin();
  } else {
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");

      firstCard.querySelector("img").style.display = "none";
      secondCard.querySelector("img").style.display = "none";

      firstCard = null;
      secondCard = null;
      lock = false;
    }, 1000);
  }
}

function checkWin() {
  const matched = document.querySelectorAll(".matched").length;

  if (matched === deck.length) {
    message.textContent = "أحسنت! لقد أكملت اللعبة 🎉";
    winSound.play();
  }
}
