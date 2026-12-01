
const REGISTER_API_URL = "http://127.0.0.1:8000/api/accounts/register/";

const registerForm = document.getElementById("registerForm");
const registerMessage = document.getElementById("registerMessage");

registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const registerButton = registerForm.querySelector(
        "button[type='submit']"
    );

    // Check password confirmation
    if (password !== confirmPassword) {
        registerMessage.textContent = "Passwords do not match.";
        registerMessage.style.color = "red";
        return;
    }

    registerMessage.textContent = "Creating your account...";
    registerMessage.style.color = "blue";

    registerButton.disabled = true;

    try {
        const response = await fetch(REGISTER_API_URL, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username: username,
                email: email,
                password: password,
                confirm_password: confirmPassword
            })
        });

        const data = await response.json();

        if (!response.ok) {
            const errorMessages = [];

            for (const field in data) {
                if (Array.isArray(data[field])) {
                    errorMessages.push(...data[field]);
                } else if (typeof data[field] === "string") {
                    errorMessages.push(data[field]);
                }
            }

            throw new Error(
                errorMessages.join(" ") || "Registration failed."
            );
        }

        registerMessage.textContent =
            "Registration successful! Redirecting to Login...";

        registerMessage.style.color = "green";

        registerForm.reset();

        setTimeout(function () {
            window.location.href = "login.html";
        }, 2000);

    } catch (error) {
        registerMessage.textContent = error.message;
        registerMessage.style.color = "red";

    } finally {
        registerButton.disabled = false;
    }
});
