
/* =========================================
   CAMPUSCONNECT - ADMIN PAGES JAVASCRIPT
   Demo frontend data only
========================================= */


// 1. AUTHENTICATION CHECK

const adminSession =
    localStorage.getItem("campusAdmin") ||
    sessionStorage.getItem("campusAdmin");

if (!adminSession) {
    window.location.replace("login.html");
}


// 2. DISPLAY CURRENT DATE

const dateElement = document.getElementById("currentDate");

if (dateElement) {
    dateElement.textContent = new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}


// 3. LOGOUT

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        if (confirm("Are you sure you want to logout?")) {
            localStorage.removeItem("campusAdmin");
            sessionStorage.removeItem("campusAdmin");

            window.location.replace("login.html");
        }
    });
}


// 4. MOBILE SIDEBAR

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", function () {
        sidebar.classList.toggle("show");
    });
}


// 5. COURSE SELECTION

document.querySelectorAll(".select-course").forEach(button => {
    button.addEventListener("click", function () {
        const selectedCourse = this.dataset.course;

        sessionStorage.setItem("selectedCourse", selectedCourse);

        window.location.href = "batch-selection.html";
    });
});


// 6. DISPLAY SELECTED COURSE

const selectedCourseElement = document.getElementById("selectedCourse");

if (selectedCourseElement) {
    const course = sessionStorage.getItem("selectedCourse");

    selectedCourseElement.textContent = course
        ? `Selected Course: ${course}. Choose a passing year to view alumni.`
        : "No course selected. You can choose a course first.";
}


// 7. BATCH SELECTION

document.querySelectorAll(".batch-card").forEach(button => {
    button.addEventListener("click", function () {
        const selectedYear = this.dataset.year;
        const selectedCourse = sessionStorage.getItem("selectedCourse");

        if (!selectedCourse) {
            alert("Please select a course first.");
            window.location.href = "course-selection.html";
            return;
        }

        sessionStorage.setItem("selectedBatch", selectedYear);

        window.location.href =
            `alumni-list.html?course=${encodeURIComponent(selectedCourse)}&batch=${encodeURIComponent(selectedYear)}`;
    });
});


// 8. ALUMNI SEARCH AND FILTERS

const searchInput = document.getElementById("alumniSearch");
const courseFilter = document.getElementById("courseFilter");
const batchFilter = document.getElementById("batchFilter");
const statusFilter = document.getElementById("statusFilter");

const alumniRows = document.querySelectorAll("#alumniTableBody tr");

function filterAlumni() {
    const search = searchInput?.value.toLowerCase() || "";
    const course = courseFilter?.value || "";
    const batch = batchFilter?.value || "";
    const status = statusFilter?.value || "";

    let visibleCount = 0;

    alumniRows.forEach(row => {
        const name = (row.dataset.name || "").toLowerCase();
        const email = (row.dataset.email || "").toLowerCase();

        const matchesSearch =
            name.includes(search) || email.includes(search);

        const matchesCourse =
            !course || row.dataset.course === course;

        const matchesBatch =
            !batch || row.dataset.batch === batch;

        const matchesStatus =
            !status || row.dataset.status === status;

        const visible =
            matchesSearch &&
            matchesCourse &&
            matchesBatch &&
            matchesStatus;

        row.style.display = visible ? "" : "none";

        if (visible) {
            visibleCount++;
        }
    });

    const countElement = document.getElementById("recordCount");
    const noResults = document.getElementById("noResults");

    if (countElement) {
        countElement.textContent = `${visibleCount} Alumni Records`;
    }

    if (noResults) {
        noResults.hidden = visibleCount !== 0;
    }
}

[searchInput, courseFilter, batchFilter, statusFilter].forEach(element => {
    if (element) {
        element.addEventListener("input", filterAlumni);
        element.addEventListener("change", filterAlumni);
    }
});


// 9. APPLY COURSE AND BATCH FILTERS FROM URL

const query = new URLSearchParams(window.location.search);

