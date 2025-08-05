const boardSize = 15;
const mineCount = 25;
const boardElement = document.getElementById('board');
const statusText = document.getElementById('status');
let board = [];
let minePositions = new Set();
let openedCount = 0;
let gameOver = false;

function createBoard() {
  board = [];
  minePositions.clear();
  boardElement.innerHTML = '';
  statusText.textContent = '';
  openedCount = 0;
  gameOver = false;

  for (let i = 0; i < boardSize * boardSize; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.index = i;
    boardElement.appendChild(cell);
    board.push(cell);
  }

  placeMines();
  board.forEach((cell) => {
    cell.addEventListener('click', handleLeftClick);
    cell.addEventListener('contextmenu', handleRightClick);
  });
}

function placeMines() {
  while (minePositions.size < mineCount) {
    let index = Math.floor(Math.random() * boardSize * boardSize);
    minePositions.add(index);
  }
}

function handleLeftClick(e) {
  if (gameOver) return;
  const index = parseInt(e.currentTarget.dataset.index);
  openCell(index);
  checkWin();
}

function handleRightClick(e) {
  e.preventDefault();
  if (gameOver) return;
  const cell = e.currentTarget;
  if (cell.classList.contains('open')) return;

  if (cell.classList.contains('flag')) {
    cell.classList.remove('flag');
  } else {
    cell.classList.add('flag');
  }
}

function openCell(index) {
  const cell = board[index];
  if (cell.classList.contains('open') || cell.classList.contains('flag')) return;

  cell.classList.add('open');

  if (minePositions.has(index)) {
    cell.classList.add('mine');
    statusText.textContent = '💥 게임 오버!';
    revealAllMines();
    gameOver = true;
    return;
  }

  openedCount++;
  const count = countAdjacentMines(index);
  if (count > 0) {
    cell.textContent = count;
  } else {
    getAdjacentIndices(index).forEach(openCell);
  }
}

function countAdjacentMines(index) {
  return getAdjacentIndices(index).filter(i => minePositions.has(i)).length;
}

function getAdjacentIndices(index) {
  const x = index % boardSize;
  const y = Math.floor(index / boardSize);
  const indices = [];

  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if (dx === 0 && dy === 0) continue;
      const nx = x + dx;
      const ny = y + dy;
      if (nx >= 0 && nx < boardSize && ny >= 0 && ny < boardSize) {
        indices.push(ny * boardSize + nx);
      }
    }
  }
  return indices;
}

function revealAllMines() {
  minePositions.forEach(i => {
    const cell = board[i];
    if (!cell.classList.contains('open')) {
      cell.classList.add('mine', 'open');
    }
  });
}

function checkWin() {
  if (openedCount === boardSize * boardSize - mineCount) {
    statusText.textContent = '🎉 승리했습니다!';
    gameOver = true;
    revealAllMines();
  }
}

createBoard();
