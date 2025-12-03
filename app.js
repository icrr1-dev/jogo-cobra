document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector(".grid");
  const scoreDisplay = document.querySelector("span");
  const startBtn = document.querySelector(".start");

  const width = 10;
  let squares = [];


  function createGrid() {
    for (let i = 0; i < width * width; i++) {
      const square = document.createElement("div");
      grid.appendChild(square);
      squares.push(square);
    }
  }

  createGrid();

  let currentSnake = [2, 1, 0];
  let direction = 1;
  let appleIndex = 0;
  let score = 0;
  let intervalTime = 300;
  let speed = 0.9;
  let interval = 0;

  function startGame() {
    clearInterval(interval);

    currentSnake.forEach(i => squares[i].classList.remove("snake"));
    squares[appleIndex].classList.remove("apple");

    score = 0;
    scoreDisplay.textContent = score;

    direction = 1;
    currentSnake = [2, 1, 0];
    intervalTime = 300;

    currentSnake.forEach(i => squares[i].classList.add("snake"));
    randomApple();

    interval = setInterval(move, intervalTime);
  }

  function move() {
    if (
      (currentSnake[0] + width >= width * width && direction === width) ||
      (currentSnake[0] % width === width - 1 && direction === 1) ||
      (currentSnake[0] % width === 0 && direction === -1) ||
      (currentSnake[0] - width < 0 && direction === -width) ||
      squares[currentSnake[0] + direction].classList.contains("snake")
    ) {
      return clearInterval(interval);
    }

    const tail = currentSnake.pop();
    squares[tail].classList.remove("snake");
    currentSnake.unshift(currentSnake[0] + direction);

    // comer maçã
    if (squares[currentSnake[0]].classList.contains("apple")) {
      squares[currentSnake[0]].classList.remove("apple");
      squares[tail].classList.add("snake");
      currentSnake.push(tail);
      randomApple();

      score++;
      scoreDisplay.textContent = score;

      clearInterval(interval);
      intervalTime *= speed;
      interval = setInterval(move, intervalTime);
    }

    squares[currentSnake[0]].classList.add("snake");
  }

  function randomApple() {
    do {
      appleIndex = Math.floor(Math.random() * squares.length);
    } while (squares[appleIndex].classList.contains("snake"));

    squares[appleIndex].classList.add("apple");
  }

  function control(e) {
    if (e.key === "ArrowRight") direction = 1;
    if (e.key === "ArrowUp") direction = -width;
    if (e.key === "ArrowLeft") direction = -1;
    if (e.key === "ArrowDown") direction = width;
  }

  document.addEventListener("keydown", control);
  startBtn.addEventListener("click", startGame);
});
