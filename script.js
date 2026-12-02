const puzzle = {
    word: "BITTERMELON",
    scientific: "Momordica charantia (Ampalaya)",
    details: [
        {
            title: "🌱 How It Grows",
            text: "A fast-growing tropical climbing vine that uses tendrils to grip garden trellises or fences. It thrives in warm, sunny weather with well-drained soil, producing yellow flowers before developing bumpy, oblong green fruits in 55–65 days."
        },
        {
            title: "🥗 Key Nutrients",
            text: "Packed with Vitamin C, Vitamin A, folate, potassium, zinc, and iron. It is also rich in dietary fiber and unique bioactive plant compounds like charantin and polypeptide-p."
        },
        {
            title: "💪 Body Benefits",
            text: "Helps regulate blood sugar levels by acting similarly to insulin, boosts immune defense, supports healthy digestion, and provides powerful antioxidants that protect cells from inflammation."
        }
    ],
    pics: [
        {
            caption: "Warty Green Skin",
            svg: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="18" ry="38" transform="rotate(25 50 50)" fill="#16a34a" stroke="#14532d" stroke-width="2"/><path d="M42 28 Q50 32 58 28 M36 42 Q50 48 64 42 M33 56 Q48 62 61 56 M36 70 Q46 74 54 70" fill="none" stroke="#86efac" stroke-width="2.5" stroke-linecap="round"/></svg>`
        },
        {
            caption: "Tendril Climber",
            svg: `<svg viewBox="0 0 100 100"><line x1="25" y1="15" x2="25" y2="85" stroke="#92400e" stroke-width="3"/><line x1="75" y1="15" x2="75" y2="85" stroke="#92400e" stroke-width="3"/><line x1="15" y1="30" x2="85" y2="30" stroke="#92400e" stroke-width="2"/><line x1="15" y1="60" x2="85" y2="60" stroke="#92400e" stroke-width="2"/><path d="M25 80 Q55 60 35 45 T70 20" fill="none" stroke="#22c55e" stroke-width="4"/><circle cx="62" cy="25" r="5" fill="#facc15"/></svg>`
        },
        {
            caption: "Bitter Taste Reaction",
            svg: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="34" fill="#fbbf24"/><path d="M32 38 L42 43 L32 48" fill="none" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/><path d="M68 38 L58 43 L68 48" fill="none" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/><path d="M34 66 Q42 58 50 66 T66 66" fill="none" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/></svg>`
        },
        {
            caption: "Cross-Section & Seeds",
            svg: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="32" fill="#15803d"/><circle cx="50" cy="50" r="22" fill="#dcfce7"/><circle cx="44" cy="44" r="4" fill="#dc2626"/><circle cx="56" cy="46" r="4" fill="#dc2626"/><circle cx="50" cy="57" r="4" fill="#dc2626"/></svg>`
        }
    ]
};

let score = 0;
let currentGuess = [];
let bankLetters = [];

const scoreDisplay = document.getElementById("score-display");
const picsGrid = document.getElementById("pics-grid");
const answerSlots = document.getElementById("answer-slots");
const letterBank = document.getElementById("letter-bank");
const feedbackMsg = document.getElementById("feedback-msg");
const infoModal = document.getElementById("info-modal");

function initGame() {
    currentGuess = new Array(puzzle.word.length).fill(null);
    feedbackMsg.textContent = "";
    infoModal.classList.add("hidden");

    picsGrid.innerHTML = "";
    puzzle.pics.forEach(pic => {
        const card = document.createElement("div");
        card.className = "pic-card";
        card.innerHTML = `${pic.svg}<span class="pic-caption">${pic.caption}</span>`;
        picsGrid.appendChild(card);
    });

    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let letters = puzzle.word.split("");
    while (letters.length < 14) {
        letters.push(alphabet[Math.floor(Math.random() * alphabet.length)]);
    }
    bankLetters = letters.sort(() => Math.random() - 0.5);

    renderSlots();
    renderBank();
}

function renderSlots() {
    answerSlots.innerHTML = "";
    currentGuess.forEach((item, idx) => {
        const slot = document.createElement("div");
        slot.className = "slot" + (item ? " filled" : "");
        slot.textContent = item ? item.letter : "";
        slot.onclick = () => {
            if (!currentGuess[idx]) return;
            currentGuess[idx] = null;
            feedbackMsg.textContent = "";
            renderSlots();
            renderBank();
        };
        answerSlots.appendChild(slot);
    });
}

function renderBank() {
    letterBank.innerHTML = "";
    bankLetters.forEach((char, idx) => {
        const btn = document.createElement("button");
        btn.className = "letter-btn";
        btn.textContent = char;
        btn.disabled = currentGuess.some(item => item && item.bankIndex === idx);
        btn.onclick = () => {
            const emptyIdx = currentGuess.findIndex(item => item === null);
            if (emptyIdx === -1) return;
            currentGuess[emptyIdx] = { letter: char, bankIndex: idx };
            renderSlots();
            renderBank();
            checkGuess();
        };
        letterBank.appendChild(btn);
    });
}

function checkGuess() {
    if (currentGuess.includes(null)) return;
    const guess = currentGuess.map(item => item.letter).join("");

    if (guess === puzzle.word) {
        score += 50;
        scoreDisplay.textContent = `Score: ${score}`;
        showPlantDetails();
    } else {
        feedbackMsg.textContent = "You guessed it wrong! Try rearranging the letters.";
        document.querySelectorAll(".slot").forEach(el => el.classList.add("wrong"));
        setTimeout(() => {
            document.querySelectorAll(".slot").forEach(el => el.classList.remove("wrong"));
        }, 350);
    }
}

function showPlantDetails() {
    document.getElementById("info-word").textContent = puzzle.word;
    document.getElementById("info-category").textContent = puzzle.scientific;
    const detailsBox = document.getElementById("info-details");
    detailsBox.innerHTML = puzzle.details
        .map(d => `<p><strong>${d.title}:</strong> ${d.text}</p>`)
        .join("");
    infoModal.classList.remove("hidden");
}

document.getElementById("clear-btn").onclick = () => {
    currentGuess.fill(null);
    feedbackMsg.textContent = "";
    renderSlots();
    renderBank();
};

document.getElementById("replay-btn").onclick = initGame;

initGame();
