const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username && password) {
        localStorage.setItem("currentUser", username);
        window.location.href = "index.html";
    } else {
        alert("Please enter name and password");
    }
});
