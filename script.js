const containerGrid = document.getElementById("container");

for (let i = 0; i < 16*16; i++) {
  let grid = document.createElement("div");
  grid.className = 'myGrid';
  containerGrid.appendChild(grid);
}
