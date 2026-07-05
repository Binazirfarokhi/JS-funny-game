const puzzle = document.querySelector("#puzzle");

const shuffleButton =
  document.querySelector("#shuffleButton");

const message =
  document.querySelector("#message");


// An empty string represents the empty space
let tiles = [
  1, 2, 3,
  4, 5, 6,
  7, 8, ""
];


// Display all tiles on the page
function displayPuzzle() {

  puzzle.innerHTML = "";

  for (let i = 0; i < tiles.length; i++) {

    const tile = document.createElement("button");

    tile.classList.add("tile");
    tile.textContent = tiles[i];


    // Check if this is the empty tile
    if (tiles[i] === "") {

      tile.classList.add("empty");

    } else {

      tile.addEventListener("click", function () {

        moveTile(i);

      });

    }

    puzzle.appendChild(tile);
  }
}


// Move a tile into the empty space
function moveTile(clickedIndex) {

  const emptyIndex = tiles.indexOf("");

  const clickedRow =
    Math.floor(clickedIndex / 3);

  const emptyRow =
    Math.floor(emptyIndex / 3);


  // Check horizontal movement
  const horizontalMove =
    (
      clickedIndex === emptyIndex - 1 ||
      clickedIndex === emptyIndex + 1
    )
    &&
    clickedRow === emptyRow;


  // Check vertical movement
  const verticalMove =
    clickedIndex === emptyIndex - 3 ||
    clickedIndex === emptyIndex + 3;


  if (horizontalMove || verticalMove) {

    // Put the clicked number in the empty space
    tiles[emptyIndex] = tiles[clickedIndex];

    // Make the clicked position empty
    tiles[clickedIndex] = "";

    displayPuzzle();

    checkWinner();
  }
}


// Shuffle the puzzle using valid moves
function shufflePuzzle() {

  message.textContent = "";

  for (let i = 0; i < 100; i++) {

    const emptyIndex = tiles.indexOf("");

    const possibleMoves = [];

    const row = Math.floor(emptyIndex / 3);

    const column = emptyIndex % 3;


    // Tile above
    if (row > 0) {
      possibleMoves.push(emptyIndex - 3);
    }

    // Tile below
    if (row < 2) {
      possibleMoves.push(emptyIndex + 3);
    }

    // Tile on the left
    if (column > 0) {
      possibleMoves.push(emptyIndex - 1);
    }

    // Tile on the right
    if (column < 2) {
      possibleMoves.push(emptyIndex + 1);
    }


    const randomNumber =
      Math.floor(Math.random() * possibleMoves.length);

    const tileToMove =
      possibleMoves[randomNumber];


    // Move the randomly selected tile
    tiles[emptyIndex] = tiles[tileToMove];

    tiles[tileToMove] = "";
  }

  displayPuzzle();
}


// Check if the puzzle is solved
function checkWinner() {

  const correctOrder = [
    1, 2, 3,
    4, 5, 6,
    7, 8, ""
  ];

  if (tiles.toString() === correctOrder.toString()) {

    message.textContent =
      "Great job! You solved the puzzle!";
  }
}


// Run shufflePuzzle when the button is clicked
shuffleButton.addEventListener(
  "click",
  shufflePuzzle
);


// Display the puzzle when the page opens
displayPuzzle();
