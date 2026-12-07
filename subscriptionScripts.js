const subButton1 = document.getElementById("subscribeButton1");
const subButton2 = document.getElementById("subscribeButton2");
const subButton3 = document.getElementById("subscribeButton3");
var subbed1 = localStorage.getItem("subbed1");
var subbed2 = localStorage.getItem("subbed2");
var subbed3 = localStorage.getItem("subbed3");
var chosenSub = ""

window.onload = function isSubbed(){
    if(subbed1 == "true"){
        subButton1.innerHTML = '<button id="subscribeButton1">"Subscribed"</button>';
    }
    if(subbed2 == "true"){
        subButton2.innerHTML = '<button id="subscribeButton2">"Subscribed"</button>';
    }
    if(subbed3 == "true"){
        subButton3.innerHTML = '<button id="subscribeButton3">"Subscribed"</button>';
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

const sub1 = document.getElementById("sub1");
const sub2 = document.getElementById("sub2");
const sub3 = document.getElementById("sub3");

sub1.addEventListener("click", function(){
    localStorage.setItem("subbed1", "true");
});
sub2.addEventListener("click", function(){
    localStorage.setItem("subbed1", "true");
});
sub3.addEventListener("click", function(){
    localStorage.setItem("subbed1", "true");
});