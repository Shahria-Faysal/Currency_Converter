const BASE_URL =
    "https://api.currencyapi.com/v3/latest?apikey=cur_live_lLujv7aSWKMnu5ysoZb1VufrduH3KOT9WSMXFbtY";
let dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromcurr = document.querySelector(".from select")
const tocurr = document.querySelector(".to select")
const msg = document.querySelector(".msg")



for (let select of dropdowns) {
    for (crcode in countryList) {
        let newOpt = document.createElement("option");
        newOpt.innerText = crcode;
        newOpt.value = crcode;
        select.append(newOpt);

        if (select.name === "from" && crcode === "USD") {
            newOpt.selected = "selected";
        }

        else if (select.name === "to" && crcode === "BDT") {
            newOpt.selected = "selected";
        }
    }

    select.addEventListener("change", (evt) => {
        flag(evt.target);
    })
}

const flag = (element) => {
    let crcode = element.value;
    let countryCode = countryList[crcode];
    let newsrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    element.parentElement.querySelector("img").src = newsrc;

}



const UpdateRate = async () => {
    let amount = document.querySelector(".amount input")
    let amtval = amount.value;

    if (amtval === "" || amtval < 1) {

        amtval = 1;
        amount.value = "1";
    }

    const URL = `${BASE_URL}&base_currency=${fromcurr.value}&currencies[]=${tocurr.value}`;
    try {

        let response = await fetch(URL);
        if (!response.ok) {
            throw new Error("Failed to fetch exchange rates.");
        }

        let data = await response.json();

        let rate = data.data[tocurr.value].value;
        let finalAmount = amtval * rate;
        msg.innerText = `${amtval} ${fromcurr.value} = ${finalAmount} ${tocurr.value}`

    } catch (error) {
        console.error("Error fetching exchange rates:", error);
        alert("Failed to fetch exchange rates. Please try again later.");
    }
}

btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    UpdateRate();

})

window.addEventListener("load", () => {
    UpdateRate();
})