if (courseFilter && query.get("course")) {
    courseFilter.value = query.get("course");
}

if (batchFilter && query.get("batch")) {
    batchFilter.value = query.get("batch");
}

if (searchInput || courseFilter || batchFilter || statusFilter) {
    filterAlumni();
}


// 10. ALUMNI PROFILE DATA

const alumniProfiles = {

   
1: {
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "+91 9876543210",
    location: "Nashik, Maharashtra",
    course: "BCA",
    batch: "2022",
    college: "CampusConnect College",
    status: "Pending",

    workExperiences: [
        {
            company: "ABC Technologies",
            designation: "Software Developer",
            employmentType: "Full-time",
            startDate: "2022-06",
            endDate: "",
            current: true,
            description: "Working on software development."
        },
        {
            company: "XYZ Solutions",
            designation: "Junior Developer",
            employmentType: "Internship",
            startDate: "2021-01",
            endDate: "2021-06",
            current: false,
            description: "Worked on web development projects."
        }
    ]
},


    2: {
        name: "Ananya Patil",
        email: "ananya@gmail.com",
        phone: "+91 9876543211",
        location: "Pune, Maharashtra",
        course: "B.Sc Computer Science",
        batch: "2023",
        college: "CampusConnect College",
        status: "Verified",
        designation: "Web Developer",
        company: "XYZ Solutions",
        experience: "1 Year"
    },

    3: {
        name: "Sneha Kulkarni",
        email: "sneha@gmail.com",
        phone: "+91 9876543212",
        location: "Mumbai, Maharashtra",
        course: "BCA",
        batch: "2021",
        college: "CampusConnect College",
        status: "Pending",
        designation: "UI Designer",
        company: "Design Studio",
        experience: "3 Years"
    },

    4: {
        name: "Aditya More",
        email: "aditya@gmail.com",
        phone: "+91 9876543213",
        location: "Nashik, Maharashtra",
        course: "B.Sc Information Technology",
        batch: "2020",
        college: "CampusConnect College",
        status: "Verified",
        designation: "IT Analyst",
        company: "Tech Solutions",
        experience: "4 Years"
    },

    5: {
        name: "Priya Gupta",
        email: "priya@gmail.com",
        phone: "+91 9876543214",
        location: "Pune, Maharashtra",
        course: "BCA",
        batch: "2024",
        college: "CampusConnect College",
        status: "Rejected",
        designation: "Fresher",
        company: "Not Available",
        experience: "Fresher"
    },

    6: {
        name: "Neha Joshi",
        email: "neha@gmail.com",
        phone: "+91 9876543215",
        location: "Nashik, Maharashtra",
        course: "MCA",
        batch: "2024",
        college: "CampusConnect College",
        status: "Verified",
        designation: "Software Engineer",
        company: "ABC Technologies",
        experience: "1 Year"
    }

};


// 11. VIEW ALUMNI PROFILE

document.querySelectorAll(".view-profile").forEach(button => {
    button.addEventListener("click", function () {
        const id = this.dataset.id;

        if (alumniProfiles[id]) {
            sessionStorage.setItem(
                "selectedAlumni",
                JSON.stringify(alumniProfiles[id])
            );

            window.location.href = `view-profile.html?id=${id}`;
        }
    });
});


// 12. DISPLAY SELECTED ALUMNI PROFILE

const selectedAlumni = sessionStorage.getItem("selectedAlumni");

