/* =========================================
   CAMPUSCONNECT - ALUMNI EVENTS
   Backend API Integration
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    const eventsGrid = document.getElementById("eventsGrid");
    const eventMessage = document.getElementById("eventMessage");
    const myEventCount = document.getElementById("myEventCount");
    const totalEvents = document.getElementById("totalEvents");
    const upcomingEvents = document.getElementById("upcomingEvents");

    let registeredEventIds = [];

    function showMessage(message, type = "error") {
        if (!eventMessage) return;

        eventMessage.textContent = message;
        eventMessage.className =
            type === "success" ? "message-success" : "message-error";
    }

    function getLoggedInAlumni() {
        try {
            return JSON.parse(
                localStorage.getItem("campusconnectLoggedInAlumni")
            ) || {};
        } catch (error) {
            console.error("Unable to read alumni details:", error);
            return {};
        }
    }

    function formatDate(dateString) {
        if (!dateString) return "Date not available";

        const date = new Date(dateString + "T00:00:00");

        if (Number.isNaN(date.getTime())) return dateString;

        return {
            day: date.toLocaleDateString("en-IN", { day: "2-digit" }),
            monthYear: date.toLocaleDateString("en-IN", {
                month: "short",
                year: "numeric"
            }).toUpperCase()
        };
    }

    function formatTime(timeString) {
        if (!timeString) return "";

        const parts = timeString.split(":");
        const date = new Date();
        date.setHours(Number(parts[0]), Number(parts[1]), 0, 0);

        return date.toLocaleTimeString("en-IN", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        });
    }

    function renderEvents(events) {
        if (!eventsGrid) return;

        if (!events || events.length === 0) {
            eventsGrid.innerHTML = "<p>No upcoming events available.</p>";
            return;
        }

        eventsGrid.innerHTML = "";

        events.forEach(function (event) {
            const dateInfo = formatDate(event.event_date);
            const dateDay = typeof dateInfo === "string" ? "--" : dateInfo.day;
            const dateMonth = typeof dateInfo === "string"
                ? dateInfo
                : dateInfo.monthYear;

            const card = document.createElement("article");
            card.className = "event-card";

            card.innerHTML = `
                <div class="event-card-date">
                    <strong>${dateDay}</strong>
                    <span>${dateMonth}</span>
                </div>

                <div class="event-card-content">
                    <span class="event-category">COLLEGE EVENT</span>
                    <h3>${event.title || "Untitled Event"}</h3>
                    <p>${event.description || "No description available."}</p>

                    <div class="event-details">
                        <span>📍 ${event.venue || "Venue not specified"}</span>
                        <span>🕙 ${formatTime(event.event_time) || "Time not specified"}</span>
                    </div>

                    <button
    class="btn-primary event-register"
    data-event-id="${event.event_id}"
    type="button"
    ${registeredEventIds.includes(Number(event.event_id)) ? "disabled" : ""}>
    ${registeredEventIds.includes(Number(event.event_id)) ? "Registered" : "Register Interest"}
</button>
                </div>
            `;

            eventsGrid.appendChild(card);
        });
    }

    async function loadEvents() {
    if (eventsGrid) {
        eventsGrid.innerHTML = "<p>Loading events...</p>";
    }

    try {
        const alumni = getLoggedInAlumni();

        if (!alumni.alumni_id) {
            throw new Error("Please login again.");
        }

        const [eventsResponse, registrationsResponse] = await Promise.all([
            fetch("http://127.0.0.1:5000/api/events"),
            fetch(`http://127.0.0.1:5000/api/alumni/${alumni.alumni_id}/event-registrations`)
        ]);

        const eventsResult = await eventsResponse.json();
        const registrationsResult = await registrationsResponse.json();

        if (!eventsResponse.ok || eventsResult.status !== "success") {
            throw new Error("Unable to load events.");
        }

        if (!registrationsResponse.ok || registrationsResult.status !== "success") {
            throw new Error("Unable to load your registrations.");
        }

        registeredEventIds = (registrationsResult.event_ids || []).map(Number);

        const events = eventsResult.events || [];
        renderEvents(events);

        if (totalEvents) {
            totalEvents.textContent = events.length;
        }

        if (upcomingEvents) {
            upcomingEvents.textContent = events.length;
        }

        if (myEventCount) {
            myEventCount.textContent = String(registrationsResult.count || 0).padStart(2, "0");
        }

    } catch (error) {
        console.error("Load Events Error:", error);

        if (eventsGrid) {
            eventsGrid.innerHTML =
                "<p>Unable to load events. Please check the backend server.</p>";
        }
    }
}

    async function registerForEvent(eventId, button) {
        const alumni = getLoggedInAlumni();

        if (!alumni.alumni_id) {
            showMessage("Please login again to register for an event.");
            return;
        }

        button.disabled = true;
        button.textContent = "Registering...";

        try {
            const response = await fetch(
                `http://127.0.0.1:5000/api/events/${eventId}/register`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        alumni_id: alumni.alumni_id
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Registration failed.");
            }

            button.textContent = "Registered";
            showMessage(result.message || "Successfully registered for the event!", "success");

            registeredEventIds.push(Number(eventId));

if (myEventCount) {
    myEventCount.textContent = String(registeredEventIds.length).padStart(2, "0");
}
        } catch (error) {
            console.error("Event Registration Error:", error);
            showMessage(error.message || "Unable to register. Please try again.");
            button.disabled = false;
            button.textContent = "Register Interest";
        }
    }

    if (eventsGrid) {
        eventsGrid.addEventListener("click", function (event) {
            const button = event.target.closest(".event-register");

            if (!button) return;

            registerForEvent(button.dataset.eventId, button);
        });
    }

    loadEvents();
});