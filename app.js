const form = document.querySelector("#registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const fullName = document.querySelector("#fullName").value.trim();
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;
    const confirmPassword = document.querySelector("#confirmPassword").value;

    const gender = document.querySelector('input[name="gender"]:checked');
    const terms = document.querySelector("#terms");

    let isValid = true;

    document.querySelector("#nameError").textContent = "";
    document.querySelector("#emailError").textContent = "";
    document.querySelector("#passwordError").textContent = "";
    document.querySelector("#confirmPasswordError").textContent = "";
    document.querySelector("#genderError").textContent = "";
    document.querySelector("#termsError").textContent = "";

    // Full Name kontrolü
    if (fullName === "") {
        document.querySelector("#nameError").textContent =
            "Please enter your full name.";

        isValid = false;
    }

    // Email kontrolü
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        document.querySelector("#emailError").textContent =
            "Please enter a valid email address.";

        isValid = false;
    }

    // Password kontrolü
    if (password.length < 8) {
        document.querySelector("#passwordError").textContent =
            "Password must be at least 8 characters.";

        isValid = false;
    }

    // Password tekrar kontrolü
    if (password !== confirmPassword) {
        document.querySelector("#confirmPasswordError").textContent =
            "Passwords do not match.";

        isValid = false;
    }

    // Gender kontrolü
    if (gender === null) {
        document.querySelector("#genderError").textContent =
            "Please select your gender.";

        isValid = false;
    }

    // Terms kontrolü
    if (!terms.checked) {
        document.querySelector("#termsError").textContent =
            "You must accept the terms.";

        isValid = false;
    }

    // Kayıt başarılıysa
    if (isValid) {

        form.style.display = "none";

        const welcomeCard = document.createElement("div");
        welcomeCard.className = "welcome-card";

        const title = document.createElement("h2");
        title.textContent = "Registration Successful!";

        const message = document.createElement("p");
        message.textContent = "Welcome, " + fullName + "!";

        welcomeCard.appendChild(title);
        welcomeCard.appendChild(message);

        document.querySelector("#welcomeMessage").appendChild(welcomeCard);
    }

});