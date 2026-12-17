var cells = document.getElementsByClassName("cell");

var numbers = [6, 5, 4, 12,
               1, 2, 8, 3,
               9, 13, 10, 15,
               7, 14, 11, 0];

function isNeighbor(a, b) {
    var rowA = Math.floor(a / 4);
    var colA = a % 4;
    var rowB = Math.floor(b / 4);
    var colB = b % 4;

    var diffRow = Math.abs(rowA - rowB);
    var diffCol = Math.abs(colA - colB);

    if (diffRow + diffCol == 1) {
        return true;
    }
    return false;
}

function draw() {
    for (var i = 0; i < 16; i++) {
        if (numbers[i] == 0) {
            cells[i].className = "cell empty";
            cells[i].innerHTML = "";
        } else {
            cells[i].className = "cell";
            cells[i].innerHTML = numbers[i];
        }
    }
}

function clickCell(n) {
    var emptyIndex = numbers.indexOf(0);

    if (isNeighbor(n, emptyIndex)) {
        numbers[emptyIndex] = numbers[n];
        numbers[n] = 0;
        draw();
    }
}

draw();