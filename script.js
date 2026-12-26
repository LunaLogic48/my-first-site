const intro = document.getElementById("intro");
const bootLog = document.getElementById("boot-log");
const welcomeLine = document.getElementById("welcome-line");
const skipBtn = document.getElementById("skip-btn");
let skipAnimation = false;
const startcmd = "$ ./init.sh";
const outputLines = [
    { label: "Checking browser compatibility...", result: "[ OK ]" },
    { label: "Loading modules...", result: "[ OK ]" },
    { label: "Establishing secure connection...", result: "[ OK ]" },
    { label: "Downloading file...", result: "[ OK ]" },
    { label: "Starting server...", result: "[ OK ]" },
    { label: "Compiling interface...", result: "[ DONE ]" },
    { label: "System ready." },
    { label: "Launching homepage..."}
];

const welcomeMessage = "Welcome";

const navLinks = document.querySelectorAll("nav a");
const tabSessions = document.querySelectorAll(".tab-session");

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runIntro() {
    const cmdLine = document.createElement("p");
    bootLog.appendChild(cmdLine);
    for (const char of startcmd) {
        if (skipAnimation) return;
        cmdLine.textContent += char;
        await sleep(135);
    }
    await sleep(700);
    for (const entry of outputLines) {
        if (skipAnimation) return;
        const line = document.createElement("p");
        bootLog.appendChild(line);
        line.textContent = entry.label;
        if (entry.result) {
            await sleep(500);
            line.textContent += " " + entry.result;
        }
        await sleep(400);
    }
    await sleep(1400);
    for (const char of welcomeMessage) {
        if (skipAnimation) return;
        welcomeLine.textContent += char;
        await sleep(230);
    }
    await sleep(1000);
    skipIntro();
}

async function skipIntro() {
    skipAnimation = true;
    intro.classList.add("fade-out");
    await sleep(800);
    intro.style.display = "none";
}
skipBtn.addEventListener("click", skipIntro);

runIntro()

function switchTab(tabId) {
    for (const session of tabSessions) {
        session.classList.remove("active");
    }
    document.getElementById(tabId).classList.add("active");
    for (const link of navLinks) {
        link.classList.remove("active");
        if (link.dataset.tab === tabId) {
            link.classList.add("active");
        }
    }
}
for (const link of navLinks) { 
    link.addEventListener("click", (event) => {
        event.preventDefault();
        switchTab(link.dataset.tab);
    });
}

// all information about the active event

const activeEvent = {
    name: "Hack Club Voyage",
    status: "linked",
    avatar: "images/voyage-pfp.jpg",
    profileURL: "https://voyage.hackclub.com/?ref=lunalogic",
    buttonLabel: "View my Profile"
};

const eventName = document.getElementById("event-name");
const eventStatusText = document.getElementById("event-status-text");
const eventAvatar = document.getElementById("event-avatar");
const eventLink = document.getElementById("event-link");

eventName.textContent = activeEvent.name;
eventStatusText.textContent = activeEvent.status;
eventAvatar.src = activeEvent.avatar;
eventLink.href = activeEvent.profileURL;
eventLink.textContent = activeEvent.buttonLabel;

// The current project

const enterArchiveBtn = document.getElementById("enter-archive-btn");
enterArchiveBtn.addEventListener("click", () => {
    switchTab("archive")
    window.scrollTo({ top: 0, behavior: "smooth" });
});