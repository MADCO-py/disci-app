let missions = [];
let globalXP = 0;

function getXPByDifficulty(difficulty) {
    if (difficulty === "easy") return 10;
    if (difficulty === "normal") return 25;
    if (difficulty === "hard") return 50;
}

function getRank(xp) {
    if (xp < 50) return "Novato";
    if (xp < 100) return "Intermedio";
    return "Experto";
}

function addMission() {
    const name = document.getElementById("name").value;
    const description = document.getElementById("description").value;
    const difficulty = document.getElementById("difficulty").value;

    const mission = {
        name: name,
        description: description,
        difficulty: difficulty,
        xp: getXPByDifficulty(difficulty),
        status: "PENDING"
    };

    // Obligatorio según la guía
    console.log("Nueva misión creada:", mission);

    missions.push(mission);
    renderMissions();
}

function completeMission(index) {
    if (missions[index].status === "SUCCESFUL") return;

    missions[index].status = "SUCCESFUL";
    globalXP += missions[index].xp;

    document.getElementById("xp").innerText = globalXP;
    document.getElementById("rank").innerText = getRank(globalXP);

    renderMissions();
}

function renderMissions() {
    const list = document.getElementById("missionList");
    list.innerHTML = "";

    missions.forEach((mission, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${mission.name}</strong> - 
            ${mission.description} |
            Dificultad: ${mission.difficulty} |
            XP: ${mission.xp} |
            Estado: ${mission.status}
            <button onclick="completeMission(${index})">
                Completar
            </button>
        `;

        list.appendChild(li);
    });
}
