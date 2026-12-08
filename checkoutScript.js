var chosenSub = localStorage.getItem("Subscription");
var subTotal = 0;
var taxTotal = 0;
var totalPrice = 0;
var taxPercent = 0;

var billingState = document.getElementById("billState").value;



window.onload = function getPrice(){
    if (chosenSub == "subscription1"){
        subTotal = 9.99;
    }
    else if (chosenSub == "subscription2"){
        subTotal = 14.99;
    }
    else{
        subTotal = 19.99;
    }
    
    getSalesTax()
    
    taxTotal = (subTotal * taxPercent).toFixed(2);
    
    totalPrice = subTotal + Number(taxTotal);
    
    document.getElementById("Subtotal").innerHTML = "Subtotal: $" + subTotal;
    document.getElementById("Tax").innerHTML = "Tax: $" + taxTotal;
    document.getElementById("Total").innerHTML = "Total: $" + totalPrice;
}

function getSalesTax(){
    billingState = document.getElementById("billState").value
    switch (billingState) {
        case "Alabama":
            taxPercent = 0.0946;
            break;
        case "Alaska":
            taxPercent = 0.0182;
            break;
        case "Arizona":
            taxPercent = 0.0852;
            break;
        case "Arkansas":
            taxPercent = 0.0946;
            break;
        case "California":
            taxPercent = 0.0899;
            break;
        case "Colorado":
            taxPercent = 0.0749;
            break;
        case "Connecticut":
            taxPercent = 0.0635;
            break;
        case "Delaware":
            taxPercent = 0;
            break;
        case "Florida":
            taxPercent = 0.0698;
            break;
        case "Georgia":
            taxPercent = 0.0749;
            break;
        case "Hawaii":
            taxPercent = 0.045;
            break;
        case "Idaho":
            taxPercent = 0.0603;
            break;
        case "Illinois":
            taxPercent = 0.0896;
            break;
        case "Indiana":
            taxPercent = 0.07;
            break;
        case "Iowa":
            taxPercent = 0.0694;
            break;
        case "Kansas":
            taxPercent = 0.0869;
            break;
        case "Kentucky":
            taxPercent = 0.06;
            break;
        case "Louisiana":
            taxPercent = 0.1011;
            break;
        case "Maine":
            taxPercent = 0.055;
            break;
        case "Maryland":
            taxPercent = 0.06;
            break;
        case "Massachusettes":
            taxPercent = 0.0625;
            break;
        case "Michigan":
            taxPercent = 0.06;
            break;
        case "Minnesota":
            taxPercent = 0.0814;
            break;
        case "Mississippi":
            taxPercent = 0.0706;
            break;
        case "Missouri":
            taxPercent = 0.0844;
            break;
        case "Montana":
            taxPercent = 0;
            break;
        case "Nebraska":
            taxPercent = 0.0698;
            break;
        case "Nevada":
            taxPercent = 0.0824;
            break;
        case "New Hampshire":
            taxPercent = 0;
            break;
        case "New Jersey":
            taxPercent = 0.066;
            break;
        case "New Mexico":
            taxPercent = 0.0767;
            break;
        case "New York":
            taxPercent = 0.0854;
            break;
        case "North Carolina":
            taxPercent = 0.07;
            break;
        case "North Dakota":
            taxPercent = 0.0709;
            break;
        case "Ohio":
            taxPercent = 0.0729;
            break;
        case "Oklahoma":
            taxPercent = 0.0906;
            break;
        case "Oregan":
            taxPercent = 0;
            break;
        case "Pennsylvania":
            taxPercent = 0.0634;
            break;
        case "Rhode Island":
            taxPercent = 0.07;
            break;
        case "South Carolina":
            taxPercent = 0.0749;
            break;
        case "South Dakota":
            taxPercent = 0.0611;
            break;
        case "Tennessee":
            taxPercent = 0.0961;
            break;
        case "Texas":
            taxPercent = 0.0820;
            break;
        case "Utah":
            taxPercent = 0.0742;
            break;
        case "Vermont":
            taxPercent = 0.0639;
            break;
        case "Virginia":
            taxPercent = 0.0577;
            break;
        case "Washington":
            taxPercent = 0.0951;
            break;
        case "West Virginia":
            taxPercent = 0.0659;
            break;
        case "Wisconsin":
            taxPercent = 0.0572;
            break;
        case "Wyoming":
            taxPercent = 0.0556;
            break;
        default:
            taxPercent = 0.0946;
            break;
    }

}

document.addEventListener("change", function updateTotals(){
    taxTotal = (subTotal * taxPercent).toFixed(2);
    totalPrice = (subTotal + Number(taxTotal)).toFixed(2);
    
    document.getElementById("Tax").innerHTML = "Tax: $" + taxTotal;
    document.getElementById("Total").innerHTML = "Total: $" + totalPrice;
})

function goHome(){
    window.location.href = "index.html";
}

document.addEventListener("submit", function verifySub(event){
    event.preventDefault();
    const confirm = document.getElementById("checkoutConfirmation");
    const exp = document.getElementById("expiration").value;
    const now = new Date();
    var currentYearFull = now.getFullYear();
    var currentYearFullStr = currentYearFull.toString();
    var currentYear = currentYearFullStr.slice(-2);
    var currentMonth = now.getMonth();
    var expMonth = exp.slice(0,3);
    var expYear = exp.slice(-2);

    currentMonth = parseInt(currentMonth, 10);
    currentYear = parseInt(currentYear, 10);
    expMonth = parseInt(expMonth, 10);
    expYear = parseInt(expYear, 10);

    if(exp){
       
        if (expYear < currentYear){
            confirm.style.color = "red";
            confirm.innerHTML = "Invalid Card, please check information and try again, or use a different card.";
        }
        else if (expYear == currentYear){
            if (expMonth < currentMonth + 1){
            confirm.style.color = "red";
            confirm.innerHTML = "Invalid Card, please check information and try again, or use a different card.";
            }
            else{
            confirm.style.color = "green";
            confirm.innerHTML = "Thank you for Subscribing! Returning to Home Page...";
            if (chosenSub == "subscription1"){
                localStorage.setItem("subbed1", "true");
            }
            else if (chosenSub == "subscription2"){
                localStorage.setItem("subbed2", "true");
            }
            else if (chosenSub == "subscription3"){
                localStorage.setItem("subbed3", "true");
            }
            else{
                confirm.innerHTML = "Invalid subscription selected. Please select another subscription"
                confirm.style.color = "red";
            }
            setTimeout(goHome, 3000);
        }
        }
        else{
            confirm.style.color = "green";
            confirm.innerHTML = "Thank you for Subscribing! Returning to Home Page...";
            if (chosenSub == "subscription1"){
                localStorage.setItem("subbed1", "true");
            }
            else if (chosenSub == "subscription2"){
                localStorage.setItem("subbed2", "true");
            }
            else if (chosenSub == "subscription3"){
                localStorage.setItem("subbed3", "true");
            }
            else{
                confirm.innerHTML = "Invalid subscription selected. Please select another subscription"
                confirm.style.color = "red";
            }
            setTimeout(goHome, 3000);
        }
    }
});