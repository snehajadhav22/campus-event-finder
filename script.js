const eventContainer = document.getElementById("event-container");
const savedContainer = document.getElementById("saved-container");

// Display events in main list
function displayEvents(list) {
    eventContainer.innerHTML = "";

    if (list.length === 0) {
        eventContainer.innerHTML = "<p>No events found.</p>";
        return;
    }

    list.forEach(event => {
        const card = document.createElement("div");
        card.className = "event-card";

        card.innerHTML = `
            <h3>${event.title}</h3>
            <p><strong>Category:</strong> ${event.category}</p>
            <p><strong>Date:</strong> ${event.date}</p>
            <button onclick="saveEvent(${event.id})">Save</button>
        `;

        eventContainer.appendChild(card);
    });
}

// Filter by category
function filterEvents(category) {
    document.getElementById("searchInput").value = "";

    if (category === "All") {
        displayEvents(events);
    } else {
        const filtered = events.filter(e => e.category === category);
        displayEvents(filtered);
    }
}

// Search events by title
function searchEvents() {
    const query = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    const filtered = events.filter(event =>
        event.title.toLowerCase().includes(query)
    );

    displayEvents(filtered);
}

// Save event using localStorage
function saveEvent(id) {
    let saved = JSON.parse(localStorage.getItem("savedEvents")) || [];

    if (!saved.includes(id)) {
        saved.push(id);
        localStorage.setItem("savedEvents", JSON.stringify(saved));
        showSavedEvents();
        alert("Event saved!");
    } else {
        alert("Event already saved.");
    }
}

// Show saved events
function showSavedEvents() {
    const saved = JSON.parse(localStorage.getItem("savedEvents")) || [];
    savedContainer.innerHTML = "";

    if (saved.length === 0) {
        savedContainer.innerHTML = "<p>No saved events.</p>";
        return;
    }

    saved.forEach(id => {
        const event = events.find(e => e.id === id);
        if (event) {
            const card = document.createElement("div");
            card.className = "event-card saved-card";

            card.innerHTML = `
                <h3>${event.title}</h3>
                <p>${event.date}</p>
            `;

            savedContainer.appendChild(card);
        }
    });
}

// Initial load
displayEvents(events);
showSavedEvents();
