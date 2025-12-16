// NHL standings data
const nhlTeams = [
    { name: "Maple Leafs", wins: 0, losses: 0, ot: 0, points: 0 },
    { name: "Lightning", wins: 0, losses: 0, ot: 0, points: 0 },
    { name: "Bruins", wins: 0, losses: 0, ot: 0, points: 0 },
    { name: "Golden Knights", wins: 0, losses: 0, ot: 0, points: 0 },
    { name: "Rangers", wins: 0, losses: 0, ot: 0, points: 0 },
    { name: "Avalanche", wins: 0, losses: 0, ot: 0, points: 0 },
    { name: "Flames", wins: 0, losses: 0, ot: 0, points: 0 },
    { name: "Penguins", wins: 0, losses: 0, ot: 0, points: 0 },
    { name: "Islanders", wins: 0, losses: 0, ot: 0, points: 0 },
    { name: "Kraken", wins: 0, losses: 0, ot: 0, points: 0 }
];

// Generate random standings data
function generateStandings() {
    nhlTeams.forEach(team => {
        team.wins = Math.floor(Math.random() * 20); // Random wins
        team.losses = Math.floor(Math.random() * 20); // Random losses
        team.ot = Math.floor(Math.random() * 10); // Overtime losses
        team.points = (team.wins * 2) + team.ot; // NHL scoring system
    });

    nhlTeams.sort((a, b) => b.points - a.points || b.wins - a.wins); // Sort by points, then wins
    displayStandings();
}

// Display standings in the HTML table
function displayStandings() {
    const standingsContainer = document.getElementById("standings-container");
    standingsContainer.innerHTML = ""; // Clear previous standings

    nhlTeams.forEach((team, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${index + 1}</td> <!-- Rank -->
            <td>${team.name}</td>
            <td>${team.wins}</td>
            <td>${team.losses}</td>
            <td>${team.ot}</td>
            <td>${team.points}</td>
        `;
        standingsContainer.appendChild(row);
    });
}

// Initialize NHL standings
function initSportStandings() {
    generateStandings();

    // Periodic updates every 5 minutes (300,000 milliseconds)
    setInterval(() => {
        generateStandings();
    }, 300000);
}
