// ================================
// AI Translator - script.js
// ================================

// Elements
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const sourceLanguage = document.getElementById("sourceLanguage");
const targetLanguage = document.getElementById("targetLanguage");

const translateBtn = document.getElementById("translateBtn");
const micBtn = document.getElementById("micBtn");
const speakerBtn = document.getElementById("speakerBtn");
const copyBtn = document.getElementById("copyBtn");
const copyTranslationBtn = document.getElementById("copyTranslationBtn");
const swapBtn = document.getElementById("swapBtn");

// ==================================
// Translate
// ==================================

translateBtn.addEventListener("click", translateText);

async function translateText() {

    const text = inputText.value.trim();

    if (text === "") {
        alert("Please enter some text.");
        return;
    }

    outputText.value = "⏳ Translating...";

    translateBtn.disabled = true;

    translateBtn.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> Translating...';

    try {

        const response = await fetch("/translate", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                text: text,

                source: sourceLanguage.value,

                target: targetLanguage.value

            })

        });

        if (!response.ok) {

            throw new Error("Translation Failed");

        }

        const data = await response.json();

        outputText.value = data.translatedText;

    }

    catch (error) {

        console.error(error);

        outputText.value = "❌ Translation Failed";

    }

    translateBtn.disabled = false;

    translateBtn.innerHTML =
        '<i class="fa-solid fa-wand-magic-sparkles"></i> Translate';

}

// ==================================
// Copy
// ==================================

function copyText() {

    if (outputText.value === "") return;

    navigator.clipboard.writeText(outputText.value);

}

copyBtn.addEventListener("click", () => {

    copyText();

    copyBtn.innerHTML =
        '<i class="fa-solid fa-check"></i>';

    setTimeout(() => {

        copyBtn.innerHTML =
            '<i class="fa-solid fa-copy"></i>';

    }, 1500);

});

copyTranslationBtn.addEventListener("click", () => {

    copyText();

    copyTranslationBtn.innerHTML =
        '<i class="fa-solid fa-check"></i> Copied!';

    setTimeout(() => {

        copyTranslationBtn.innerHTML =
            '<i class="fa-regular fa-copy"></i> Copy Translation';

    }, 1500);

});

// ==================================
// Speaker
// ==================================

speakerBtn.addEventListener("click", () => {

    if (outputText.value === "") return;

    speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(outputText.value);

    speech.lang = targetLanguage.value;

    speech.rate = 1;

    speech.pitch = 1;

    speech.volume = 1;

    speechSynthesis.speak(speech);

});

// ==================================
// Voice Recognition
// ==================================

const SpeechRecognition =
window.SpeechRecognition ||
window.webkitSpeechRecognition;

if (SpeechRecognition) {

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.interimResults = false;

    recognition.continuous = false;

    micBtn.addEventListener("click", () => {

        recognition.start();

        micBtn.innerHTML =
            '<i class="fa-solid fa-microphone-lines"></i>';

    });

    recognition.onresult = (event) => {

        inputText.value =
            event.results[0][0].transcript;

    };

    recognition.onend = () => {

        micBtn.innerHTML =
            '<i class="fa-solid fa-microphone"></i>';

    };

    recognition.onerror = () => {

        micBtn.innerHTML =
            '<i class="fa-solid fa-microphone"></i>';

        alert("Microphone not available.");

    };

}
else {

    micBtn.disabled = true;

    micBtn.title = "Speech Recognition Not Supported";

}

// ==================================
// Swap Languages
// ==================================

swapBtn.addEventListener("click", () => {

    const tempLang = sourceLanguage.value;

    sourceLanguage.value = targetLanguage.value;

    targetLanguage.value = tempLang;

    const tempText = inputText.value;

    inputText.value = outputText.value;

    outputText.value = tempText;

});

// ==================================
// Keyboard Shortcut
// ==================================

inputText.addEventListener("keydown", (event) => {

    if (event.ctrlKey && event.key === "Enter") {

        translateText();

    }

});

// ==================================
// Auto Focus
// ==================================

inputText.focus();

console.log("✅ AI Translator Loaded Successfully");