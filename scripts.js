let USD = null
let EUR = null
let GBP = null

async function getCurrencies() {
    const url = "https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,GBP-BRL";
  
    const response = await fetch(url);
    const data = await response.json();
  
    USD = Number(data.USDBRL.bid);
    EUR = Number(data.EURBRL.bid);
    GBP = Number(data.GBPBRL.bid);
  }

getCurrencies()

const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")

amount.addEventListener("input", () => {
    const hasCharactersRegex = /\D+/g
    amount.value = amount.value.replace(hasCharactersRegex, "")
})

form.onsubmit = (event) => {
    event.preventDefault()

    switch (currency.value) {
        case "USD":
            convertCurrency(amount.value, USD, "US$")
            break
        case "EUR":
            convertCurrency(amount.value, EUR, "€")
            break
        case "GBP":
            convertCurrency(amount.value, GBP, "£")
            break

    }
}

function convertCurrency(amount, price, symbol) {
    try {
        description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`
        result.textContent = `${formatCurrencyBRL(amount * price).replace("R$", "")} Reais`

        footer.classList.add("show-result")
    } catch (error) {
        footer.classList.remove("show-result")
        alert("Nao foi possivel converter, tente novamente!")
    }
}

function formatCurrencyBRL(value) {
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    })
}