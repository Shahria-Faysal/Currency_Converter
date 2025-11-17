const BASE_URL =
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
let dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromcurr = document.querySelector(".From select")
const tocurr = document.querySelector(".To select")
const msg = document.querySelector(".msg")



for (let select of dropdowns) {
    for (crcode in countryList) {
        let newOpt = document.createElement("option");
        newOpt.innerText = crcode;
        newOpt.value = crcode;
        select.append(newOpt);

        if (select.name === "From" && crcode === "USD") {
            newOpt.selected = "selected";
        }

        else if (select.name === "To" && crcode === "BDT") {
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

    const URL = `${BASE_URL}/${fromcurr.value.toLowerCase()}`;
    try{
        
        let response = await fetch(URL);
        if (!response.ok) {
            throw new Error("Failed to fetch exchange rates.");
        }
    
            let data = await response.json();

            let rate = data.data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()].value;
            let finalAmount = amtval * rate;
            msg.innerText = `${amtval} ${fromcurr.value} = ${finalAmount} ${tocurr.value}`

        }  catch (error) {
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
