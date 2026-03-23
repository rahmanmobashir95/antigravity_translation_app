/**
 * LinguistAI - Live Voice Translator
 * Handles Speech-to-Text and Real-time Translation
 */

const state = {
    isListening: false,
    fromLang: 'en-US',
    toLang: 'fi-FI',
    isSwapped: false,
    recognition: null,
    interimTranscript: '',
    finalTranscript: '',
    lastTranslatedText: '',
    translationTimeout: null
};

// UI Elements
const startBtn = document.getElementById('startBtn');
const btnText = document.getElementById('btnText');
const toggleMode = document.getElementById('toggleMode');
const statusBadge = document.getElementById('statusBadge');
const statusText = document.getElementById('statusText');
const sourceText = document.getElementById('sourceText');
const targetText = document.getElementById('targetText');
const labelEn = document.getElementById('label-en');
const labelFi = document.getElementById('label-fi');
const targetLangOutput = document.getElementById('targetLangOutput');

// Initialize Speech Recognition
function initRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
        alert("Your browser doesn't support Web Speech API. Please try Chrome or Edge.");
        return;
    }

    state.recognition = new SpeechRecognition();
    state.recognition.continuous = true;
    state.recognition.interimResults = true;
    state.recognition.lang = state.fromLang;

    state.recognition.onstart = () => {
        state.isListening = true;
        updateUI();
    };

    state.recognition.onresult = (event) => {
        let interim = '';
        let final = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
                final += transcript;
                requestTranslation(transcript, true);
            } else {
                interim += transcript;
                // Live preview translation for longer pauses
                if (interim.length > 20) {
                    requestTranslation(interim, false);
                }
            }
        }

        if (final) {
            state.finalTranscript = final;
            renderSourceText(final, true);
        } else if (interim) {
            renderSourceText(interim, false);
        }
    };

    state.recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        if (event.error === 'not-allowed') {
            alert('Microphone access denied. Please allow microphone permissions.');
        }
        stopListening();
    };

    state.recognition.onend = () => {
        // Auto-restart if it stopped unexpectedly but state is still listening
        if (state.isListening) {
            state.recognition.start();
        } else {
            updateUI();
        }
    };
}

// Translation Logic
async function requestTranslation(text, isFinal) {
    if (!text.trim() || text === state.lastTranslatedText) return;
    
    // Simple debouncing for interim results
    if (!isFinal) {
        clearTimeout(state.translationTimeout);
        state.translationTimeout = setTimeout(() => performTranslation(text), 800);
    } else {
        performTranslation(text);
    }
}

async function performTranslation(text) {
    state.lastTranslatedText = text;
    const sourceLangCode = state.fromLang.split('-')[0];
    const targetLangCode = state.toLang.split('-')[0];
    
    try {
        // Using MyMemory API for demo purposes (No key required for small volumes)
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLangCode}|${targetLangCode}`);
        const data = await response.json();
        
        if (data && data.responseData) {
            renderTargetText(data.responseData.translatedText);
        }
    } catch (error) {
        console.error('Translation error:', error);
        renderTargetText("Translation failed. Please check your connection.");
    }
}

// UI Rendering
function renderSourceText(text, isFinal) {
    sourceText.innerHTML = `<p class="${isFinal ? 'final-text' : 'interim-text'}">${text}</p>`;
}

function renderTargetText(text) {
    targetText.innerHTML = `<p class="final-text">${text}</p>`;
}

function updateUI() {
    if (state.isListening) {
        startBtn.classList.add('listening');
        btnText.textContent = 'Stop Listening';
        statusBadge.classList.add('listening');
        statusText.textContent = 'Listening...';
    } else {
        startBtn.classList.remove('listening');
        btnText.textContent = 'Start Listening';
        statusBadge.classList.remove('listening');
        statusText.textContent = 'Ready';
    }

    // Toggle Labels
    if (state.isSwapped) {
        labelEn.classList.remove('active');
        labelFi.classList.add('active');
        targetLangOutput.textContent = 'English';
    } else {
        labelEn.classList.add('active');
        labelFi.classList.remove('active');
        targetLangOutput.textContent = 'Finnish';
    }
}

// Handlers
function toggleListening() {
    if (state.isListening) {
        stopListening();
    } else {
        startListening();
    }
}

function startListening() {
    if (!state.recognition) initRecognition();
    state.recognition.lang = state.fromLang;
    state.recognition.start();
}

function stopListening() {
    state.isListening = false;
    if (state.recognition) {
        state.recognition.stop();
    }
    updateUI();
}

function swapLanguages() {
    state.isSwapped = !state.isSwapped;
    
    if (state.isSwapped) {
        state.fromLang = 'fi-FI';
        state.toLang = 'en-US';
        toggleMode.classList.add('swapped');
    } else {
        state.fromLang = 'en-US';
        state.toLang = 'fi-FI';
        toggleMode.classList.remove('swapped');
    }

    // If currently listening, restart with new language
    if (state.isListening) {
        stopListening();
        setTimeout(startListening, 300);
    }
    
    // Clear displays
    sourceText.innerHTML = '<p class="placeholder">Language changed. Start speaking...</p>';
    targetText.innerHTML = '<p class="placeholder">Waiting for speech...</p>';
    
    updateUI();
}

// Event Listeners
startBtn.addEventListener('click', toggleListening);
toggleMode.addEventListener('click', swapLanguages);

// Initial State
updateUI();
// Source/Target Text boxes might need a bit more styling for classes
const styleExtra = document.createElement('style');
styleExtra.textContent = `
    .interim-text { color: var(--text-muted); font-style: italic; }
    .final-text { color: var(--text-main); font-weight: 500; }
`;
document.head.appendChild(styleExtra);
