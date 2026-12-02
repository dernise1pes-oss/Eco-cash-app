

const loginBtn = document.getElementById("loginBtn");
const loginForm = document.getElementById("loginForm");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");

loginBtn.addEventListener("click", function () {
    loginForm.classList.toggle("hidden");
});

submitBtn.addEventListener("click", function () {
    message.textContent =
        "Demo only. No login details have been sent or saved.";
});
