
const bugForm = document.getElementById("bugForm");
const bugContainer = document.getElementById("bugContainer");

let bugs = [];

bugForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("bugTitle").value;
    const description = document.getElementById("bugDescription").value;
    const priority = document.getElementById("bugPriority").value;

    const bug = {
        id: Date.now(),
        title: title,
        description: description,
        priority: priority,
        status: "Open"
    };

    bugs.push(bug);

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
            <p>Status: ${bug.status}</p>
            <button onclick="deleteBug(${bug.id})">Delete</button>
        `;

        bugContainer.appendChild(bugCard);
    });
}

function deleteBug(id) {
    bugs = bugs.filter(function(bug) {
        return bug.id !== id;
    });

    displayBugs();
}
