const intro = document.getElementById("intro");
const bootLog = document.getElementById("boot-log");
const welcomeLine = document.getElementById("welcome-line");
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

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runIntro() {
    const cmdLine = document.createElement("p");
    bootLog.appendChild(cmdLine);
    for (const char of startcmd) {
        cmdLine.textContent += char;
        await sleep(135);
    }
    await sleep(700);
    for (const entry of outputLines) {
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
        welcomeLine.textContent += char;
        await sleep(230);
    }
    await sleep(1000);
    intro.classList.add("fade-out");
    await sleep(800);
    intro.style.display = "none";
}

runIntro()
