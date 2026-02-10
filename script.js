const output = document.getElementById("output");
const startButton = document.getElementById("startButton");
let finalTranscript = "";
let accumulatedTranscript = "";  // full text across restarts for real-time file/terminal

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.lang = "en-US";
recognition.interimResults = true;
recognition.continuous = true;  // keep listening across utterances

startButton.addEventListener("click", () => {
    finalTranscript = "";
    accumulatedTranscript = "";
    output.textContent = "";
    try {
        recognition.start();
        startButton.textContent = "listening...";
    } catch (err) {
        console.error("Speech recognition error:", err);
        startButton.textContent = "Start Listening";
    }
});

recognition.addEventListener("result", (e) => {
    const current = Array.from(e.results)
        .map((result) => result[0].transcript)
        .join("");
    const lastIsFinal = e.results.length && e.results[e.results.length - 1].isFinal;
    if (lastIsFinal) {
        finalTranscript = current;
    }
    // Show accumulated + current so Python can read real-time
    output.textContent = accumulatedTranscript + (accumulatedTranscript ? " " : "") + current;
});

recognition.addEventListener("end", () => {
    accumulatedTranscript += (accumulatedTranscript ? " " : "") + finalTranscript;
    output.textContent = accumulatedTranscript;
    finalTranscript = "";
    startButton.textContent = "Start Listening";
    try {
        recognition.start();
    } catch (err) {
        startButton.textContent = "Start Listening";
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        recognition.stop();
        accumulatedTranscript += (accumulatedTranscript ? " " : "") + finalTranscript;
        output.textContent = accumulatedTranscript;
        finalTranscript = "";
        startButton.textContent = "Start Listening";
    }
});
