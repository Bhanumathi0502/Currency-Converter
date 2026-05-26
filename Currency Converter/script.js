function convertCurrency(){

    let amount =
    document.getElementById("amount").value;

    let currency =
    document.getElementById("currency").value;

    if(amount == ""){

        document.getElementById("result").innerHTML =
        "⚠ Enter Amount";

        return;
    }

    let rates = {

        USD:0.012,
        EUR:0.011,
        GBP:0.0095,
        JPY:1.88,
        AUD:0.018,
        CAD:0.016,
        SGD:0.016,
        AED:0.044,
        SAR:0.045,
        CNY:0.087
    };

    let symbols = {

        USD:"$",
        EUR:"€",
        GBP:"£",
        JPY:"¥",
        AUD:"A$",
        CAD:"C$",
        SGD:"S$",
        AED:"د.إ",
        SAR:"﷼",
        CNY:"¥"
    };

    let converted =
    amount * rates[currency];

    document.getElementById("result").innerHTML =

    "₹ " + amount +
    " = " +
    symbols[currency] +
    converted.toFixed(2) +
    " " + currency;
}