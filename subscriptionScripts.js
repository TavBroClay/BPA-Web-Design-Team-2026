const subButton1 = document.getElementById("subscribeButton1");
const subButton2 = document.getElementById("subscribeButton2");
const subButton3 = document.getElementById("subscribeButton3");

const button1 = document.getElementById("subButtonWrap1");
const button2 = document.getElementById("subButtonWrap2");
const button3 = document.getElementById("subButtonWrap3");

var subbedButton1 = document.getElementById("subscribedButton1");
var subbedButton2 = document.getElementById("subscribedButton2");
var subbedButton3 = document.getElementById("subscribedButton3");

var subbed1 = localStorage.getItem("subbed1");
var subbed2 = localStorage.getItem("subbed2");
var subbed3 = localStorage.getItem("subbed3");
var chosenSub = "";

var loggedIn = localStorage.getItem("loggedIn");

window.onload = function isSubbed(){
    if(subbed1 == "true" && loggedIn == "true"){
        button1.innerHTML = '<button id = subscribedButton1 class = subscribedButton>Subscribed</button>';
    }
    if(subbed2 == "true" && loggedIn == "true"){
        button2.innerHTML = '<button id = subscribedButton2 class = subscribedButton>Subscribed</button>';
    }
    if(subbed3 == "true" && loggedIn == "true"){
        button3.innerHTML = '<button id = subscribedButton3 class = subscribedButton>Subscribed</button>';
    }
}

subButton1.addEventListener("click", function chooseSub(){
    chosenSub = "subscription1";
    localStorage.setItem("Subscription", chosenSub);
});

subButton2.addEventListener("click", function chooseSub(){
    chosenSub = "subscription2";
    localStorage.setItem("Subscription", chosenSub);
});

subButton3.addEventListener("click", function chooseSub(){
    chosenSub = "subscription3";
    localStorage.setItem("Subscription", chosenSub);
});

function unsubHover(event){
    var element = event.target;
    if (element.className == "subscribedButton"){
        if (element.id == "subscribedButton1"){
            if(subbed1== "true"){
                subscribedButton1.innerHTML = 'Unsubscribe';
                element.addEventListener("click", function unsubscribe(){
                    localStorage.removeItem("subbed1");
                    button1.innerHTML = '<a id="subscribeButton1" class="subscribeButton" href="checkout.html">Subscribe</a>';
                });
                element.addEventListener("mouseout", function unsubHoverOut(){
                    subscribedButton1.innerHTML = 'Subscribed';
                });
            };
        };
        if (element.id == "subscribedButton2"){
            if(subbed2 == "true"){
                subscribedButton2.innerHTML = 'Unsubscribe';
                element.addEventListener("click", function unsubscribe(){
                    localStorage.removeItem("subbed2");
                    button2.innerHTML = '<a id="subscribeButton2" class="subscribeButton" href="checkout.html">Subscribe</a>';
                });
                element.addEventListener("mouseout", function unsubHoverOut(){
                    subscribedButton2.innerHTML = 'Subscribed';
                });
            };
        };
        if (element.id == "subscribedButton3"){
            if(subbed3 == "true"){
                subscribedButton3.innerHTML = 'Unsubscribe';
                element.addEventListener("click", function unsubscribe(){
                    localStorage.removeItem("subbed3");
                    button3.innerHTML = '<a id="subscribeButton3" class="subscribeButton" href="checkout.html">Subscribe</a>';
                });
                element.addEventListener("mouseout", function unsubHoverOut(){
                    subscribedButton3.innerHTML = 'Subscribed';
                });
            };
        };
    };

};

document.addEventListener("mouseover", unsubHover);

subButton1.addEventListener("click", function checkLogin(event){
    event.preventDefault()
    if (loggedIn == "true"){
        window.location.href = "checkout.html";
    }
    else{
        window.location.href = "Login.html";
    }
});