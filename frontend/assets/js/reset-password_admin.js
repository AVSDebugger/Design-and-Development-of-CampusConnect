
document.addEventListener("DOMContentLoaded", function () {

    const resetForm = document.getElementById("resetPasswordForm");
    const newPasswordInput = document.getElementById("newPassword");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const errorMessage = document.getElementById("resetError");
    const successMessage = document.getElementById("resetSuccess");

    const email = sessionStorage.getItem("adminResetEmail");
    const otpVerified = sessionStorage.getItem("adminOtpVerified");

    // Check whether OTP was verified
    if (!email || otpVerified !== "true") {
        window.location.replace("login.html");
        return;
    }

    resetForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const newPassword = newPasswordInput.value;
        const confirmPassword = confirmPasswordInput.value;

        errorMessage.textContent = "";
        successMessage.textContent = "";

        if (newPassword.length < 8) {
            errorMessage.textContent =
                "Password must contain at least 8 characters.";
            return;
        }

        if (newPassword !== confirmPassword) {
            errorMessage.textContent = "Passwords do not match.";
            return;
        }

        try {

            const response = await fetch(
                "http://127.0.0.1:5000/api/admin/reset-password",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: email,
                        new_password: newPassword,
                        confirm_password: confirmPassword
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                errorMessage.textContent =
                    data.message || "Password reset failed.";
                return;
            }

            successMessage.textContent =
                "Password reset successfully! Redirecting to login...";

            sessionStorage.removeItem("adminResetEmail");
            sessionStorage.removeItem("adminOtpVerified");

            resetForm.reset();

            setTimeout(function () {
                window.location.href = "login.html";
            }, 2000);

        } catch (error) {

            console.error("Reset Password Error:", error);

            errorMessage.textContent =
                "Unable to connect to server. Please try again.";
        }

    });

});
