
const bugForm = document.getElementById("bugForm");
const bugContainer = document.getElementById("bugContainer");

let bugs = JSON.parse(localStorage.getItem("bugs")) || [];

function saveBugs() {
    localStorage.setItem("bugs", JSON.stringify(bugs));
}

bugForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("bugTitle").value.trim();
    const description = document.getElementById("bugDescription").value.trim();
    const priority = document.getElementById("bugPriority").value;

    if (!title || !description) {
        alert("Please enter bug title and description.");
        return;
    }

    const bug = {
        id: Date.now(),
        title: title,
        description: description,
        priority: priority,
        status: "Open"
    };

    bugs.push(bug);
    saveBugs();
    displayBugs();
    bugForm.reset();
});

function displayBugs() {
    bugContainer.innerHTML = "";

    bugs.forEach(function(bug) {
        const bugCard = document.createElement("div");
        bugCard.className = "bug-card";

        bugCard.innerHTML = `
            <h3>${bug.title}</h3>
            <p>${bug.description}</p>
            <p>Priority: ${bug.priority}</p>

            <label for="status-${bug.id}">Bug Status:</label>

            <select id="status-${bug.id}"
                onchange="updateStatus(${bug.id}, this.value)">
                <option value="Open" ${bug.status === "Open" ? "selected" : ""}>Open</option>
                <option value="In Progress" ${bug.status === "In Progress" ? "selected" : ""}>In Progress</option>
                <option value="Resolved" ${bug.status === "Resolved" ? "selected" : ""}>Resolved</option>
            </select>

            <button onclick="deleteBug(${bug.id})">Delete</button>
        `;

        bugContainer.appendChild(bugCard);
    });
}

function updateStatus(id, newStatus) {
    bugs = bugs.map(function(bug) {
        if (bug.id === id) {
            bug.status = newStatus;
        }
        return bug;
    });

    saveBugs();
    displayBugs();
}

function deleteBug(id) {
    bugs = bugs.filter(function(bug) {
        return bug.id !== id;
    });

    saveBugs();
    displayBugs();
}

displayBugs();
