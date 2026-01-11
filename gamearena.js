let gameData = JSON.parse(localStorage.getItem("gameArenaStats")) || [];
const container = document.getElementById("eventContainer");
const modal = document.getElementById("modalBox");

function displayEvents() {
    container.innerHTML = "";
    gameData.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "event-card";
        card.innerHTML = `
            <h3 style="color: #00ffcc;">${item.name}</h3>
            <p><strong>Category:</strong> ${item.category}</p>
            <p><strong>Score:</strong> ${item.score}</p>
            <button onclick="deleteEntry(${index})" style="background:#ff4d4d; color:white; border:none; padding:8px 15px; border-radius:5px; cursor:pointer;">Remove</button>
        `;
        container.appendChild(card);
    });
}

function toggleModal() {
    modal.style.display = (modal.style.display === "flex") ? "none" : "flex";
    if (modal.style.display === "none") {
        document.getElementById("gameForm").reset();
    }
}

document.getElementById("addEventBtn").onclick = toggleModal;
document.getElementById("cancelBtn").onclick = toggleModal;

document.getElementById("gameForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const newEntry = {
        name: document.getElementById("playerName").value,
        score: document.getElementById("playerScore").value,
        category: document.getElementById("gameCategory").value
    };
    gameData.push(newEntry);
    localStorage.setItem("gameArenaStats", JSON.stringify(gameData));
    displayEvents();
    toggleModal();
});

function deleteEntry(index) {
    if(confirm("Remove this player record?")) {
        gameData.splice(index, 1);
        localStorage.setItem("gameArenaStats", JSON.stringify(gameData));
        displayEvents();
    }
}

displayEvents();
