
document.addEventListener("DOMContentLoaded", function () {

    const verifyForm = document.getElementById("verifyOtpForm");
    const otpInput = document.getElementById("otp");
    const errorMessage = document.getElementById("otpError");
    const successMessage = document.getElementById("otpSuccess");

    const email = sessionStorage.getItem("adminResetEmail");

    // Check whether email exists
    if (!email) {
        window.location.replace("forgot-password.html");
        return;
    }

    verifyForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const otp = otpInput.value.trim();

        errorMessage.textContent = "";
        successMessage.textContent = "";

        if (!/^\d{6}$/.test(otp)) {
            errorMessage.textContent = "Please enter a valid 6-digit OTP.";
            return;
        }

        try {

            const response = await fetch(
                "http://127.0.0.1:5000/api/admin/verify-otp",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: email,
                        otp: otp
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                errorMessage.textContent =
                    data.message || "OTP verification failed.";
                return;
            }

            sessionStorage.setItem("adminOtpVerified", "true");

            successMessage.textContent = "OTP verified successfully!";

            setTimeout(function () {
                window.location.href = "reset-password_admin.html";
            }, 1000);

        } catch (error) {

            console.error("OTP Verification Error:", error);

            errorMessage.textContent =
                "Unable to connect to server. Please try again.";
        }

    });

});
