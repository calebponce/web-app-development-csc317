// Eastern Conference teams for NBA standings
const easternConferenceTeams = [
    { name: "Boston Celtics" },
    { name: "Philadelphia 76ers" },
    { name: "Milwaukee Bucks" },
    { name: "Brooklyn Nets" },
    { name: "Miami Heat" },
    { name: "Atlanta Hawks" },
    { name: "Toronto Raptors" },
    { name: "Cleveland Cavaliers" },
    { name: "Indiana Pacers" },
    { name: "Charlotte Hornets" },
    { name: "Detroit Pistons" },
    { name: "Chicago Bulls" },
    { name: "Orlando Magic" },
    { name: "Washington Wizards" },
    { name: "New York Knicks" }
];

// Function to generate random standings data
function generateStandingsData() {
    return easternConferenceTeams.map(team => {
        const wins = Math.floor(Math.random() * 82);
        const losses = 82 - wins;
        const pct = (wins / (wins + losses)).toFixed(3);
        const homeRecord = `${Math.floor(Math.random() * 41)}-${Math.floor(Math.random() * 41)}`;
        const awayRecord = `${Math.floor(Math.random() * 41)}-${Math.floor(Math.random() * 41)}`;
        const divRecord = `${Math.floor(Math.random() * 16)}-${Math.floor(Math.random() * 16)}`;
        const confRecord = `${Math.floor(Math.random() * 30)}-${Math.floor(Math.random() * 30)}`;
        const pf = Math.floor(Math.random() * 9000);
        const pa = Math.floor(Math.random() * 9000);
        const diff = pf - pa;
        const streaks = ["W1", "W2", "W3", "L1", "L2", "L3"];
        const streak = streaks[Math.floor(Math.random() * streaks.length)];

        return {
            ...team,
            wins,
            losses,
            pct,
            homeRecord,
            awayRecord,
            divRecord,
            confRecord,
            pf,
            pa,
            diff,
            streak
        };
    });
}

// Function to display standings data in the HTML
function displayStandings() {
    const standingsContainer = document.getElementById("standings-container");
    if (!standingsContainer) return;

    standingsContainer.innerHTML = ""; // Clear previous standings

    // Create table header
    const table = document.createElement("table");
    table.className = "standings-table";
    const headerRow = `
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
    `;
    table.innerHTML = headerRow;

    // Generate standings data and populate table rows
    const standingsData = generateStandingsData();
    const tbody = document.createElement("tbody");

    standingsData.forEach(team => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${team.name}</td>
            <td>${team.wins}</td>
            <td>${team.losses}</td>
            <td>${team.pct}</td>
            <td>${team.homeRecord}</td>
            <td>${team.awayRecord}</td>
            <td>${team.divRecord}</td>
            <td>${team.confRecord}</td>
            <td>${team.pf}</td>
            <td>${team.pa}</td>
            <td>${team.diff > 0 ? `+${team.diff}` : team.diff}</td>
            <td>${team.streak}</td>
        `;
        tbody.appendChild(row);
    });

    table.appendChild(tbody);
    standingsContainer.appendChild(table);
}

// Initialize standings display
function initStandings() {
    displayStandings();

    // Optional: Refresh standings every 60 seconds for dynamic updates
    setInterval(displayStandings, 60000);
}
