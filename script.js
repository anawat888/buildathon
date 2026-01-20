document.addEventListener("DOMContentLoaded", function() {
    const loginForm = document.getElementById("loginForm");
    const passwordInput = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");

    // 1. Toggle Password Visibility
    togglePassword.addEventListener("click", function() {
        // Toggle the type attribute
        const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
        passwordInput.setAttribute("type", type);
        
        // Toggle the eye icon (Optional: switch between open/closed eye emoji)
        this.textContent = type === "password" ? "👁️" : "🙈";
    });

    // 2. Handle Form Submission
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault(); // Stop page from reloading

        const email = document.getElementById("email").value;
        const password = passwordInput.value;

        if(email && password) {
            console.log("Login Attempted:");
            console.log("Email:", email);
            console.log("Password:", password);
            alert("Login button clicked! Check console for data.");
        } else {
            alert("Please fill in all fields.");
        }
    });
});