
document.addEventListener("DOMContentLoaded", function () {

    const forgotForm = document.getElementById("forgotPasswordForm");
    const emailInput = document.getElementById("email");
    const errorMessage = document.getElementById("forgotError");
    const successMessage = document.getElementById("forgotSuccess");

    forgotForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const email = emailInput.value.trim().toLowerCase();

        errorMessage.textContent = "";
        successMessage.textContent = "";

        if (!email) {
            errorMessage.textContent = "Please enter your email address.";
            return;
        }

        try {

            const response = await fetch(
                "http://127.0.0.1:5000/api/admin/forgot-password",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ email: email })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                errorMessage.textContent =
                    data.message || "Unable to send OTP.";
                return;
            }

            sessionStorage.setItem("adminResetEmail", email);

            successMessage.textContent =
                "OTP sent successfully! Please check your email.";

            setTimeout(function () {
                window.location.href = "verify-otp_admin.html";
            }, 1500);

        } catch (error) {

            console.error("Forgot Password Error:", error);

            errorMessage.textContent =
                "Unable to connect to server. Please try again.";
        }

    });

});
