function convertNumber(roman) {
  const values = { I:1, V:5, X:10, L:50, C:100, D:500, M:1000 };
  roman = roman.toUpperCase();

  let total = 0;
  let i = 0;

  while (i < roman.length) {
    // Valor de la letra actual
    let current = values[roman[i]];

    // Valor de la siguiente letra (si existe)
    let next = 0;
    if (i + 1 < roman.length) {
      next = values[roman[i + 1]];
    }

    // Si la siguiente letra es mayor, se resta
    if (next > current) {
      total = total + (next - current);
      i = i + 2; // saltamos 2 letras
    } else {
      // Sino, simplemente sumamos
      total = total + current;
      i = i + 1;
    }
  }

  return total;
}
module.exports = { convertNumber };