if (document.getElementById("profileName")) {
    if (selectedAlumni) {
        const alumni = JSON.parse(selectedAlumni);

        const setText = (id, value) => {
            const element = document.getElementById(id);

            if (element) {
                element.textContent = value ?? "";
            }
        };

        setText("profileName", alumni.name);
        setText("profileCourse", alumni.course);
        setText(
            "profileInitials",
            alumni.name.split(" ").map(n => n[0]).join("")
        );
        setText("profileStatus", alumni.status);

        setText("detailName", alumni.name);
        setText("detailEmail", alumni.email);
        setText("detailPhone", alumni.phone);
        setText("detailLocation", alumni.location);
        setText("detailCourse", alumni.course);
        setText("detailBatch", alumni.batch);
        setText("detailCollege", alumni.college);

        const profileId = new URLSearchParams(location.search).get("id");
        setText("detailId", "CC-" + (profileId || ""));

       
const experienceContainer =
    document.getElementById("alumniExperiences");

if (experienceContainer) {

    const experiences = alumni.workExperiences || [];

    experienceContainer.innerHTML = "";

    if (experiences.length > 0) {

        experiences.forEach(function (exp, index) {

            const card = document.createElement("div");
            card.className = "experience-card";

            const heading = document.createElement("h4");
            heading.textContent = "Experience " + (index + 1);

            const details = [
                ["Company", exp.company],
                ["Designation", exp.designation],
                ["Employment Type", exp.employmentType],
                ["Start Date", exp.startDate],
                ["End Date", exp.current ? "Present" : exp.endDate],
                ["Description", exp.description]
            ];

            card.appendChild(heading);

            details.forEach(function ([label, value]) {

                if (value) {
                    const item = document.createElement("p");
                    item.textContent = label + ": " + value;
                    card.appendChild(item);
                }

            });

            experienceContainer.appendChild(card);

        });

    } else {

        experienceContainer.textContent =
            "No work experience available.";

    }
}


        const statusElement = document.getElementById("profileStatus");

        if (statusElement) {
            statusElement.className =
                "status " + alumni.status.toLowerCase();
        }

    } else {
        alert("No alumni profile selected.");
        window.location.replace("alumni-list.html");
    }
}



// =========================================
// 13. VERIFICATION - MYSQL API INTEGRATION
// =========================================

const verificationTableBody =
    document.getElementById("verificationTableBody");

const verificationStatusFilter =
    document.getElementById("verificationFilter");


// Load alumni records from Flask API
async function loadVerificationRecords() {

    if (!verificationTableBody) return;

    try {

        verificationTableBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;">
                    Loading records...
                </td>
            </tr>
        `;

        const response = await fetch(
            "http://127.0.0.1:5000/api/admin/verification"
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load records");
        }

        displayVerificationRecords(data.alumni || []);

    } catch (error) {

        console.error("Verification API Error:", error);

        verificationTableBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;">
                    Unable to load alumni records.
                </td>
            </tr>
        `;

    }
}


