
const emailForm = document.getElementById("emailForm");
const otpForm = document.getElementById("otpForm");
const passwordForm = document.getElementById("passwordForm");

const message = document.getElementById("resetMessage");



function showStep(stepId) {
    document.querySelectorAll(".reset-step").forEach(step => {
        step.classList.remove("active");
    });

    document.getElementById(stepId).classList.add("active");
}

function showMessage(text, success = false) {
    message.textContent = text;
    message.style.color = success ? "green" : "red";
}

// STEP 1: SEND OTP
emailForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("resetEmail").value.trim();

    try {
        const response = await fetch("http://127.0.0.1:5000/api/alumni/forgot-password", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to process request.");
        }

        showMessage(
            data.message || "If the account exists, a verification code has been sent.",
            true
        );

        showStep("otpStep");

    } catch (error) {
        showMessage(error.message);
    }
});

// STEP 2: VERIFY OTP
otpForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("resetEmail").value.trim();
    const otp = document.getElementById("otp").value.trim();

    try {
        const response = await fetch("http://127.0.0.1:5000/api/alumni/verify-otp", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, otp })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Invalid or expired OTP.");
        }

        

        showMessage("Email verified successfully!", true);
        showStep("passwordStep");

    } catch (error) {
        showMessage(error.message);
    }
});

// STEP 3: UPDATE PASSWORD
passwordForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const newPassword =
        document.getElementById("newPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    if (newPassword !== confirmPassword) {
        showMessage("Passwords do not match.");
        return;
    }

    if (newPassword.length < 8) {
        showMessage("Password must contain at least 8 characters.");
        return;
    }

    try {
        const response = await fetch("http://127.0.0.1:5000/api/alumni/reset-password", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
    email: document.getElementById("resetEmail").value.trim(),
    new_password: newPassword,
    confirm_password: confirmPassword
})
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to update password.");
        }

        showMessage("Password updated successfully! Redirecting...", true);

        passwordForm.reset();

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1800);

    } catch (error) {
        showMessage(error.message);
    }
});
