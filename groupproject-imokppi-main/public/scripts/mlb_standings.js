// Sample MLB standings data
const mlbStandings = [
    { team: "Yankees", wins: 90, losses: 72, pct: ".556", home: "47-34", away: "43-38", div: "12-8", conf: "25-15", pf: 770, pa: 690, diff: "+80", strk: "W2" },
    { team: "Red Sox", wins: 88, losses: 74, pct: ".543", home: "45-36", away: "43-38", div: "11-9", conf: "24-16", pf: 750, pa: 700, diff: "+50", strk: "L1" },
    // Add more teams as needed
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
            ${mlbStandings.map(team => `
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