// Display records in table
function displayVerificationRecords(alumniList) {

    if (!verificationTableBody) return;

    verificationTableBody.innerHTML = "";

    if (alumniList.length === 0) {

        verificationTableBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;">
                    No alumni registrations found.
                </td>
            </tr>
        `;

        updateVerificationCounts([]);
        return;
    }

    alumniList.forEach(function (alumni) {

        const row = document.createElement("tr");

        row.dataset.status = alumni.verification_status;
        row.dataset.alumniId = alumni.alumni_id;

        const values = [
            alumni.full_name,
            alumni.email,
            alumni.course_name,
            alumni.passing_year
        ];

        values.forEach(function (value) {

            const cell = document.createElement("td");
            cell.textContent = value ?? "-";
            row.appendChild(cell);

        });

        // Status column
        const statusCell = document.createElement("td");
        const statusBadge = document.createElement("span");

        statusBadge.className =
            "status " + alumni.verification_status.toLowerCase();

        statusBadge.textContent = alumni.verification_status;

        statusCell.appendChild(statusBadge);
        row.appendChild(statusCell);

        // Action column
        const actionCell = document.createElement("td");

        if (alumni.verification_status === "Pending") {

            const approveButton = document.createElement("button");
            approveButton.className = "small-action approve-btn";
            approveButton.textContent = "Approve";

            const rejectButton = document.createElement("button");
            rejectButton.className = "small-action reject-btn";
            rejectButton.textContent = "Reject";

            actionCell.appendChild(approveButton);
            actionCell.appendChild(rejectButton);

        } else {

            const completed = document.createElement("span");
            completed.className = "action-complete";
            completed.textContent = "Completed";

            actionCell.appendChild(completed);

        }

        row.appendChild(actionCell);

        verificationTableBody.appendChild(row);

    });

    updateVerificationCounts(alumniList);
    filterVerificationRecords();

}


// Update summary counts
function updateVerificationCounts(alumniList) {

    const pending = alumniList.filter(
        item => item.verification_status === "Pending"
    ).length;

    const verified = alumniList.filter(
        item => item.verification_status === "Verified"
    ).length;

    const rejected = alumniList.filter(
        item => item.verification_status === "Rejected"
    ).length;

    document.getElementById("pendingCount").textContent = pending;
    document.getElementById("verifiedCount").textContent = verified;
    document.getElementById("rejectedCount").textContent = rejected;

}


// Filter records
function filterVerificationRecords() {

    if (!verificationTableBody) return;

    const selectedStatus = verificationStatusFilter
        ? verificationStatusFilter.value
        : "";

    verificationTableBody.querySelectorAll("tr").forEach(function (row) {

        const matchesStatus =
            !selectedStatus || row.dataset.status === selectedStatus;

        row.style.display = matchesStatus ? "" : "none";

    });

}


// Approve / Reject using Flask API
if (verificationTableBody) {

    verificationTableBody.addEventListener("click", async function (event) {

        const button = event.target.closest(
            ".approve-btn, .reject-btn"
        );

        if (!button) return;

        const row = button.closest("tr");

        const alumniId = row.dataset.alumniId;

        const newStatus = button.classList.contains("approve-btn")
            ? "Verified"
            : "Rejected";

        const confirmed = confirm(
            `Are you sure you want to ${newStatus.toLowerCase()} this alumni?`
        );

        if (!confirmed) return;

        button.disabled = true;

        try {

            const response = await fetch(
                `http://127.0.0.1:5000/api/admin/verification/${alumniId}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        status: newStatus
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to update status"
                );
            }

            alert(result.message);

            // Reload latest data from MySQL
            await loadVerificationRecords();

        } catch (error) {

            console.error("Verification Update Error:", error);

            alert(error.message || "Unable to update verification.");

            button.disabled = false;

        }

    });

}


// Status filter event
if (verificationStatusFilter) {

    verificationStatusFilter.addEventListener(
        "change",
        filterVerificationRecords
    );

}


// Load records when Verification page opens
loadVerificationRecords();


/* =========================================
   ADMIN PROFILE DROPDOWN
   Shared across all Admin pages
========================================= */

(function () {

    const profileButton = document.getElementById("adminProfileButton");
    const profileDropdown = document.getElementById("adminProfileDropdown");
    const profileLogoutBtn = document.getElementById("profileLogoutBtn");

    // Stop if profile section is not present
    if (!profileButton || !profileDropdown) return;

    // OPEN / CLOSE PROFILE DROPDOWN
    profileButton.addEventListener("click", function (event) {

        event.stopPropagation();

        const isOpening = profileDropdown.hidden;

        profileDropdown.hidden = !isOpening;

        profileButton.setAttribute(
            "aria-expanded",
            String(isOpening)
        );

    });

    // CLOSE WHEN CLICKING OUTSIDE
    document.addEventListener("click", function (event) {

        if (
            !profileDropdown.contains(event.target) &&
            !profileButton.contains(event.target)
        ) {

            profileDropdown.hidden = true;

            profileButton.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

    // CLOSE USING ESCAPE KEY
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            profileDropdown.hidden = true;

            profileButton.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

    // PROFILE LOGOUT
    if (profileLogoutBtn) {

        profileLogoutBtn.addEventListener("click", function () {

            const confirmLogout = confirm(
                "Are you sure you want to logout?"
            );

            if (confirmLogout) {

                localStorage.removeItem("campusAdmin");
                sessionStorage.removeItem("campusAdmin");

                window.location.replace("login.html");

            }

        });

    }

})();
