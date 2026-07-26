const containerGrid = document.getElementById("container");
const resetButton = document.getElementById("resetBtn");
const gridSizeButton = document.getElementById("gridResolutionBtn");
const gridSizeInput = document.getElementById("gridResolutionInput");

let gridSize = 16;

function createGrid() {
  const cellPercent = 100 / gridSize;
  for (let i = 0; i < gridSize * gridSize; i++) {
    let grid = document.createElement("div");
    grid.className = "myGrid";
    grid.style.width = `${cellPercent}%`;
    grid.style.height = `${cellPercent}%`;
    containerGrid.appendChild(grid);
    grid.addEventListener("mouseover", () => {
      grid.style.backgroundColor = "black";
    });
  }
}

function setGridSize() {
  let inputValue = Number(gridSizeInput.value);
  if (!inputValue || inputValue < 1 || inputValue > 100) {
    alert("Masukkan angka yang valid (minimal 1) dan Jangan melebihi 100");
    return;
  }

  gridSize = inputValue;
  containerGrid.innerHTML = "";
  createGrid();
}

function eraseGrid() {
  const allGrids = document.querySelectorAll(".myGrid");
  allGrids.forEach((grid) => {
    grid.style.backgroundColor = "white";
  });
}

resetButton.addEventListener("click", eraseGrid);
gridSizeButton.addEventListener("click", setGridSize);

createGrid();
