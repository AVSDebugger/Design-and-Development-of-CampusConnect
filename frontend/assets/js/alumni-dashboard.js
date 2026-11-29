
document.addEventListener("DOMContentLoaded", async function () {

    // Get logged-in alumni
    let alumni = {};

    try {
        alumni = JSON.parse(
            localStorage.getItem("campusconnectLoggedInAlumni")
        ) || {};
    } catch (error) {
        console.error("Unable to load alumni:", error);
    }

    if (!alumni.alumni_id) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    // Generate initials
    function getInitials(name) {
        if (!name) return "A";

        return name.trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(word => word[0].toUpperCase())
            .join("");
    }

    try {

        // Fetch profile from Flask backend
        const response = await fetch(
            `http://127.0.0.1:5000/api/alumni/profile/${alumni.alumni_id}`
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to load profile.");
        }

        const profile = result.profile;

        // Update localStorage with latest profile
        alumni = {
            ...alumni,
            name: profile.name,
            email: profile.email,
            course: profile.course,
            passingYear: profile.passingYear
        };

        localStorage.setItem(
            "campusconnectLoggedInAlumni",
            JSON.stringify(alumni)
        );

        // Header details
        document.getElementById("headerUserName").textContent =
            profile.name;

        document.getElementById("headerAvatar").textContent =
            getInitials(profile.name);

        // Welcome section
        document.getElementById("welcomeName").textContent =
            profile.name;

        // Professional snapshot
        document.getElementById("summaryName").textContent =
            profile.name;

        document.getElementById("summaryEmail").textContent =
            profile.email || "Not provided";

        document.getElementById("summaryCourse").textContent =
            profile.course || "Not provided";

        document.getElementById("summaryYear").textContent =
            profile.passingYear || "Not provided";

        // Latest work designation
        const experiences = profile.workExperiences || [];

        const latestExperience =
            experiences.length > 0
                ? experiences[experiences.length - 1]
                : null;

        document.getElementById("summaryRole").textContent =
            latestExperience?.designation || "Alumni Member";

        // Profile avatar
        document.getElementById("profileAvatar").textContent =
            getInitials(profile.name);

        console.log("Dashboard profile loaded successfully.");

    } catch (error) {

        console.error("Dashboard Error:", error);
        alert("Unable to load dashboard profile: " + error.message);

    }

});
