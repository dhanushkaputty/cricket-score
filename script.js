let teamRuns = 0;
let teamWickets = 0;
let balls = 0;
let overs = 0;
let rahulRuns = 0;
let rohitRuns = 0;
let striker = "Rahul";
let freeHit = false;

function updateDisplay() {
    document.getElementById("team-score").innerText = `${teamRuns}/${teamWickets}`;
    document.getElementById("overs").innerText = `${overs}.${balls}`;
    document.getElementById("rahul-score").innerText = striker === "Rahul" ? `${rahulRuns}*` : `${rahulRuns}`;
    document.getElementById("rohit-score").innerText = striker === "Rohit" ? `${rohitRuns}*` : `${rohitRuns}`;
}

function validBall() {
    if (!["Wide", "No Ball", "Free Hit"].includes(eventType)) {
        balls++;
        if (balls === 6) {
            balls = 0;
            overs++;
        }
    }
}

function switchStriker() {
    striker = striker === "Rahul" ? "Rohit" : "Rahul";
    updateDisplay();
}

function addRun(runs) {
    teamRuns += runs;

    if (striker === "Rahul") {
        rahulRuns += runs;
    } else {
        rohitRuns += runs;
    }

    if (!freeHit) {
        balls++;
        if (balls === 6) {
            balls = 0;
            overs++;
        }
    }

    if (runs % 2 !== 0) {
        switchStriker();
    }

    freeHit = false;
    updateDisplay();
}

function addWicket() {
    if (freeHit) {
        alert("No wicket allowed on a Free Hit!");
        freeHit = false;
        return;
    }

    if (teamWickets >= 10) {
        alert("All out!");
        return;
    }

    teamWickets++;
    balls++;
    if (balls === 6) {
        balls = 0;
        overs++;
    }

    if (striker === "Rahul") {
        rahulRuns = 0;
    } else {
        rohitRuns = 0;
    }

    striker = "Rahul"; // New batsman is Rahul
    freeHit = false;
    updateDisplay();
}

function addLBW() {
    addWicket();
}

function addWide() {
    teamRuns++;
    updateDisplay();
}

function addBye() {
    teamRuns++;
    balls++;
    if (balls === 6) {
        balls = 0;
        overs++;
    }
    updateDisplay();
}

function addLegBye() {
    addBye();
}

function addNoBall() {
    teamRuns++;
    if (striker === "Rahul") rahulRuns++;
    else rohitRuns++;

    freeHit = true;
    updateDisplay();
}

function addFreeHit() {
    freeHit = true;
    teamRuns++;
    updateDisplay();
}

function resetGame() {
    teamRuns = 0;
    teamWickets = 0;
    balls = 0;
    overs = 0;
    rahulRuns = 0;
    rohitRuns = 0;
    striker = "Rahul";
    freeHit = false;
    updateDisplay();
}

// Initialize display
updateDisplay();
