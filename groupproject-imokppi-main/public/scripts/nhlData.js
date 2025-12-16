// NHL data for teams and stadiums
const sportsData = {
    nhl: {
        teams: [
            "Maple Leafs", "Lightning", "Bruins", "Golden Knights", "Rangers",
            "Avalanche", "Flames", "Penguins", "Islanders", "Kraken"
        ],
        stadiums: [
            "Scotiabank Arena", "Amalie Arena", "TD Garden", "T-Mobile Arena",
            "Madison Square Garden", "Ball Arena", "Scotiabank Saddledome",
            "PPG Paints Arena", "UBS Arena", "Climate Pledge Arena"
        ]
    }
};

const tvChannels = ["ESPN", "NHL Network", "TNT", "ABC"];
const randomDates = [
    "December 4, 2024", "December 6, 2024", "December 8, 2024",
    "December 10, 2024", "December 12, 2024"
];
const times = ["7:00 PM", "8:00 PM", "9:30 PM"];

let currentWeek = 1;
let generatedData = { scores: [], schedule: [] };

// Utility function to get a random element from an array
function getRandomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// Function to generate random data for 5 weeks
function generateWeekData(sport) {
    const teams = sportsData[sport].teams;
    const stadiums = sportsData[sport].stadiums;

    generatedData.scores = [];
    generatedData.schedule = [];

    for (let week = 1; week <= 5; week++) {
        const weeklyScores = [];
        const weeklySchedule = [];

        for (let i = 0; i < 5; i++) { // Generate 5 games per week
            const team1 = getRandomElement(teams);
            const team2 = getRandomElement(teams);
            const score1 = Math.floor(Math.random() * 7); // NHL scores are typically lower
            const score2 = Math.floor(Math.random() * 7);
            const date = getRandomElement(randomDates);
            const time = getRandomElement(times);
            const stadium = getRandomElement(stadiums);
            const channel = getRandomElement(tvChannels);

            // Avoid duplicate matchups
            if (team1 === team2) continue;

            weeklyScores.push({ team1, team2, score1, score2, time });
            weeklySchedule.push({ team1, team2, date, time, stadium, channel });
        }

        generatedData.scores.push(weeklyScores);
        generatedData.schedule.push(weeklySchedule);
    }

    displayWeekData();
}

// Function to display the current week's scores and schedule
function displayWeekData() {
    const scoresContainer = document.getElementById("scores-container");
    const scheduleContainer = document.getElementById("schedule-container");

    if (scoresContainer) {
        scoresContainer.innerHTML = ""; // Clear previous scores
        const weekScores = generatedData.scores[currentWeek - 1];
        weekScores.forEach(game => {
            const scoreCard = document.createElement("div");
            scoreCard.className = "score-card";
            scoreCard.innerHTML = `
                <p><strong>${game.team1} ${game.score1}</strong> vs <strong>${game.team2} ${game.score2}</strong></p>
                <p>Time: ${game.time}</p>
            `;
            scoresContainer.appendChild(scoreCard);
        });
    }

    if (scheduleContainer) {
        scheduleContainer.innerHTML = ""; // Clear previous schedule
        const weekSchedule = generatedData.schedule[currentWeek - 1];
        weekSchedule.forEach(game => {
            const scheduleCard = document.createElement("div");
            scheduleCard.className = "schedule-card";
            scheduleCard.innerHTML = `
                <p><strong>${game.team1} vs ${game.team2}</strong></p>
                <p>Date: ${game.date} - ${game.time}</p>
                <p>Location: ${game.stadium}</p>
                <p>TV: ${game.channel}</p>
            `;
            scheduleContainer.appendChild(scheduleCard);
        });
    }
}

// Function to change the week and update displayed data
function changeWeek(week) {
    if (week === 'next') {
        currentWeek = (currentWeek % 5) + 1; // Cycle through weeks 1-5
    } else {
        currentWeek = week;
    }
    displayWeekData();
}

// Initialize data for the specific sport
function initSportData(sport) {
    generateWeekData(sport);

    // Periodic updates every 60 seconds
    setInterval(() => {
        generateWeekData(sport);
    }, 60000);
}

