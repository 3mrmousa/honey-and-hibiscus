/** "EGP 95" — used anywhere a price is printed. */
export function money(amount: number, currency = "EGP") {
  return `${currency} ${amount}`;
}
