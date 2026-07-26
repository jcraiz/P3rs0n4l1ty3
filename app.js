/* ============================================================
   PERSONALITY FIELD GUIDE — VOLUME III (Advanced) — app logic
   Sections: navigation · home grid (filter + search) · matching
   game · sentence booth (TTS + STT, Solo/Combo modes, scored
   word-by-word) · multiple-choice quiz · fill-in-the-blank ·
   positive/negative sorting drill
   ============================================================ */

(function () {
  "use strict";

  /* ---------------- helpers ---------------- */

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickN(arr, n, exclude) {
    const pool = arr.filter((x) => x !== exclude);
    return shuffle(pool).slice(0, n);
  }

  function normalize(str) {
    return str
      .toLowerCase()
      .trim()
      .replace(/[.,!?;:'"]/g, "")
      .replace(/\s+/g, " ");
  }

  // Levenshtein edit distance (character level), used for close-word matching
  function editDistance(a, b) {
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
    return dp[m][n];
  }

  // Word-level sequence alignment (edit distance with backtrace) — aligns a
  // spoken transcript against a target sentence so we can mark, word by
  // word, which target words were said correctly, said close-enough,
  // or missed, plus which extra words were heard that aren't in the target.
  function alignWords(targetWords, heardWords) {
    const m = targetWords.length, n = heardWords.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = targetWords[i - 1] === heardWords[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,       // deletion (target word not heard)
          dp[i][j - 1] + 1,       // insertion (extra heard word)
          dp[i - 1][j - 1] + cost // match or substitution
        );
      }
    }

    // backtrace
    const ops = []; // one entry per target word: { type, heard }
    const extras = [];
    let i = m, j = n;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && targetWords[i - 1] === heardWords[j - 1] && dp[i][j] === dp[i - 1][j - 1]) {
        ops.unshift({ type: "match", heard: heardWords[j - 1] });
        i--; j--;
      } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
        const dist = editDistance(targetWords[i - 1], heardWords[j - 1]);
        const close = dist <= Math.max(1, Math.ceil(targetWords[i - 1].length * 0.3));
        ops.unshift({ type: close ? "close" : "miss", heard: heardWords[j - 1] });
        i--; j--;
      } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
        ops.unshift({ type: "miss", heard: null });
        i--;
      } else {
        extras.unshift(heardWords[j - 1]);
        j--;
      }
    }
    return { ops, extras };
  }

  /* ================================================================
     NAVIGATION
     ================================================================ */

  const tabButtons = document.querySelectorAll(".tab-btn");
  const views = document.querySelectorAll(".view");

  function goToView(name) {
    tabButtons.forEach((b) => b.classList.toggle("is-active", b.dataset.view === name));
    views.forEach((v) => v.classList.toggle("is-active", v.dataset.view === name));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  tabButtons.forEach((b) => b.addEventListener("click", () => goToView(b.dataset.view)));
  document.querySelectorAll("[data-goto]").forEach((el) =>
    el.addEventListener("click", () => goToView(el.dataset.goto))
  );

  /* ================================================================
     HOME — specimen grid, with tone filter + search
     ================================================================ */

  const POLARITY_LABEL = { positive: "Positive", negative: "Negative", neutral: "Depends" };
  let guideFilter = "all";
  let guideQuery = "";

  function renderSpecimenGrid() {
    const grid = document.getElementById("specimen-grid");
    grid.innerHTML = SPECIMENS.map((s, i) => `
      <article class="specimen-card" data-polarity="${s.polarity}" data-search="${(s.word + " " + s.definition).toLowerCase()}">
        <span class="specimen-catalog">No. ${String(i + 1).padStart(2, "0")}</span>
        <h3 class="specimen-word">${s.word}<span class="polarity-tag ${s.polarity}">${POLARITY_LABEL[s.polarity]}</span></h3>
        <p class="specimen-ipa">${s.ipa}</p>
        <p class="specimen-def">${s.definition}</p>
      </article>
    `).join("");
    applyGuideFilter();
  }

  function applyGuideFilter() {
    const cards = document.querySelectorAll("#specimen-grid .specimen-card");
    let visibleCount = 0;
    cards.forEach((card) => {
      const matchesFilter = guideFilter === "all" || card.dataset.polarity === guideFilter;
      const matchesQuery = !guideQuery || card.dataset.search.includes(guideQuery);
      const show = matchesFilter && matchesQuery;
      card.classList.toggle("is-hidden", !show);
      if (show) visibleCount++;
    });
    document.getElementById("guide-empty").hidden = visibleCount > 0;
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      guideFilter = btn.dataset.filter;
      applyGuideFilter();
    });
  });

  document.getElementById("guide-search").addEventListener("input", (e) => {
    guideQuery = e.target.value.trim().toLowerCase();
    applyGuideFilter();
  });

  /* ================================================================
     ACTIVITY 01 — Definition Detective (matching game)
     ================================================================ */

  const MATCH_ROUNDS = 12;
  let matchDeck = [];
  let matchIndex = 0;
  let matchScore = 0;
  let matchStreak = 0;
  let matchAnswered = false;

  function initMatchGame() {
    matchDeck = shuffle(SPECIMENS).slice(0, MATCH_ROUNDS);
    matchIndex = 0;
    matchScore = 0;
    matchStreak = 0;
    document.getElementById("match-total").textContent = MATCH_ROUNDS;
    updateMatchScoreboard();
    renderMatchRound();
  }

  function updateMatchScoreboard() {
    document.getElementById("match-score").textContent = matchScore;
    document.getElementById("match-round").textContent = Math.min(matchIndex + 1, MATCH_ROUNDS);
    document.getElementById("match-streak").textContent = matchStreak;
  }

  function renderMatchRound() {
    matchAnswered = false;
    const current = matchDeck[matchIndex];
    document.getElementById("match-definition").textContent = current.definition;

    const distractors = pickN(SPECIMENS, 3, current);
    const options = shuffle([current, ...distractors]);

    const optionGrid = document.getElementById("match-options");
    optionGrid.innerHTML = "";
    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = opt.word;
      btn.addEventListener("click", () => handleMatchAnswer(btn, opt, current));
      optionGrid.appendChild(btn);
    });

    document.getElementById("match-feedback").textContent = "";
    document.getElementById("match-feedback").className = "feedback-line";
    document.getElementById("match-next").disabled = true;
    updateMatchScoreboard();
  }

  function handleMatchAnswer(btn, chosen, correct) {
    if (matchAnswered) return;
    matchAnswered = true;

    const allBtns = document.querySelectorAll("#match-options .option-btn");
    allBtns.forEach((b) => (b.disabled = true));

    const feedback = document.getElementById("match-feedback");
    if (chosen.id === correct.id) {
      btn.classList.add("is-correct");
      matchScore++;
      matchStreak++;
      feedback.textContent = "Correct — nicely spotted.";
      feedback.className = "feedback-line is-correct";
    } else {
      btn.classList.add("is-wrong");
      matchStreak = 0;
      feedback.textContent = `Not quite. The answer was "${correct.word}".`;
      feedback.className = "feedback-line is-wrong";
      allBtns.forEach((b) => {
        if (b.textContent === correct.word) b.classList.add("is-correct");
      });
    }
    updateMatchScoreboard();
    document.getElementById("match-next").disabled = false;
  }

  document.getElementById("match-next").addEventListener("click", () => {
    matchIndex++;
    if (matchIndex >= MATCH_ROUNDS) {
      finishMatchGame();
    } else {
      renderMatchRound();
    }
  });
  document.getElementById("match-restart").addEventListener("click", initMatchGame);

  function finishMatchGame() {
    document.getElementById("match-definition").textContent =
      `Round complete — you identified ${matchScore} of ${MATCH_ROUNDS} specimens correctly.`;
    document.getElementById("match-options").innerHTML = "";
    document.getElementById("match-feedback").textContent = "Press restart to shuffle a new set of field notes.";
    document.getElementById("match-feedback").className = "feedback-line";
    document.getElementById("match-next").disabled = true;
  }

  /* ================================================================
     ACTIVITY 02 — Sentence Booth (TTS + STT), with Solo/Combo modes
     ================================================================ */

  let boothMode = "solo"; // "solo" | "combo"
  let boothIndex = 0;
  const masteredSolo = new Set();
  const masteredCombo = new Set();

  function currentBoothDeck() {
    return boothMode === "solo" ? SPECIMENS : COMBOS;
  }
  function currentMasteredSet() {
    return boothMode === "solo" ? masteredSolo : masteredCombo;
  }

  const SpeechRecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  let isRecording = false;

  if (SpeechRecognitionCtor) {
    recognition = new SpeechRecognitionCtor();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;
  } else {
    document.getElementById("speech-support-warning").hidden = false;
    document.getElementById("btn-record").disabled = true;
  }

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.mode === boothMode) return;
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      boothMode = btn.dataset.mode;
      boothIndex = 0;
      renderBoothList();
      renderBoothStage();
    });
  });

  function renderBoothList() {
    const deck = currentBoothDeck();
    const mastered = currentMasteredSet();
    const list = document.getElementById("booth-list");

    if (boothMode === "solo") {
      list.innerHTML = deck.map((s, i) => `
        <button class="booth-list-item ${i === boothIndex ? "is-active" : ""} ${mastered.has(s.id) ? "is-mastered" : ""}" data-index="${i}">
          <span class="cat-num">${String(i + 1).padStart(2, "0")}</span>
          <span>${s.word}</span>
          <span class="mastered-dot"></span>
        </button>
      `).join("");
    } else {
      list.innerHTML = deck.map((c, i) => `
        <button class="booth-list-item ${i === boothIndex ? "is-active" : ""} ${mastered.has(c.id) ? "is-mastered" : ""}" data-index="${i}">
          <span class="cat-num">${String(i + 1).padStart(2, "0")}</span>
          <span>${c.words.join(" + ")}</span>
          <span class="mastered-dot"></span>
        </button>
      `).join("");
    }

    list.querySelectorAll(".booth-list-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        boothIndex = Number(btn.dataset.index);
        renderBoothStage();
      });
    });
  }

  function syncMasteredDots() {
    const mastered = currentMasteredSet();
    const deck = currentBoothDeck();
    document.querySelectorAll(".booth-list-item").forEach((btn, i) => {
      btn.classList.toggle("is-mastered", mastered.has(deck[i].id));
    });
  }

  function renderBoothStage() {
    const deck = currentBoothDeck();
    const item = deck[boothIndex];
    const total = deck.length;

    document.getElementById("booth-index-label").textContent =
      `${boothMode === "solo" ? "Specimen" : "Combo"} ${String(boothIndex + 1).padStart(2, "0")} / ${total}`;

    if (boothMode === "solo") {
      document.getElementById("booth-word").textContent = item.word;
      document.getElementById("booth-ipa").textContent = item.ipa;
      document.getElementById("booth-tip").textContent = item.tip;
      document.getElementById("booth-phrase-kicker").textContent = "Say this whole sentence aloud";
    } else {
      document.getElementById("booth-word").textContent = "Combo sentence";
      document.getElementById("booth-ipa").textContent = `Uses: ${item.words.join(" + ")}`;
      document.getElementById("booth-tip").textContent = "Two traits, one breath — say both words clearly and don't rush the middle of the sentence.";
      document.getElementById("booth-phrase-kicker").textContent = "Say this whole sentence aloud (it uses more than one word)";
    }

    document.getElementById("booth-phrase").textContent = item.phrase;
    document.getElementById("booth-result").innerHTML =
      `<p class="result-placeholder">Press <strong>Listen</strong> to hear the model sentence, then <strong>Record</strong> and say the whole sentence out loud.</p>`;

    document.querySelectorAll(".booth-list-item").forEach((btn, i) =>
      btn.classList.toggle("is-active", i === boothIndex)
    );
  }

  function speakWord(text) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text.replace(/-/g, " "));
    utter.lang = "en-US";
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
  }

  document.getElementById("btn-listen").addEventListener("click", () => {
    speakWord(currentBoothDeck()[boothIndex].phrase);
  });

  document.getElementById("btn-record").addEventListener("click", () => {
    if (!recognition || isRecording) return;
    startRecording();
  });

  function startRecording() {
    isRecording = true;
    const recordBtn = document.getElementById("btn-record");
    recordBtn.classList.add("is-recording");
    document.getElementById("record-label").textContent = "Listening…";

    const resultBox = document.getElementById("booth-result");
    resultBox.innerHTML = `<p class="result-placeholder">Listening — say the whole sentence now…</p>`;

    try {
      recognition.start();
    } catch (e) {
      stopRecordingUI();
    }
  }

  function stopRecordingUI() {
    isRecording = false;
    document.getElementById("btn-record").classList.remove("is-recording");
    document.getElementById("record-label").textContent = "Record my sentence";
  }

  if (recognition) {
    recognition.addEventListener("result", (event) => {
      const alternatives = Array.from(event.results[0]).map((r) => r.transcript);
      handleRecognitionResult(alternatives);
    });

    recognition.addEventListener("error", () => {
      stopRecordingUI();
      const resultBox = document.getElementById("booth-result");
      resultBox.innerHTML = `<p class="result-placeholder">I couldn't hear that clearly. Check your microphone permissions and try again.</p>`;
    });

    recognition.addEventListener("end", stopRecordingUI);
  }

  function handleRecognitionResult(alternatives) {
    const target = currentBoothDeck()[boothIndex];
    const targetWords = normalize(target.phrase.replace(/-/g, " ")).split(" ").filter(Boolean);

    // Try every alternative transcript the recognizer offered and keep
    // whichever aligns closest to the target sentence.
    let best = null;
    alternatives.forEach((t) => {
      const heardWords = normalize(t.replace(/-/g, " ")).split(" ").filter(Boolean);
      const { ops, extras } = alignWords(targetWords, heardWords);
      const matches = ops.filter((o) => o.type === "match").length;
      const score = targetWords.length ? matches / targetWords.length : 0;
      if (!best || score > best.score) best = { transcript: t, ops, extras, score };
    });

    const pct = Math.round(best.score * 100);
    let verdictClass, verdictText, scoreClass;

    if (pct >= 90) {
      scoreClass = verdictClass = "is-correct";
      verdictText = "Excellent — a clear, accurate sentence.";
      currentMasteredSet().add(target.id);
    } else if (pct >= 60) {
      scoreClass = verdictClass = "is-close";
      verdictText = "Good attempt — a few words weren't caught. Check the highlights below.";
    } else {
      scoreClass = verdictClass = "is-wrong";
      verdictText = "Let's try that again. Listen to the model sentence once more first.";
    }

    // Render the target sentence with each word coloured by match quality,
    // using the ORIGINAL (non-normalized) words so capitalisation/punctuation
    // still looks natural.
    const originalWords = target.phrase.split(" ");
    const diffHtml = originalWords.map((w, idx) => {
      const op = best.ops[idx];
      const cls = op ? (op.type === "match" ? "w-match" : op.type === "close" ? "w-close" : "w-miss") : "w-miss";
      return `<span class="${cls}">${w}</span>`;
    }).join(" ");

    const extrasHtml = best.extras.length
      ? `<p class="result-heard-extra">Extra words heard: <span>${best.extras.join(", ")}</span></p>`
      : "";

    document.getElementById("booth-result").innerHTML = `
      <div class="result-score-row">
        <span class="result-score ${scoreClass}">${pct}%</span>
        <span class="result-score-label">words matched</span>
      </div>
      <p class="word-diff">${diffHtml}</p>
      ${extrasHtml}
      <p class="result-verdict ${verdictClass}">${verdictText}</p>
    `;
    syncMasteredDots();
  }


  /* ================================================================
     ACTIVITY 03 — Multiple-choice quiz (word → definition)
     ================================================================ */

  const QUIZ_ROUNDS = 12;
  let quizDeck = [];
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;

  function initQuiz() {
    quizDeck = shuffle(SPECIMENS).slice(0, QUIZ_ROUNDS);
    quizIndex = 0;
    quizScore = 0;
    document.getElementById("quiz-total").textContent = QUIZ_ROUNDS;
    updateQuizScoreboard();
    renderQuizRound();
  }

  function updateQuizScoreboard() {
    document.getElementById("quiz-score").textContent = quizScore;
    document.getElementById("quiz-round").textContent = Math.min(quizIndex + 1, QUIZ_ROUNDS);
  }

  function renderQuizRound() {
    quizAnswered = false;
    const current = quizDeck[quizIndex];
    document.getElementById("quiz-word").textContent = `"${current.word}"`;

    const distractors = pickN(SPECIMENS, 3, current);
    const options = shuffle([current, ...distractors]);

    const optionGrid = document.getElementById("quiz-options");
    optionGrid.innerHTML = "";
    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = opt.definition;
      btn.addEventListener("click", () => handleQuizAnswer(btn, opt, current));
      optionGrid.appendChild(btn);
    });

    document.getElementById("quiz-feedback").textContent = "";
    document.getElementById("quiz-feedback").className = "feedback-line";
    document.getElementById("quiz-next").disabled = true;
    updateQuizScoreboard();
  }

  function handleQuizAnswer(btn, chosen, correct) {
    if (quizAnswered) return;
    quizAnswered = true;

    const allBtns = document.querySelectorAll("#quiz-options .option-btn");
    allBtns.forEach((b) => (b.disabled = true));

    const feedback = document.getElementById("quiz-feedback");
    if (chosen.id === correct.id) {
      btn.classList.add("is-correct");
      quizScore++;
      feedback.textContent = "Correct.";
      feedback.className = "feedback-line is-correct";
    } else {
      btn.classList.add("is-wrong");
      feedback.textContent = "Not quite — the correct definition is highlighted below.";
      feedback.className = "feedback-line is-wrong";
      allBtns.forEach((b) => {
        if (b.textContent === correct.definition) b.classList.add("is-correct");
      });
    }
    updateQuizScoreboard();
    document.getElementById("quiz-next").disabled = false;
  }

  document.getElementById("quiz-next").addEventListener("click", () => {
    quizIndex++;
    if (quizIndex >= QUIZ_ROUNDS) {
      finishQuiz();
    } else {
      renderQuizRound();
    }
  });
  document.getElementById("quiz-restart").addEventListener("click", initQuiz);

  function finishQuiz() {
    document.getElementById("quiz-word").textContent =
      `Quiz complete — ${quizScore} of ${QUIZ_ROUNDS} correct.`;
    document.getElementById("quiz-options").innerHTML = "";
    document.getElementById("quiz-feedback").textContent = "Press restart for a new set of questions.";
    document.getElementById("quiz-feedback").className = "feedback-line";
    document.getElementById("quiz-next").disabled = true;
  }

  /* ================================================================
     ACTIVITY 04 — Fill in the blanks
     ================================================================ */

  const BLANKS_ROUNDS = 12;
  let blanksDeck = [];
  let blanksIndex = 0;
  let blanksScore = 0;
  let blanksAnswered = false;

  function initBlanks() {
    blanksDeck = shuffle(SPECIMENS).slice(0, BLANKS_ROUNDS);
    blanksIndex = 0;
    blanksScore = 0;
    document.getElementById("blank-form").hidden = false;
    document.getElementById("blanks-total").textContent = BLANKS_ROUNDS;
    updateBlanksScoreboard();
    renderBlanksRound();
  }

  function updateBlanksScoreboard() {
    document.getElementById("blanks-score").textContent = blanksScore;
    document.getElementById("blanks-round").textContent = Math.min(blanksIndex + 1, BLANKS_ROUNDS);
  }

  function renderBlanksRound() {
    blanksAnswered = false;
    const current = blanksDeck[blanksIndex];
    const sentence = current.example.replace("{blank}", "＿＿＿＿＿＿＿＿");
    document.getElementById("blanks-sentence").textContent = sentence;

    const input = document.getElementById("blank-input");
    input.value = "";
    input.className = "blank-input";
    input.disabled = false;
    input.focus();

    document.getElementById("blanks-feedback").textContent = "";
    document.getElementById("blanks-feedback").className = "feedback-line";
    document.getElementById("blanks-next").disabled = true;
    document.getElementById("blank-submit").disabled = false;
    updateBlanksScoreboard();
  }

  document.getElementById("blank-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (blanksAnswered) return;
    blanksAnswered = true;

    const current = blanksDeck[blanksIndex];
    const input = document.getElementById("blank-input");
    const given = normalize(input.value.replace(/-/g, " "));
    const answer = normalize(current.word.replace(/-/g, " "));

    const feedback = document.getElementById("blanks-feedback");
    input.disabled = true;
    document.getElementById("blank-submit").disabled = true;

    if (given === answer) {
      input.className = "blank-input is-correct";
      blanksScore++;
      feedback.textContent = "Correct!";
      feedback.className = "feedback-line is-correct";
    } else {
      input.className = "blank-input is-wrong";
      feedback.textContent = `Not quite. The correct word was "${current.word}".`;
      feedback.className = "feedback-line is-wrong";
    }
    updateBlanksScoreboard();
    document.getElementById("blanks-next").disabled = false;
  });

  document.getElementById("blanks-next").addEventListener("click", () => {
    blanksIndex++;
    if (blanksIndex >= BLANKS_ROUNDS) {
      finishBlanks();
    } else {
      renderBlanksRound();
    }
  });
  document.getElementById("blanks-restart").addEventListener("click", initBlanks);

  function finishBlanks() {
    document.getElementById("blanks-sentence").textContent =
      `Set complete — ${blanksScore} of ${BLANKS_ROUNDS} correct.`;
    document.getElementById("blank-form").hidden = true;
    document.getElementById("blanks-feedback").textContent = "Press restart for a new set of sentences.";
    document.getElementById("blanks-feedback").className = "feedback-line";
    document.getElementById("blanks-next").disabled = true;
  }

  /* ================================================================
     ACTIVITY 05 — Positive or Negative? (sorting drill)
     ================================================================ */

  let sortDeck = [];
  let sortIndex = 0;
  let sortScore = 0;
  let sortAnswered = false;

  function initSort() {
    sortDeck = shuffle(SPECIMENS); // full pass through all 52
    sortIndex = 0;
    sortScore = 0;
    document.getElementById("sort-total").textContent = sortDeck.length;
    updateSortScoreboard();
    renderSortRound();
  }

  function updateSortScoreboard() {
    document.getElementById("sort-score").textContent = sortScore;
    document.getElementById("sort-round").textContent = Math.min(sortIndex + 1, sortDeck.length);
  }

  function renderSortRound() {
    sortAnswered = false;
    const current = sortDeck[sortIndex];
    document.getElementById("sort-word").textContent = current.word;

    document.querySelectorAll(".sort-btn").forEach((btn) => {
      btn.disabled = false;
      btn.classList.remove("is-correct", "is-wrong");
    });

    document.getElementById("sort-feedback").textContent = "";
    document.getElementById("sort-feedback").className = "feedback-line";
    document.getElementById("sort-next").disabled = true;
    updateSortScoreboard();
  }

  document.querySelectorAll(".sort-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (sortAnswered) return;
      sortAnswered = true;

      const current = sortDeck[sortIndex];
      const choice = btn.dataset.choice;
      const allBtns = document.querySelectorAll(".sort-btn");
      allBtns.forEach((b) => (b.disabled = true));

      const feedback = document.getElementById("sort-feedback");
      if (choice === current.polarity) {
        btn.classList.add("is-correct");
        sortScore++;
        feedback.textContent = "Correct.";
        feedback.className = "feedback-line is-correct";
      } else {
        btn.classList.add("is-wrong");
        feedback.textContent = `Most people would call "${current.word}" a ${POLARITY_LABEL[current.polarity].toLowerCase()} trait.`;
        feedback.className = "feedback-line is-wrong";
        allBtns.forEach((b) => {
          if (b.dataset.choice === current.polarity) b.classList.add("is-correct");
        });
      }
      updateSortScoreboard();
      document.getElementById("sort-next").disabled = false;
    });
  });

  document.getElementById("sort-next").addEventListener("click", () => {
    sortIndex++;
    if (sortIndex >= sortDeck.length) {
      finishSort();
    } else {
      renderSortRound();
    }
  });
  document.getElementById("sort-restart").addEventListener("click", initSort);

  function finishSort() {
    document.getElementById("sort-word").textContent =
      `Full pass complete — ${sortScore} of ${sortDeck.length} correct.`;
    document.querySelectorAll(".sort-btn").forEach((b) => (b.disabled = true));
    document.getElementById("sort-feedback").textContent = "Press restart to shuffle a new pass through all 52 words.";
    document.getElementById("sort-feedback").className = "feedback-line";
    document.getElementById("sort-next").disabled = true;
  }

  /* ================================================================
     INIT
     ================================================================ */

  document.getElementById("specimen-total").textContent = SPECIMENS.length;
  renderSpecimenGrid();
  initMatchGame();
  renderBoothList();
  renderBoothStage();
  initQuiz();
  initBlanks();
  initSort();

})();
