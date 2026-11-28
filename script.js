
// Welcome Message
console.log("Welcome to Vyanktesh Patil Portfolio!");

// Navigation Menu Click
document.querySelectorAll("nav ul li a").forEach(link => {
    link.addEventListener("click", function() {
        console.log("You clicked: " + this.textContent);
    });
});

// Button Click
const exploreBtn = document.querySelector(".btn");

exploreBtn.addEventListener("click", function() {
    console.log("Welcome to my Portfolio!");
});
