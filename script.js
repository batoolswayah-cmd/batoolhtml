
// ================= HEADER COLOR ON SCROLL =================

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.backgroundColor = "#fff0f5";
    } else {
        header.style.backgroundColor = "#080808";
    }

});

// ================= ACCOUNT + LOCAL STORAGE =================

const userIcon = document.querySelector(".user-icon");
const accountPage = document.querySelector(".account-page");

const loginBtn = document.querySelector("#login-btn");
const logoutBtn = document.querySelector("#logout-btn");

const nameInput = document.querySelector("#account-name");
const emailInput = document.querySelector("#account-email");
const passwordInput = document.querySelector("#account-password");

const accountMessage = document.querySelector("#account-message");
const accountToggle = document.querySelector("#account-toggle");


// OPEN ACCOUNT

if (userIcon && accountToggle && accountPage) {
    accountToggle.addEventListener("change", function () {
        accountPage.style.display = accountToggle.checked ? "block" : "none";
    });

    accountPage.addEventListener("click", function (event) {
        if (event.target === accountPage) {
            accountToggle.checked = false;
            accountPage.style.display = "none";
        }
    });
}


// CHECK SAVED ACCOUNT

function checkAccount() {

    let user = null;

    try {

        const savedUser = localStorage.getItem("leenUser");

        if (savedUser) {
            const parsedUser = JSON.parse(savedUser);

            if (parsedUser && typeof parsedUser === "object") {
                user = parsedUser;
            }
        }

    } catch (error) {

        user = null;

        try {
            localStorage.removeItem("leenUser");
        } catch (removeError) {
        }

    }


    if (user) {

        nameInput.value = user.name || "";
        emailInput.value = user.email || "";

        nameInput.disabled = true;
        emailInput.disabled = true;

        passwordInput.style.display = "none";

        loginBtn.textContent = "Logged In";
        loginBtn.disabled = true;
        logoutBtn.style.display = "block";

    } else {

        nameInput.value = "";
        emailInput.value = "";
        passwordInput.value = "";

        nameInput.disabled = false;
        emailInput.disabled = false;

        passwordInput.style.display = "block";

        loginBtn.textContent = "Login";
        loginBtn.disabled = false;
        logoutBtn.style.display = "none";
    }
}


// LOGIN

if (loginBtn) {

    loginBtn.addEventListener("click", function () {

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value;

        if (!name || !email || !password) {
            accountMessage.textContent = "Please fill in all fields.";
            return;
        }

        const user = {
            name: name,
            email: email
        };

        try {
            localStorage.setItem("leenUser", JSON.stringify(user));
            accountMessage.textContent = "Welcome to Leen Lenses!";
        } catch (error) {
            accountMessage.textContent = "Login is available for this session only.";
        }

        checkAccount();

    });
}


// LOGOUT

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        try {
            localStorage.removeItem("leenUser");
        } catch (error) {
        }

        accountMessage.textContent = "Logged out successfully.";

        checkAccount();

        if (accountToggle) {
            accountToggle.checked = false;
        }

        accountPage.style.display = "none";

    });
}


// LOAD SAVED ACCOUNT

checkAccount();



// ================= IMAGE REVEAL =================

const revealElements = document.querySelectorAll(".reveal");


function revealOnScroll() {

    revealElements.forEach(function (element) {

        const elementPosition = element.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;


        if (elementPosition < screenHeight - 100) {

            element.classList.add("show");

        }

    });

}


window.addEventListener("scroll", revealOnScroll);

window.addEventListener("load", revealOnScroll);



// ================= PRODUCTS SLIDER =================

const track = document.querySelector(".products-track");
const rightBtn = document.querySelector(".right");
const leftBtn = document.querySelector(".left");


if (track && rightBtn && leftBtn) {


    rightBtn.addEventListener("click", function () {

        track.scrollLeft += 300;

    });


    leftBtn.addEventListener("click", function () {

        track.scrollLeft -= 300;

    });


}

const reviewCards = document.querySelector(".review-cards");
const reviewDots = document.querySelectorAll(".dots .dot");
const reviewLeftBtn = document.querySelector(".arrow-left");
const reviewRightBtn = document.querySelector(".arrow-right");
const reelsContainer = document.querySelector(".reels-container");
const reelArrow = document.querySelector(".reel-arrow");

function getReviewCards() {
    return reviewCards ? Array.from(reviewCards.querySelectorAll(".review-card")) : [];
}

function updateReviewDots() {
    if (!reviewCards || reviewDots.length === 0) {
        return;
    }

    const cards = getReviewCards();
    let activeIndex = 0;

    if (cards.length > 0) {
        let smallestDistance = Infinity;

        cards.forEach(function (card, index) {
            const distance = Math.abs(card.offsetLeft - reviewCards.scrollLeft);

            if (distance < smallestDistance) {
                smallestDistance = distance;
                activeIndex = index;
            }
        });
    }

    const dotIndex = Math.min(activeIndex, reviewDots.length - 1);

    reviewDots.forEach(function (dot, index) {
        dot.classList.toggle("active", index === dotIndex);
    });
}

if (reviewCards) {
    reviewCards.addEventListener("scroll", updateReviewDots, { passive: true });
    updateReviewDots();
}

if (reviewRightBtn && reviewCards) {
    reviewRightBtn.addEventListener("click", function () {
        const firstCard = getReviewCards()[0];

        if (!firstCard) {
            return;
        }

        const gap = parseFloat(getComputedStyle(reviewCards).columnGap) || 0;

        reviewCards.scrollBy({
            left: firstCard.getBoundingClientRect().width + gap,
            behavior: "smooth"
        });
    });
}

if (reviewLeftBtn && reviewCards) {
    reviewLeftBtn.addEventListener("click", function () {
        const firstCard = getReviewCards()[0];

        if (!firstCard) {
            return;
        }

        const gap = parseFloat(getComputedStyle(reviewCards).columnGap) || 0;

        reviewCards.scrollBy({
            left: -(firstCard.getBoundingClientRect().width + gap),
            behavior: "smooth"
        });
    });
}

reviewDots.forEach(function (dot, index) {
    dot.addEventListener("click", function () {
        if (!reviewCards) {
            return;
        }

        const card = getReviewCards()[index];

        if (!card) {
            return;
        }

        reviewCards.scrollTo({
            left: card.offsetLeft,
            behavior: "smooth"
        });
    });
});

if (reelArrow && reelsContainer) {
    reelArrow.addEventListener("click", function () {
        const reel = reelsContainer.querySelector(".reel");

        if (!reel) {
            return;
        }

        const gap = parseFloat(getComputedStyle(reelsContainer).columnGap) || 0;

        reelsContainer.scrollBy({
            left: -(reel.getBoundingClientRect().width + gap),
            behavior: "smooth"
        });
    });
}

