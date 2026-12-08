const amount = document.getElementById("amount");
const from = document.getElementById("from");
const to = document.getElementById("to");
const convert = document.getElementById("convert");
const swap = document.getElementById("swap");
const result = document.getElementById("result");

// Currency conversion
async function convertCurrency() {
    const value = Number(amount.value);

    if (!Number.isFinite(value) || value <= 0) {
        result.innerText = "Please enter a valid amount!";
        return;
    }

    const fromCurrency = from.value;
    const toCurrency = to.value;

    result.innerText = "Converting...";

    try {
        const url = `https://open.er-api.com/v6/latest/${fromCurrency}`;

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok || data.result !== "success") {
            throw new Error("Exchange rate unavailable");
        }

        const rate = data.rates[toCurrency];
        const convertedAmount = value * rate;

        result.innerText =
            `${value} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`;

    } catch (error) {
        result.innerText = "Something went wrong. Try again!";
        console.log(error);
    }
}

// Convert button
convert.addEventListener("click", convertCurrency);

// Swap currencies
swap.addEventListener("click", () => {
    const temp = from.value;
    from.value = to.value;
    to.value = temp;

    convertCurrency();
});



