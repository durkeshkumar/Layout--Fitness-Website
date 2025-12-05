// -------------Nav Image script---------------------

const myAccountBtn = document.getElementById("myAccountBtn");
const myAccountBox = document.getElementById("myAccountBox");

myAccountBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    if (myAccountBox.style.display === "block") {
        myAccountBox.style.display = "none";   // close
    } else {
        myAccountBox.style.display = "block";  // open
    }
});

document.addEventListener("click", function (event) {
    if (!myAccountBox.contains(event.target) && event.target !== myAccountBtn) {
        myAccountBox.style.display = "none";
    }
});

/* ---------notification--------------- */

const bellBtn = document.getElementById("bellBtn");
const closeNoti = document.getElementById("closeNoti");
const notificationBox = document.querySelector(".notification");

// Toggle open/close when bell is clicked
bellBtn.addEventListener("click", (event) => {
    event.stopPropagation(); // Prevent click from closing immediately
    notificationBox.style.display =
        notificationBox.style.display === "block" ? "none" : "block";
});

// Close button
closeNoti.addEventListener("click", (event) => {
    event.stopPropagation();
    notificationBox.style.display = "none";
});

// Close when clicking outside
document.addEventListener("click", (event) => {
    // If notification is open AND click is outside both bell & notification
    if (
        notificationBox.style.display === "block" &&
        !notificationBox.contains(event.target) &&
        event.target !== bellBtn
    ) {
        notificationBox.style.display = "none";
    }
});


// ---------Card Heart---------------

document.addEventListener("DOMContentLoaded", function () {
    const hearts = document.querySelectorAll(".heart");

    hearts.forEach(function (heart) {
        heart.addEventListener("click", function () {
            heart.classList.toggle("active");
        });
    });
});
