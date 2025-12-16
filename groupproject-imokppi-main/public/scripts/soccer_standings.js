// Standings Data for Soccer
const soccerStandings = [
    { rank: 1, team: "Manchester City", wins: 12, losses: 2, draws: 1, points: 37 },
    { rank: 2, team: "Paris Saint-Germain", wins: 11, losses: 3, draws: 1, points: 34 },
    { rank: 3, team: "Bayern Munich", wins: 10, losses: 3, draws: 2, points: 32 },
    { rank: 4, team: "Real Madrid", wins: 9, losses: 3, draws: 3, points: 30 },
    { rank: 5, team: "Liverpool", wins: 8, losses: 4, draws: 3, points: 27 },
    { rank: 6, team: "Chelsea", wins: 8, losses: 5, draws: 2, points: 26 },
    { rank: 7, team: "FC Barcelona", wins: 7, losses: 6, draws: 2, points: 23 },
    { rank: 8, team: "Juventus", wins: 6, losses: 7, draws: 2, points: 20 },
    { rank: 9, team: "AC Milan", wins: 5, losses: 8, draws: 2, points: 17 },
    { rank: 10, team: "Manchester United", wins: 4, losses: 9, draws: 2, points: 14 },
];

// Function to display standings in a table
function displayStandings() {
    const standingsContainer = document.getElementById("standings-container");

    soccerStandings.forEach(team => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${team.rank}</td>
            <td>${team.team}</td>
            <td>${team.wins}</td>
            <td>${team.losses}</td>
            <td>${team.draws}</td>
            <td>${team.points}</td>
        `;
        standingsContainer.appendChild(row);
    });
}

// Initialize Soccer Standings
function initSportStandings() {
    displayStandings();
}
