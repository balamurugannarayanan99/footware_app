var productcontainer = document.querySelector(".product-list2");
var search = document.querySelector(".search-input");
var productlist = productcontainer.querySelectorAll(".product");

search.addEventListener("keyup", function (event) {
    var enteredvalue = event.target.value.toUpperCase();

    for (var count = 0; count < productlist.length; count++) {
        var productname = productlist[count].querySelector("h3").textContent;

        if (productname.toUpperCase().indexOf(enteredvalue) < 0) {
            productlist[count].style.display = "none";
        } else {
            productlist[count].style.display = "block";
        }
    }
});

function myclick(icon) {

    icon.style.color = "rgb(255, 225, 0)";
}


function submit() {
    let info1 = document.getElementById("box1").value.trim();
    let info2 = document.getElementById("box2").value.trim();

    if (info1 !== "" || info2 !== "") {
        alert("✅ Thank you for your feedback!");
        location.reload();
    } else {
        alert("⚠️ Please enter something before submitting.");
    }
}


let toggleContainer = document.querySelector(".toggleContainer");

function showNav() {
    toggleContainer.style.left = "0px";
}

function closeNav() {
    toggleContainer.style.left = "-400px";
}




