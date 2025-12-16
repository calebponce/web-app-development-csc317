// Sample NFL standings data
const nflStandings = [
    { team: "Chiefs", wins: 13, losses: 3, pct: ".813", home: "7-1", away: "6-2", div: "5-1", conf: "10-2", pf: 456, pa: 320, diff: "+136", strk: "W4" },
    { team: "Bills", wins: 12, losses: 4, pct: ".750", home: "6-2", away: "6-2", div: "4-2", conf: "8-4", pf: 430, pa: 290, diff: "+140", strk: "W3" },
    { team: "Bengals", wins: 11, losses: 6, pct: ".688", home: "6-3", away: "5-3", div: "4-2", conf: "7-5", pf: 400, pa: 350, diff: "+50", strk: "W2" },
    { team: "Cowboys", wins: 10, losses: 7, pct: ".588", home: "5-3", away: "5-4", div: "4-2", conf: "6-6", pf: 410, pa: 380, diff: "+30", strk: "L1" },
    { team: "Eagles", wins: 10, losses: 7, pct: ".588", home: "6-2", away: "4-5", div: "3-3", conf: "8-4", pf: 430, pa: 410, diff: "+20", strk: "W1" },
    { team: "49ers", wins: 13, losses: 4, pct: ".765", home: "7-1", away: "6-3", div: "6-0", conf: "11-2", pf: 490, pa: 320, diff: "+170", strk: "W7" },
    { team: "Packers", wins: 9, losses: 8, pct: ".529", home: "5-4", away: "4-4", div: "3-3", conf: "6-6", pf: 380, pa: 390, diff: "-10", strk: "L1" },
];

// Function to populate standings
function generateStandings() {
    const standingsContainer = document.getElementById("standings-container");
    standingsContainer.innerHTML = ""; // Clear previous content

    const table = document.createElement("table");
    table.classList.add("standings-table");

    // Add table header
    table.innerHTML = `
        <thead>
            <tr>
                <th>Team</th>
                <th>W</th>
                <th>L</th>
                <th>PCT</th>
                <th>HOME</th>
                <th>AWAY</th>
                <th>DIV</th>
                <th>CONF</th>
                <th>PF</th>
                <th>PA</th>
                <th>DIFF</th>
                <th>STRK</th>
            </tr>
        </thead>
        <tbody>
            ${nflStandings.map(team => `
                <tr>
                    <td>${team.team}</td>
                    <td>${team.wins}</td>
                    <td>${team.losses}</td>
                    <td>${team.pct}</td>
                    <td>${team.home}</td>
                    <td>${team.away}</td>
                    <td>${team.div}</td>
                    <td>${team.conf}</td>
                    <td>${team.pf}</td>
                    <td>${team.pa}</td>
                    <td>${team.diff}</td>
                    <td>${team.strk}</td>
                </tr>
            `).join("")}
        </tbody>
    `;

    standingsContainer.appendChild(table);
}

// Initialize standings
function initStandings() {
    generateStandings();
}

// Call initStandings when the page loads
document.addEventListener("DOMContentLoaded", initStandings);
