var cells = document.getElementsByClassName("cell");
var emptyIndex = 15;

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

function clickCell(n) {
    if (isNeighbor(n, emptyIndex)) {
        cells[n].className = "cell empty";
        cells[emptyIndex].className = "cell";
        emptyIndex = n;
    }
}