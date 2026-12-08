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
var chosenSub = ""

window.onload = function isSubbed(){
    if(subbed1 == "true"){
        button1.innerHTML = '<button id = subscribedButton1 class = subscribedButton>Subscribed</button>';
    }
    if(subbed2 == "true"){
        button2.innerHTML = '<button id = subscribedButton2 class = subscribedButton>Subscribed</button>';
    }
    if(subbed3 == "true"){
        button3.innerHTML = '<button id = subscribedButton3 class = subscribedButton>Subscribed</button>';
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

// button1.addEventListener("mouseover", function unsubHover(){
//     if(e.target.closest("subbedButton1")){
//         if(subbed1== "true"){
//             subbedButton1.innerHTML = 'Unsubscribe';
//             this.addEventListener("click", function unsubscribe(){
//                 localStorage.removeItem("subbed1");
//                 button1.innerHTML = '<a id="subscribeButton1" class="subscribeButton" href="checkout.html">Subscribe</a>';
//             });
//             this.addEventListener("mouseout", function unsubHoverOut(){
//                 subbedButton1.innerHTML = 'Subscribed';
//             });
//         };
//     };
// });
// subbedButton2.addEventListener("mouseover", function unsubHover(){
//     if (subbed2 == "true"){
//         this.innerHTML = 'Unsubscribe';
//         this.addEventListener("click", function unsubscribe(){
//             localStorage.removeItem("subbed2");
//             button2.innerHTML = '<a id="subscribeButton2" class="subscribeButton" href="checkout.html">Subscribe</a>';
//         });
//         this.addEventListener("mouseout", function unsubHoverOut(){
//             this.innerHTML = 'Subscribed';
//         });
//     };
// });

// subbedButton3.addEventListener("mouseover", function unsubHover(){
//     if (subbed3 == "true"){
//         this.innerHTML = 'Unsubscribe';
//         this.addEventListener("click", function unsubscribe(){
//             localStorage.removeItem("subbed3");
//             button3.innerHTML = '<a id="subscribeButton3" class="subscribeButton" href="checkout.html">Subscribe</a>';
//         });
//         this.addEventListener("mouseout", function unsubHoverOut(){
//             this.innerHTML = 'Subscribed';
//         });
//     };
// });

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
        }
        if (element.id == "subscribedButton2"){
            if(subbed1== "true"){
                subscribedButton1.innerHTML = 'Unsubscribe';
                element.addEventListener("click", function unsubscribe(){
                    localStorage.removeItem("subbed2");
                    button2.innerHTML = '<a id="subscribeButton2" class="subscribeButton" href="checkout.html">Subscribe</a>';
                });
                element.addEventListener("mouseout", function unsubHoverOut(){
                    subscribedButton2.innerHTML = 'Subscribed';
                });
            };
        }
        if (element.id == "subscribedButton3"){
            if(subbed1== "true"){
                subscribedButton1.innerHTML = 'Unsubscribe';
                element.addEventListener("click", function unsubscribe(){
                    localStorage.removeItem("subbed3");
                    button3.innerHTML = '<a id="subscribeButton3" class="subscribeButton" href="checkout.html">Subscribe</a>';
                });
                element.addEventListener("mouseout", function unsubHoverOut(){
                    subscribedButton3.innerHTML = 'Subscribed';
                });
            };
        }
    };

};


document.addEventListener("mouseover", unsubHover);