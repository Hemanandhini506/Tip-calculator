function calculateTip() {
    let bill = document.getElementById("billAmount").value;
    let service = document.getElementById("serviceQuality").value;
    let people = document.getElementById("people").value;

    if (bill === "" || people === "" || people <= 0) {
        alert("Please enter valid values");
        return;
    }

    let tipAmount = bill * service;
    let totalAmount = Number(bill) + tipAmount;
    let perPerson = totalAmount / people;

    document.getElementById("tip").innerText = tipAmount.toFixed(2);
    document.getElementById("total").innerText = totalAmount.toFixed(2);
    document.getElementById("perPerson").innerText = perPerson.toFixed(2);
}
