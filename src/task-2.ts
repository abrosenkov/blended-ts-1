


function convertCurrency2(amount: number, currency: string) {
  console.log(`Converting ${amount} to ${currency}`);
}

interface ConvertCurrencyParams {
    amount: number;
    currency: "USD" | "EUR" | "UAH";
}

function convertCurrency({ amount, currency }: ConvertCurrencyParams) {
  console.log(`Converting ${amount} to ${currency}`);
}

console.log(convertCurrency2, convertCurrency);