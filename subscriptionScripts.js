const subButton1 = document.getElementById("subscribeButton1");
const subButton2 = document.getElementById("subscribeButton2");
const subButton3 = document.getElementById("subscribeButton3");
var subbed1 = localStorage.getItem("subbed1");
var subbed2 = localStorage.getItem("subbed2");
var subbed3 = localStorage.getItem("subbed3");
var chosenSub = ""

window.onload = function isSubbed(){
    if(subbed1 == "true"){
        subButton1.innerHTML = 'Subscribed';
    }
    if(subbed2 == "true"){
        subButton2.innerHTML = 'Subscribed';
    }
    if(subbed3 == "true"){
        subButton3.innerHTML = 'Subscribed';
    }
}

subButton1.addEventListener("click", function chooseSub(){
    chosenSub = "subscription1";
    localStorage.setItem("Subscription", chosenSub);
});

subButton2.addEventListener("click", function chooseSub(){
    chosenSub = "subscription2"
    localStorage.setItem("Subscription", chosenSub)
});

subButton3.addEventListener("click", function chooseSub(){
    chosenSub = "subscription3"
    localStorage.setItem("Subscription", chosenSub)
});
