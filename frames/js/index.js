const AmininAlgoritm = (a, b, c) => {
  if (a === 0) {
    if (b === 0 && c !== 0) {
      console.log('решений нет');
    } else if (b === 0 && c === 0) {
      console.log('x от - ∞ до + ∞');
    } else {
      console.log(-c / b);
    }
  } else {
    const d = b ** 2 - 4 * a * c;

    if (d > 0) {
      console.log((-b + d ** 0.5) / (2 * a));
      console.log((-b - d ** 0.5) / (2 * a));
    } else if (d === 0) {
      console.log(-b / (2 * a));
    } else {
      console.log('корней в R нет');
    }
  }
};

AmininAlgoritm(0, 0, 1);
AmininAlgoritm(1, 1, 1);
AmininAlgoritm(0, 0, 0);
AmininAlgoritm(0, 2, 4);
