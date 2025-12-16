// Define the header HTML as a template literal
const headerHTML = `
<div class="header">
    <div class="hamburger-menu" onclick="toggleMenu()">
        <div class="bar"></div>
        <div class="bar"></div>
        <div class="bar"></div>
    </div>
    <a href="index.html">
        <img src="images/watch_logo.png" alt="WATCH Logo" class="logo">
    </a>
</div>
<div id="dropdown-menu" class="dropdown-menu">
    <a href="index.html">Home</a>
    <a href="nfl.html">NFL</a>
    <a href="nba.html">NBA</a>
    <a href="mlb.html">MLB</a>
    <a href="nhl.html">NHL</a>
    <a href="soccer.html">Soccer</a>
</div>
`;

// Define the sport-specific navigation HTML
const sportNavHTML = (currentSport) => `
<div class="sport-nav">
    <nav class="sport-nav-links">
        <a href="${currentSport}.html" class="${currentSport === 'nfl' ? 'active' : ''}">Home</a>
        <a href="${currentSport}_scores.html">Scores</a>
        <a href="${currentSport}_schedule.html">Schedule</a>
        <a href="${currentSport}_standings.html">Standings</a>
    </nav>
</div>
`;

// Function to load the header HTML into the page
function loadHeader() {
    document.getElementById("header-container").innerHTML = headerHTML;

    // Load sport-specific navigation if on a sport page
    const path = window.location.pathname;
    if (path.includes("nfl")) {
        document.body.insertAdjacentHTML("afterbegin", sportNavHTML("nfl"));
    } else if (path.includes("nba")) {
        document.body.insertAdjacentHTML("afterbegin", sportNavHTML("nba"));
    } else if (path.includes("mlb")) {
        document.body.insertAdjacentHTML("afterbegin", sportNavHTML("mlb"));
    } else if (path.includes("nhl")) {
        document.body.insertAdjacentHTML("afterbegin", sportNavHTML("nhl"));
    }else if (path.includes("soccer")) {
        document.body.insertAdjacentHTML("afterbegin", sportNavHTML("soccer"));
    }
}

// Function to toggle the dropdown menu
function toggleMenu() {
    const menu = document.getElementById("dropdown-menu");
    menu.classList.toggle("show");
}

// Call loadHeader on page load to insert the header
document.addEventListener("DOMContentLoaded", loadHeader);

// Open Modal
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = "block";
}

// Close Modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = "none";
}

// Perform Search Placeholder
function performSearch() {
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        alert(`Searching for: ${searchInput.value.trim()}`);
    }
}

// Optional: Close Modals When Clicking Outside
window.onclick = function (event) {
    const modals = document.querySelectorAll(".modal");
    modals.forEach((modal) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
};

