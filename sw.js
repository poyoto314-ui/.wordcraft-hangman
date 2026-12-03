<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>WordCraft Hangman — Middle School ESL &amp; Vocabulary Lesson</title>
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    body {
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      background-color: #f8fafc;
      color: #0f172a;
    }
    .chalkboard {
      background: radial-gradient(circle at 20% 20%, #1e3a2f 0%, #142820 100%);
      box-shadow: inset 0 0 0 6px #8b5a2b, inset 0 0 24px rgba(0, 0, 0, 0.45);
    }
    .hangman-stroke {
      stroke-dasharray: 200;
      stroke-dashoffset: 0;
      transition: opacity 0.25s ease, transform 0.25s ease;
    }
    .letter-tile {
      transition: transform 0.12s ease, background-color 0.15s ease, border-color 0.15s ease;
    }
    .letter-tile:active:not(:disabled) {
      transform: scale(0.94);
    }
    @keyframes popIn {
      0% { transform: scale(0.8); opacity: 0; }
      70% { transform: scale(1.06); opacity: 1; }
      100% { transform: scale(1); opacity: 1; }
    }
    .pop-in {
      animation: popIn 0.25s ease-out forwards;
    }
  </style>
</head>
<body class="min-h-screen flex flex-col">

  <!-- Top Navigation Bar -->
  <header class="bg-white border-b border-slate-200 sticky top-0 z-30">
    <div class="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
      <div class="flex items-center gap-2.5">
        <div class="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-extrabold text-lg shadow-sm">
          W
        </div>
        <div>
          <h1 class="text-base sm:text-lg font-bold text-slate-900 leading-tight">WordCraft Hangman</h1>
          <p class="text-xs text-slate-500">Grades 6–8 &bull; ESL &amp; Vocabulary Lesson</p>
        </div>
      </div>

      <!-- Mode Tabs -->
      <nav class="flex items-center bg-slate-100 p-1 rounded-xl" aria-label="Lesson sections">
        <button id="tab-lesson" type="button" class="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors">
          1. Lesson &amp; Words
        </button>
        <button id="tab-game" type="button" class="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors">
          2. Hangman Game
        </button>
        <button id="tab-review" type="button" class="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors">
          3. Exit Quiz
        </button>
      </nav>

      <!-- Audio & Mode Controls -->
      <div class="flex items-center gap-2">
        <button id="btn-sound" type="button" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700" title="Toggle sound effects">
          <span id="sound-icon">🔊</span>
          <span id="sound-label">Sound On</span>
        </button>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="flex-1 max-w-6xl w-full mx-auto px-4 py-5">

    <!-- ==================== TAB 1: LESSON & VOCABULARY ==================== -->
    <section id="view-lesson" class="space-y-6 hidden">
      <!-- Lesson Plan Overview Banner -->
      <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span class="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 mb-2">
              Lesson Plan &bull; 35–45 Minutes
            </span>
            <h2 class="text-xl sm:text-2xl font-bold text-slate-900">Daniel’s Scotland Holiday &amp; Costume Party</h2>
            <p class="text-sm text-slate-600 mt-1">
              Students read Daniel’s story, preview key vocabulary in context, compete in Hangman rounds, and complete an exit-ticket spelling check.
            </p>
          </div>
          <button id="btn-start-from-lesson" type="button" class="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm transition-colors">
            Launch Hangman Activity &rarr;
          </button>
        </div>

        <!-- 4-Step Lesson Flow -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4">
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
            <div class="text-xs font-bold uppercase tracking-wide text-emerald-700">Step 1 &bull; 5 min</div>
            <div class="font-semibold text-sm text-slate-900 mt-0.5">Warm-Up Preview</div>
            <p class="text-xs text-slate-600 mt-1">Review the deck cards below. Click to hear pronunciation and read example sentences.</p>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
            <div class="text-xs font-bold uppercase tracking-wide text-emerald-700">Step 2 &bull; 10 min</div>
            <div class="font-semibold text-sm text-slate-900 mt-0.5">Guided Round</div>
            <p class="text-xs text-slate-600 mt-1">Model one Hangman word as a class. Emphasize vowel patterns and root clues.</p>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
            <div class="text-xs font-bold uppercase tracking-wide text-emerald-700">Step 3 &bull; 15 min</div>
            <div class="font-semibold text-sm text-slate-900 mt-0.5">2-Team Challenge</div>
            <p class="text-xs text-slate-600 mt-1">Switch to Team Mode in the game tab. Teams alternate guesses and explain word meanings.</p>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
            <div class="text-xs font-bold uppercase tracking-wide text-emerald-700">Step 4 &bull; 5–10 min</div>
            <div class="font-semibold text-sm text-slate-900 mt-0.5">Exit-Ticket Quiz</div>
            <p class="text-xs text-slate-600 mt-1">Use Tab 3 to test spelling from definitions without letter banks.</p>
          </div>
        </div>
      </div>

      <!-- Reading Passage: Daniel's Scotland Story -->
      <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <span class="text-xs font-bold uppercase tracking-wide text-indigo-600">Reading Text</span>
            <h3 class="text-lg font-bold text-slate-900">A Strange Dinner in Scotland</h3>
          </div>
          <button id="btn-read-story" type="button" class="px-3.5 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700">
            🗣️ Read Story Aloud
          </button>
        </div>
        <div id="story-text" class="text-sm text-slate-700 leading-relaxed space-y-2.5">
          <p>I’m Daniel. Mum, Dad and I were on holiday in <strong class="text-emerald-700">Scotland</strong> last year. We practised many activities like bungee jumping, mountain biking, and white water <strong class="text-emerald-700">rafting</strong>. We went to a lot of places.</p>
          <p>One day, we were looking for a place to eat. We came across a big old building. We looked through the <strong class="text-emerald-700">windowpane</strong> and saw lots of people. They were eating, drinking, and talking so we <strong class="text-emerald-700">realized</strong> it was a <strong class="text-emerald-700">restaurant</strong>.</p>
          <p>However, there was something strange. Men were wearing <strong class="text-emerald-700">breeches</strong> and big hats while women were putting on <strong class="text-emerald-700">petticoats</strong> and dresses from the 18th century. Their hair and faces were also different. It was dinner time, the sun was setting and everything looked scary. We felt a little bit afraid because nobody looked normal.</p>
          <p>But because we were very hungry, we decided to go into the restaurant, which we did with slow steps and eyes looking around. We chose a table and waited for the waiter to order. He came with a big smile on his face saying that we couldn’t have our meal because the restaurant was booked for a <strong class="text-emerald-700">costume</strong> party! It seemed that because we were hungry, we couldn’t <strong class="text-emerald-700">distinguish</strong> the normal from the <strong class="text-emerald-700">abnormal</strong>.</p>
        </div>
        <div class="pt-2 border-t border-slate-100">
          <button id="btn-toggle-comp" type="button" class="text-xs font-semibold text-indigo-600 hover:text-indigo-800">
            Show Quick Comprehension Questions (3) &darr;
          </button>
          <div id="comp-questions" class="hidden mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div class="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100">
              <div class="font-bold text-indigo-950">1. Why did the people look strange?</div>
              <div class="text-indigo-800 mt-1">They were dressed in 18th-century clothes for a costume party.</div>
            </div>
            <div class="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100">
              <div class="font-bold text-indigo-950">2. Why did Daniel’s family go inside anyway?</div>
              <div class="text-indigo-800 mt-1">They were very hungry after their activities.</div>
            </div>
            <div class="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100">
              <div class="font-bold text-indigo-950">3. Why couldn’t they order a meal?</div>
              <div class="text-indigo-800 mt-1">The restaurant was booked for a private costume party.</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Deck Selector & Custom Word Adder -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 class="text-lg font-bold text-slate-900">Active Vocabulary Deck</h3>
          <p class="text-xs text-slate-500">Click any card to flip between the word and its definition/example.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <label for="lesson-deck-select" class="sr-only">Choose vocabulary deck</label>
          <select id="lesson-deck-select" class="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500">
          </select>
          <button id="btn-open-custom-modal" type="button" class="px-3.5 py-2 rounded-xl border border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-sm font-semibold transition-colors">
            + Add Custom Word
          </button>
        </div>
      </div>

      <!-- Vocabulary Cards Grid -->
      <div id="vocab-cards-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      </div>
    </section>

    <!-- ==================== TAB 2: HANGMAN GAME ==================== -->
    <section id="view-game" class="space-y-5">
      <!-- Top Control Strip -->
      <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-2.5">
          <label for="game-deck-select" class="text-xs font-semibold uppercase tracking-wide text-slate-500">Deck:</label>
          <select id="game-deck-select" class="px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500">
          </select>

          <div class="h-5 w-px bg-slate-200 hidden sm:block"></div>

          <!-- Solo vs 2-Team Toggle -->
          <div class="inline-flex rounded-xl bg-slate-100 p-0.5">
            <button id="mode-solo" type="button" class="px-3 py-1 rounded-lg text-xs font-semibold transition-colors">
              Solo Practice
            </button>
            <button id="mode-team" type="button" class="px-3 py-1 rounded-lg text-xs font-semibold transition-colors">
              2-Team Class
            </button>
          </div>
        </div>

        <!-- Scoreboard -->
        <div id="scoreboard" class="flex flex-wrap items-center gap-3 text-sm">
        </div>
      </div>

      <!-- Main Game Stage -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">

        <!-- Left Column: Chalkboard Gallows & Status -->
        <div class="lg:col-span-5 space-y-4">
          <div class="chalkboard rounded-2xl p-5 text-white relative overflow-hidden">
            <div class="flex items-center justify-between text-xs text-emerald-200/90 mb-2">
              <span id="round-counter" class="font-semibold">Word 1 of 8</span>
              <span id="lives-badge" class="px-2.5 py-0.5 rounded-full bg-white/10 font-semibold">6 lives left</span>
            </div>

            <!-- SVG Hangman Drawing -->
            <div class="flex justify-center py-2">
              <svg viewBox="0 0 220 200" class="w-52 h-48 sm:w-60 sm:h-52" aria-label="Hangman figure">
                <!-- Gallows -->
                <line x1="25" y1="185" x2="120" y2="185" stroke="#d1fae5" stroke-width="4" stroke-linecap="round" />
                <line x1="55" y1="185" x2="55" y2="20" stroke="#d1fae5" stroke-width="4" stroke-linecap="round" />
                <line x1="55" y1="20" x2="145" y2="20" stroke="#d1fae5" stroke-width="4" stroke-linecap="round" />
                <line x1="55" y1="50" x2="85" y2="20" stroke="#d1fae5" stroke-width="3.5" stroke-linecap="round" />
                <line x1="145" y1="20" x2="145" y2="42" stroke="#fde68a" stroke-width="3" stroke-linecap="round" />

                <!-- Body Parts (6 mistakes) -->
                <!-- 1: Head -->
                <circle id="part-0" cx="145" cy="58" r="16" fill="none" stroke="#f8fafc" stroke-width="3.5" class="hangman-stroke opacity-0" />
                <!-- 2: Torso -->
                <line id="part-1" x1="145" y1="74" x2="145" y2="122" stroke="#f8fafc" stroke-width="3.5" stroke-linecap="round" class="hangman-stroke opacity-0" />
                <!-- 3: Left Arm -->
                <line id="part-2" x1="145" y1="86" x2="120" y2="108" stroke="#f8fafc" stroke-width="3.5" stroke-linecap="round" class="hangman-stroke opacity-0" />
                <!-- 4: Right Arm -->
                <line id="part-3" x1="145" y1="86" x2="170" y2="108" stroke="#f8fafc" stroke-width="3.5" stroke-linecap="round" class="hangman-stroke opacity-0" />
                <!-- 5: Left Leg -->
                <line id="part-4" x1="145" y1="122" x2="124" y2="156" stroke="#f8fafc" stroke-width="3.5" stroke-linecap="round" class="hangman-stroke opacity-0" />
                <!-- 6: Right Leg -->
                <line id="part-5" x1="145" y1="122" x2="166" y2="156" stroke="#f8fafc" stroke-width="3.5" stroke-linecap="round" class="hangman-stroke opacity-0" />

                <!-- Sad face on loss -->
                <g id="face-lost" class="opacity-0 transition-opacity duration-300">
                  <line x1="138" y1="53" x2="142" y2="57" stroke="#fca5a5" stroke-width="2" stroke-linecap="round" />
                  <line x1="142" y1="53" x2="138" y2="57" stroke="#fca5a5" stroke-width="2" stroke-linecap="round" />
                  <line x1="148" y1="53" x2="152" y2="57" stroke="#fca5a5" stroke-width="2" stroke-linecap="round" />
                  <line x1="152" y1="53" x2="148" y2="57" stroke="#fca5a5" stroke-width="2" stroke-linecap="round" />
                  <path d="M139 66 Q145 61 151 66" fill="none" stroke="#fca5a5" stroke-width="2" stroke-linecap="round" />
                </g>
              </svg>
            </div>

            <!-- Team Turn Indicator -->
            <div id="turn-banner" class="hidden mt-2 text-center py-1.5 px-3 rounded-xl bg-white/10 text-xs font-semibold text-amber-200">
            </div>
          </div>

          <!-- Helper Buttons -->
          <div class="grid grid-cols-2 gap-2.5">
            <button id="btn-hint" type="button" class="px-3.5 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5">
              💡 Show Clue
            </button>
            <button id="btn-reveal-letter" type="button" class="px-3.5 py-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-900 text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5">
              ✨ Reveal Letter (-1 life)
            </button>
          </div>
        </div>

        <!-- Right Column: Word Display, Clue, Keyboard, Post-Round -->
        <div class="lg:col-span-7 space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
            <!-- Category & Part of Speech -->
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span id="word-category-badge" class="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">
                Category
              </span>
              <span id="word-length-badge" class="text-xs font-medium text-slate-500">
                0 letters
              </span>
            </div>

            <!-- Word Letter Slots -->
            <div id="word-slots" class="flex flex-wrap justify-center gap-2 sm:gap-2.5 py-3 min-h-[4.25rem]">
            </div>

            <!-- Clue Box (revealed on demand or after round) -->
            <div id="clue-box" class="hidden rounded-xl bg-amber-50/80 border border-amber-200 p-3.5 text-sm text-amber-950">
              <span class="font-bold">Clue (<span id="clue-pos"></span>):</span>
              <span id="clue-text"></span>
            </div>

            <!-- Round Result & Context Sentence Check -->
            <div id="round-result-box" class="hidden rounded-xl p-4 border space-y-3 pop-in">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 id="result-title" class="font-bold text-base"></h3>
                  <p id="result-subtitle" class="text-xs mt-0.5"></p>
                </div>
                <div class="flex items-center gap-2">
                  <button id="btn-speak-word" type="button" class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700">
                    🗣️ Hear Word
                  </button>
                  <button id="btn-next-word" type="button" class="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-sm">
                    Next Word &rarr;
                  </button>
                </div>
              </div>
              <div class="bg-white/80 rounded-lg p-3 border border-slate-200/80 text-xs sm:text-sm text-slate-700">
                <span class="font-semibold text-slate-900">In Context:</span>
                <span id="result-sentence"></span>
              </div>
            </div>

            <!-- On-Screen Keyboard -->
            <div class="space-y-2 pt-1">
              <div id="keyboard-grid" class="grid grid-cols-7 sm:grid-cols-9 gap-1.5 sm:gap-2">
              </div>
              <p class="text-[11px] text-center text-slate-400">
                Tip: You can also type letters A–Z on your keyboard, and press Enter for the next word.
              </p>
            </div>
          </div>

          <!-- Wrong Guesses Strip -->
          <div class="bg-white rounded-xl border border-slate-200 px-4 py-3 flex items-center justify-between text-xs text-slate-600">
            <span class="font-semibold">Missed Letters:</span>
            <span id="missed-letters-list" class="font-mono font-bold text-rose-600 tracking-widest">None yet</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== TAB 3: EXIT-TICKET QUIZ & REVIEW ==================== -->
    <section id="view-review" class="space-y-6 hidden">
      <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 class="text-xl font-bold text-slate-900">Exit-Ticket Spelling &amp; Meaning Check</h2>
            <p class="text-sm text-slate-600 mt-0.5">
              Type the correct spelling for each clue below, or review the words you played in Hangman.
            </p>
          </div>
          <button id="btn-new-quiz" type="button" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors">
            Reset Quiz
          </button>
        </div>

        <div id="quiz-container" class="mt-5 space-y-4">
        </div>
      </div>

      <!-- Session History -->
      <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
        <h3 class="text-base font-bold text-slate-900 mb-3">Session Log</h3>
        <div id="session-log" class="text-sm text-slate-500">
          No rounds completed yet. Play a round in the Hangman Game tab to see your progress here!
        </div>
      </div>
    </section>

  </main>

  <!-- Custom Word Modal -->
  <div id="custom-modal" class="fixed inset-0 z-50 hidden bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
    <div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-lg font-bold text-slate-900">Add Custom Vocabulary Word</h3>
        <button id="btn-close-modal" type="button" class="text-slate-400 hover:text-slate-600 text-xl leading-none">&times;</button>
      </div>
      <form id="custom-word-form" class="space-y-3">
        <div>
          <label for="cw-word" class="block text-xs font-semibold text-slate-700 mb-1">Word (letters only, 3–16 chars)</label>
          <input id="cw-word" type="text" required minlength="3" maxlength="16" placeholder="e.g., METAPHOR" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-emerald-500" />
        </div>
        <div>
          <label for="cw-pos" class="block text-xs font-semibold text-slate-700 mb-1">Part of Speech</label>
          <select id="cw-pos" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
            <option value="noun">noun</option>
            <option value="verb">verb</option>
            <option value="adjective">adjective</option>
            <option value="adverb">adverb</option>
          </select>
        </div>
        <div>
          <label for="cw-def" class="block text-xs font-semibold text-slate-700 mb-1">Definition / Clue</label>
          <input id="cw-def" type="text" required placeholder="e.g., A figure of speech comparing two unlike things" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
        </div>
        <div>
          <label for="cw-sent" class="block text-xs font-semibold text-slate-700 mb-1">Example Sentence</label>
          <input id="cw-sent" type="text" required placeholder="e.g., The poem used a river as a metaphor for time." class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
        </div>
        <p id="cw-error" class="text-xs text-rose-600 hidden"></p>
        <div class="flex justify-end gap-2 pt-2">
          <button id="btn-cancel-modal" type="button" class="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
          <button type="submit" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold">Add to Custom Deck</button>
        </div>
      </form>
    </div>
  </div>

  <!-- Toast Banner -->
  <div id="toast" class="fixed bottom-4 right-4 z-50 hidden px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-medium shadow-lg"></div>

  <script>
    (function () {
      'use strict';

      // -------------------- CURATED MIDDLE SCHOOL DECKS --------------------
      const DEFAULT_DECKS = {
        scotland: {
          name: "Daniel's Scotland Story",
          words: [
            { word: 'SCOTLAND', pos: 'noun', def: 'A country in the northern part of the UK where Daniel went on holiday.', sent: 'Mum, Dad and I were on holiday in Scotland last year.' },
            { word: 'RAFTING', pos: 'noun', def: 'An outdoor sport of riding a rubber boat down fast-moving river rapids.', sent: 'We practised activities like bungee jumping, mountain biking, and white water rafting.' },
            { word: 'WINDOWPANE', pos: 'noun', def: 'A single sheet of glass set into a window frame.', sent: 'We looked through the windowpane and saw lots of people.' },
            { word: 'REALIZED', pos: 'verb', def: 'Suddenly understood or became clearly aware of something.', sent: 'They were eating, drinking, and talking so we realized it was a restaurant.' },
            { word: 'RESTAURANT', pos: 'noun', def: 'A place where people pay to sit and eat prepared meals.', sent: 'We decided to go into the restaurant because we were very hungry.' },
            { word: 'BREECHES', pos: 'noun', def: 'Short trousers fastened just below the knee, worn in the 18th century.', sent: 'Men were wearing breeches and big hats.' },
            { word: 'PETTICOATS', pos: 'noun', def: 'Layered underskirts worn under historical dresses.', sent: 'Women were putting on petticoats and dresses from the 18th century.' },
            { word: 'COSTUME', pos: 'noun', def: 'Special clothes worn to look like someone from another time or place.', sent: 'The restaurant was booked for a costume party!' },
            { word: 'DISTINGUISH', pos: 'verb', def: 'To recognize or tell the difference between two things.', sent: 'Because we were hungry, we couldn’t distinguish the normal from the abnormal.' },
            { word: 'ABNORMAL', pos: 'adjective', def: 'Unusual or different from what is normal or expected.', sent: 'Everything looked scary and abnormal at sunset.' }
          ]
        },
        academic: {
          name: 'Academic & Essay Verbs',
          words: [
            { word: 'ANALYZE', pos: 'verb', def: 'To examine something carefully in detail to understand or explain it.', sent: 'We will analyze the main character’s choices in Chapter 4.' },
            { word: 'EVIDENCE', pos: 'noun', def: 'Facts, quotes, or details that prove something is true.', sent: 'Use text evidence to support your argument in the paragraph.' },
            { word: 'CONTRAST', pos: 'verb', def: 'To compare two things in order to show how they are different.', sent: 'The essay asks us to contrast life in the city with life on a farm.' },
            { word: 'PERSUADE', pos: 'verb', def: 'To convince someone to agree with an idea or take action.', sent: 'Her speech used strong reasons to persuade the class to recycle.' },
            { word: 'SUMMARIZE', pos: 'verb', def: 'To briefly state the main points of a longer text.', sent: 'Summarize the article in three clear sentences.' },
            { word: 'EVALUATE', pos: 'verb', def: 'To judge the quality, value, or importance of something.', sent: 'Readers should evaluate whether a website is a reliable source.' },
            { word: 'INTERPRET', pos: 'verb', def: 'To explain the meaning of information, words, or actions.', sent: 'How do you interpret the ending of the short story?' },
            { word: 'HYPOTHESIS', pos: 'noun', def: 'A testable idea or educated guess that explains an observation.', sent: 'Before the experiment, write down your hypothesis.' }
          ]
        },
        science: {
          name: 'Science & Earth',
          words: [
            { word: 'ECOSYSTEM', pos: 'noun', def: 'A community of living things interacting with their environment.', sent: 'A coral reef is a delicate ocean ecosystem.' },
            { word: 'ATMOSPHERE', pos: 'noun', def: 'The layer of gases surrounding Earth or another planet.', sent: 'Earth’s atmosphere protects us from harmful solar radiation.' },
            { word: 'GRAVITY', pos: 'noun', def: 'The invisible force that pulls objects toward each other.', sent: 'Gravity keeps the Moon in orbit around Earth.' },
            { word: 'MOLECULE', pos: 'noun', def: 'Two or more atoms bonded together.', sent: 'A water molecule is made of two hydrogen atoms and one oxygen atom.' },
            { word: 'MIGRATION', pos: 'noun', def: 'The seasonal movement of animals from one region to another.', sent: 'Monarch butterflies complete an amazing migration every autumn.' },
            { word: 'RENEWABLE', pos: 'adjective', def: 'Able to be replaced naturally in a short time, like solar or wind power.', sent: 'Wind turbines produce renewable energy without burning fuel.' },
            { word: 'VOLCANO', pos: 'noun', def: 'An opening in Earth’s crust where molten rock and gas can erupt.', sent: 'Ash from the volcano traveled miles across the sky.' },
            { word: 'HABITAT', pos: 'noun', def: 'The natural home or environment of a plant or animal.', sent: 'Wetlands provide an important habitat for frogs and birds.' }
          ]
        },
        character: {
          name: 'Character Traits & Adjectives',
          words: [
            { word: 'RESILIENT', pos: 'adjective', def: 'Able to recover quickly from difficulties or setbacks.', sent: 'The resilient team kept practicing even after losing their first match.' },
            { word: 'CURIOUS', pos: 'adjective', def: 'Eager to learn, explore, or ask questions.', sent: 'Curious students often discover new ways to solve a puzzle.' },
            { word: 'GENEROUS', pos: 'adjective', def: 'Willing to give or share freely with others.', sent: 'It was generous of Sam to share his notes with a classmate.' },
            { word: 'AMBITIOUS', pos: 'adjective', def: 'Having a strong desire to achieve big goals.', sent: 'Her ambitious plan was to read fifty books this school year.' },
            { word: 'COURAGEOUS', pos: 'adjective', def: 'Brave enough to face fear, danger, or difficulty.', sent: 'Speaking in front of the whole school was a courageous step.' },
            { word: 'OPTIMISTIC', pos: 'adjective', def: 'Hopeful and confident about what will happen in the future.', sent: 'Even with rain clouds outside, he stayed optimistic about the picnic.' },
            { word: 'RELIABLE', pos: 'adjective', def: 'Consistent and trustworthy; someone you can count on.', sent: 'Maya is a reliable partner who always finishes her part on time.' },
            { word: 'PERSISTENT', pos: 'adjective', def: 'Continuing firmly even when something is hard.', sent: 'With persistent effort, her pronunciation improved every week.' }
          ]
        },
        tech: {
          name: 'Technology & Digital Life',
          words: [
            { word: 'ALGORITHM', pos: 'noun', def: 'A step-by-step set of rules a computer follows to solve a problem.', sent: 'The search engine uses an algorithm to rank helpful pages.' },
            { word: 'DIGITAL', pos: 'adjective', def: 'Stored or sent as electronic data, usually as numbers.', sent: 'Our library offers both printed books and digital audiobooks.' },
            { word: 'PRIVACY', pos: 'noun', def: 'Keeping your personal information safe from others.', sent: 'Check your privacy settings before sharing photos online.' },
            { word: 'BROADCAST', pos: 'verb', def: 'To send out a program or signal by radio, TV, or the internet.', sent: 'The school club will broadcast the morning announcements live.' },
            { word: 'INNOVATION', pos: 'noun', def: 'A new idea, method, or invention that improves something.', sent: 'Battery innovation has helped electric bikes travel farther.' },
            { word: 'STREAMING', pos: 'noun', def: 'Watching or listening to media live over the internet without downloading.', sent: 'Streaming music is convenient when you have a steady connection.' },
            { word: 'BANDWIDTH', pos: 'noun', def: 'The amount of data that can travel over an internet connection at once.', sent: 'Video calls need more bandwidth than sending a short text.' },
            { word: 'FIREWALL', pos: 'noun', def: 'A security system that blocks unwanted access to a computer network.', sent: 'The school’s firewall helps keep harmful websites out.' }
          ]
        },
        custom: {
          name: 'Custom Class List',
          words: [
            { word: 'METAPHOR', pos: 'noun', def: 'A comparison between two unlike things without using "like" or "as".', sent: 'Saying "the classroom was a zoo" is a classic metaphor.' },
            { word: 'SYNONYM', pos: 'noun', def: 'A word that has the same or nearly the same meaning as another word.', sent: '"Joyful" is a synonym for "happy".' },
            { word: 'ANTONYM', pos: 'noun', def: 'A word that means the opposite of another word.', sent: '"Ancient" is an antonym for "modern".' }
          ]
        }
      };

      // -------------------- STATE --------------------
      const MAX_LIVES = 6;
      const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

      const state = {
        activeTab: 'lesson', // 'lesson' | 'game' | 'review'
        decks: loadDecks(),
        deckKey: 'scotland',
        wordIndex: 0,
        mode: 'solo', // 'solo' | 'team'
        soundEnabled: true,
        guessed: new Set(),
        mistakes: 0,
        clueShown: false,
        roundStatus: 'playing', // 'playing' | 'won' | 'lost'
        soloScore: 0,
        soloStreak: 0,
        teamTurn: 0, // 0 = Team A, 1 = Team B
        teamScores: [0, 0],
        sessionLog: [],
        quizInputs: {},
        quizChecked: false
      };

      function loadDecks() {
        const cloned = JSON.parse(JSON.stringify(DEFAULT_DECKS));
        try {
          const savedCustom = localStorage.getItem('wordcraft_custom_words');
          if (savedCustom) {
            const parsed = JSON.parse(savedCustom);
            if (Array.isArray(parsed) && parsed.length > 0) {
              cloned.custom.words = parsed;
            }
          }
        } catch (e) {
          // Ignore storage errors in restricted environments
        }
        return cloned;
      }

      function saveCustomDeck() {
        try {
          localStorage.setItem('wordcraft_custom_words', JSON.stringify(state.decks.custom.words));
        } catch (e) {
          // Ignore storage errors
        }
      }

      // -------------------- AUDIO (WEB AUDIO API) --------------------
      let audioCtx = null;
      function getAudioCtx() {
        if (!state.soundEnabled) return null;
        if (!audioCtx) {
          const Ctx = window.AudioContext || window.webkitAudioContext;
          if (Ctx) audioCtx = new Ctx();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
        return audioCtx;
      }

      function playTone(freq, duration, type = 'sine', gainVal = 0.08, delay = 0) {
        const ctx = getAudioCtx();
        if (!ctx) return;
        const now = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(gainVal, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration);
      }

      function playSound(kind) {
        if (!state.soundEnabled) return;
        if (kind === 'correct') {
          playTone(523.25, 0.12, 'triangle', 0.1);
          playTone(659.25, 0.16, 'triangle', 0.09, 0.07);
        } else if (kind === 'wrong') {
          playTone(220, 0.18, 'sawtooth', 0.06);
          playTone(185, 0.22, 'sawtooth', 0.05, 0.1);
        } else if (kind === 'win') {
          playTone(523.25, 0.12, 'triangle', 0.1, 0);
          playTone(659.25, 0.12, 'triangle', 0.1, 0.1);
          playTone(783.99, 0.14, 'triangle', 0.1, 0.2);
          playTone(1046.5, 0.3, 'triangle', 0.11, 0.32);
        } else if (kind === 'lose') {
          playTone(330, 0.2, 'sine', 0.08, 0);
          playTone(293.66, 0.2, 'sine', 0.08, 0.18);
          playTone(246.94, 0.35, 'sine', 0.08, 0.36);
        }
      }

      // -------------------- HELPERS --------------------
      function currentDeck() {
        return state.decks[state.deckKey] || state.decks.academic;
      }

      function currentWordObj() {
        const words = currentDeck().words;
        return words[state.wordIndex % words.length];
      }

      function showToast(msg) {
        const el = document.getElementById('toast');
        el.textContent = msg;
        el.classList.remove('hidden');
        clearTimeout(el._timer);
        el._timer = setTimeout(() => el.classList.add('hidden'), 2600);
      }

      function speakWord(text) {
        if (!('speechSynthesis' in window)) {
          showToast('Speech synthesis is not supported in this browser.');
          return;
        }
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text.toLowerCase());
        utter.lang = 'en-US';
        utter.rate = 0.9;
        window.speechSynthesis.speak(utter);
      }

      // -------------------- GAME LOGIC --------------------
      function startRound(newIndex = state.wordIndex) {
        const words = currentDeck().words;
        state.wordIndex = ((newIndex % words.length) + words.length) % words.length;
        state.guessed = new Set();
        state.mistakes = 0;
        state.clueShown = false;
        state.roundStatus = 'playing';
        renderAll();
      }

      function guessLetter(letter) {
        if (state.roundStatus !== 'playing') return;
        letter = letter.toUpperCase();
        if (state.guessed.has(letter)) return;

        state.guessed.add(letter);
        const word = currentWordObj().word;

        if (word.includes(letter)) {
          playSound('correct');
          if (state.mode === 'solo') state.soloScore += 10;
          else state.teamScores[state.teamTurn] += 10;

          const allRevealed = word.split('').every((ch) => state.guessed.has(ch));
          if (allRevealed) {
            finishRound('won');
            return;
          }
        } else {
          state.mistakes += 1;
          playSound('wrong');
          if (state.mistakes >= MAX_LIVES) {
            finishRound('lost');
            return;
          }
          if (state.mode === 'team') {
            state.teamTurn = state.teamTurn === 0 ? 1 : 0;
          }
        }
        renderGame();
      }

      function finishRound(outcome) {
        state.roundStatus = outcome;
        const item = currentWordObj();

        if (outcome === 'won') {
          playSound('win');
          if (state.mode === 'solo') {
            state.soloStreak += 1;
            state.soloScore += 50;
          } else {
            state.teamScores[state.teamTurn] += 50;
          }
          if (typeof confetti === 'function') {
            confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
          }
        } else {
          playSound('lose');
          if (state.mode === 'solo') {
            state.soloStreak = 0;
          } else {
            state.teamTurn = state.teamTurn === 0 ? 1 : 0;
          }
        }

        state.sessionLog.unshift({
          word: item.word,
          deck: currentDeck().name,
          outcome,
          mistakes: state.mistakes
        });

        renderGame();
        renderReview();
      }

      function revealHintLetter() {
        if (state.roundStatus !== 'playing') return;
        const word = currentWordObj().word;
        const unguessed = word.split('').filter((ch) => !state.guessed.has(ch));
        if (unguessed.length === 0) return;

        if (state.mistakes >= MAX_LIVES - 1) {
          showToast('Too few lives left to trade for a letter!');
          return;
        }
        const pick = unguessed[Math.floor(Math.random() * unguessed.length)];
        state.mistakes += 1;
        state.guessed.add(pick);
        playSound('correct');

        const allRevealed = word.split('').every((ch) => state.guessed.has(ch));
        if (allRevealed) {
          finishRound('won');
        } else {
          renderGame();
        }
      }

      // -------------------- RENDERING --------------------
      function populateDeckSelects() {
        const selects = [
          document.getElementById('lesson-deck-select'),
          document.getElementById('game-deck-select')
        ];
        selects.forEach((sel) => {
          sel.innerHTML = '';
          Object.entries(state.decks).forEach(([key, deck]) => {
            const opt = document.createElement('option');
            opt.value = key;
            opt.textContent = `${deck.name} (${deck.words.length})`;
            if (key === state.deckKey) opt.selected = true;
            sel.appendChild(opt);
          });
        });
      }

      function renderTabs() {
        const tabs = {
          lesson: [document.getElementById('tab-lesson'), document.getElementById('view-lesson')],
          game: [document.getElementById('tab-game'), document.getElementById('view-game')],
          review: [document.getElementById('tab-review'), document.getElementById('view-review')]
        };
        Object.entries(tabs).forEach(([key, [btn, view]]) => {
          const active = state.activeTab === key;
          btn.className = active
            ? 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-white text-emerald-700 shadow-xs transition-colors'
            : 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors';
          view.classList.toggle('hidden', !active);
        });
      }

      function renderLesson() {
        const grid = document.getElementById('vocab-cards-grid');
        grid.innerHTML = '';
        currentDeck().words.forEach((item) => {
          const card = document.createElement('div');
          card.className = 'bg-white rounded-2xl border border-slate-200 p-4 shadow-xs hover:border-emerald-300 transition-all cursor-pointer flex flex-col justify-between min-h-[155px]';
          card.dataset.flipped = 'false';

          const renderCardFace = () => {
            const flipped = card.dataset.flipped === 'true';
            if (!flipped) {
              card.innerHTML = `
                <div class="flex items-start justify-between gap-2">
                  <span class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[11px] font-semibold uppercase">${item.pos}</span>
                  <button type="button" class="speak-card-btn text-slate-400 hover:text-emerald-600 text-sm" title="Hear pronunciation">🔊</button>
                </div>
                <div class="my-3 text-center">
                  <div class="text-lg font-extrabold tracking-wide text-slate-900">${item.word}</div>
                  <div class="text-xs text-slate-400 mt-1">Click card for definition</div>
                </div>
                <div class="text-[11px] text-slate-400 text-right">${item.word.length} letters</div>
              `;
            } else {
              card.innerHTML = `
                <div class="flex items-center justify-between gap-2 mb-1">
                  <span class="font-bold text-xs text-emerald-700">${item.word}</span>
                  <span class="text-[11px] text-slate-400">Click to flip</span>
                </div>
                <p class="text-xs text-slate-700 leading-relaxed">${item.def}</p>
                <p class="text-[11px] text-slate-500 italic mt-2 border-t border-slate-100 pt-2">"${item.sent}"</p>
              `;
            }
            const speakBtn = card.querySelector('.speak-card-btn');
            if (speakBtn) {
              speakBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                speakWord(item.word);
              });
            }
          };

          card.addEventListener('click', () => {
            card.dataset.flipped = card.dataset.flipped === 'true' ? 'false' : 'true';
            renderCardFace();
          });

          renderCardFace();
          grid.appendChild(card);
        });
      }

      function renderGame() {
        const deck = currentDeck();
        const item = currentWordObj();
        const word = item.word;

        // Mode buttons
        const soloBtn = document.getElementById('mode-solo');
        const teamBtn = document.getElementById('mode-team');
        soloBtn.className = state.mode === 'solo'
          ? 'px-3 py-1 rounded-lg text-xs font-semibold bg-white text-emerald-700 shadow-xs'
          : 'px-3 py-1 rounded-lg text-xs font-semibold text-slate-600';
        teamBtn.className = state.mode === 'team'
          ? 'px-3 py-1 rounded-lg text-xs font-semibold bg-white text-emerald-700 shadow-xs'
          : 'px-3 py-1 rounded-lg text-xs font-semibold text-slate-600';

        // Scoreboard
        const scoreboard = document.getElementById('scoreboard');
        if (state.mode === 'solo') {
          scoreboard.innerHTML = `
            <span class="px-3 py-1 rounded-xl bg-emerald-50 text-emerald-800 font-semibold text-xs">Score: ${state.soloScore}</span>
            <span class="px-3 py-1 rounded-xl bg-amber-50 text-amber-800 font-semibold text-xs">Streak: ${state.soloStreak} 🔥</span>
          `;
        } else {
          scoreboard.innerHTML = `
            <span class="px-3 py-1 rounded-xl text-xs font-semibold ${state.teamTurn === 0 ? 'bg-emerald-600 text-white ring-2 ring-emerald-200' : 'bg-slate-100 text-slate-700'}">
              Team A: ${state.teamScores[0]}
            </span>
            <span class="px-3 py-1 rounded-xl text-xs font-semibold ${state.teamTurn === 1 ? 'bg-indigo-600 text-white ring-2 ring-indigo-200' : 'bg-slate-100 text-slate-700'}">
              Team B: ${state.teamScores[1]}
            </span>
          `;
        }

        // Turn banner
        const turnBanner = document.getElementById('turn-banner');
        if (state.mode === 'team' && state.roundStatus === 'playing') {
          turnBanner.classList.remove('hidden');
          turnBanner.textContent = state.teamTurn === 0 ? 'Active Turn: Team A' : 'Active Turn: Team B';
        } else {
          turnBanner.classList.add('hidden');
        }

        // Chalkboard counters & SVG parts
        document.getElementById('round-counter').textContent = `Word ${state.wordIndex + 1} of ${deck.words.length}`;
        const remaining = MAX_LIVES - state.mistakes;
        document.getElementById('lives-badge').textContent = `${remaining} ${remaining === 1 ? 'life' : 'lives'} left`;

        for (let i = 0; i < MAX_LIVES; i++) {
          const part = document.getElementById(`part-${i}`);
          if (part) {
            part.classList.toggle('opacity-0', i >= state.mistakes);
            part.classList.toggle('opacity-100', i < state.mistakes);
          }
        }
        document.getElementById('face-lost').classList.toggle('opacity-0', state.roundStatus !== 'lost');

        // Category & length
        document.getElementById('word-category-badge').textContent = `${deck.name} • ${item.pos}`;
        document.getElementById('word-length-badge').textContent = `${word.length} letters`;

        // Word slots
        const slots = document.getElementById('word-slots');
        slots.innerHTML = '';
        word.split('').forEach((ch) => {
          const revealed = state.guessed.has(ch) || state.roundStatus !== 'playing';
          const missedReveal = !state.guessed.has(ch) && state.roundStatus === 'lost';
          const box = document.createElement('div');
          box.className = `w-9 h-11 sm:w-11 sm:h-13 rounded-xl border-b-4 flex items-center justify-center text-xl sm:text-2xl font-extrabold tracking-wide ${
            missedReveal
              ? 'bg-rose-50 border-rose-400 text-rose-600'
              : revealed
              ? 'bg-emerald-50 border-emerald-500 text-slate-900'
              : 'bg-slate-100 border-slate-300 text-transparent'
          }`;
          box.textContent = revealed ? ch : '_';
          slots.appendChild(box);
        });

        // Clue box
        const clueBox = document.getElementById('clue-box');
        clueBox.classList.toggle('hidden', !state.clueShown);
        document.getElementById('clue-pos').textContent = item.pos;
        document.getElementById('clue-text').textContent = item.def;

        // Helper buttons
        const isPlaying = state.roundStatus === 'playing';
        document.getElementById('btn-hint').disabled = !isPlaying || state.clueShown;
        document.getElementById('btn-hint').classList.toggle('opacity-50', !isPlaying || state.clueShown);
        document.getElementById('btn-reveal-letter').disabled = !isPlaying;
        document.getElementById('btn-reveal-letter').classList.toggle('opacity-50', !isPlaying);

        // Round result box
        const resBox = document.getElementById('round-result-box');
        if (state.roundStatus === 'playing') {
          resBox.classList.add('hidden');
        } else {
          resBox.classList.remove('hidden');
          const won = state.roundStatus === 'won';
          resBox.className = won
            ? 'rounded-xl p-4 border space-y-3 pop-in bg-emerald-50 border-emerald-200 text-emerald-950'
            : 'rounded-xl p-4 border space-y-3 pop-in bg-rose-50 border-rose-200 text-rose-950';
          document.getElementById('result-title').textContent = won
            ? `Nice job! "${word}" solved!`
            : `Out of lives! The word was "${word}".`;
          document.getElementById('result-subtitle').textContent = `${item.pos} — ${item.def}`;
          document.getElementById('result-sentence').textContent = item.sent;
        }

        // Keyboard
        const kb = document.getElementById('keyboard-grid');
        kb.innerHTML = '';
        ALPHABET.forEach((letter) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.textContent = letter;
          const used = state.guessed.has(letter);
          const isHit = used && word.includes(letter);
          const isMiss = used && !word.includes(letter);

          btn.disabled = used || !isPlaying;
          btn.className = `letter-tile py-2.5 rounded-xl text-sm font-bold border ${
            isHit
              ? 'bg-emerald-600 border-emerald-600 text-white'
              : isMiss
              ? 'bg-slate-100 border-slate-200 text-slate-400 line-through'
              : !isPlaying
              ? 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed'
              : 'bg-white border-slate-300 text-slate-800 hover:bg-emerald-50 hover:border-emerald-400 cursor-pointer shadow-2xs'
          }`;
          btn.addEventListener('click', () => guessLetter(letter));
          kb.appendChild(btn);
        });

        // Missed letters strip
        const misses = Array.from(state.guessed).filter((ch) => !word.includes(ch));
        document.getElementById('missed-letters-list').textContent = misses.length ? misses.join(' ') : 'None yet';
      }

      function renderReview() {
        // Quiz items (4 words from active deck)
        const quizEl = document.getElementById('quiz-container');
        const words = currentDeck().words.slice(0, 4);
        quizEl.innerHTML = '';

        words.forEach((item, idx) => {
          const val = state.quizInputs[item.word] || '';
          const isCorrect = state.quizChecked && val.trim().toUpperCase() === item.word;
          const isWrong = state.quizChecked && val.trim().toUpperCase() !== item.word;

          const row = document.createElement('div');
          row.className = 'p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3';
          row.innerHTML = `
            <div class="space-y-1">
              <div class="text-xs font-bold uppercase text-emerald-700">Question ${idx + 1} &bull; ${item.pos}</div>
              <div class="text-sm text-slate-800">${item.def}</div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <input type="text" data-word="${item.word}" value="${val}" placeholder="Type spelling..." class="quiz-input px-3 py-1.5 rounded-lg border text-sm uppercase font-semibold w-40 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                isCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-800' : isWrong ? 'border-rose-400 bg-rose-50 text-rose-800' : 'border-slate-300 bg-white'
              }" />
              ${isCorrect ? '<span class="text-emerald-600 font-bold text-sm">✓</span>' : ''}
              ${isWrong ? `<span class="text-rose-600 font-semibold text-xs">${item.word}</span>` : ''}
            </div>
          `;
          quizEl.appendChild(row);
        });

        const checkWrap = document.createElement('div');
        checkWrap.className = 'flex items-center justify-between pt-2';
        const scoreCount = words.filter((w) => (state.quizInputs[w.word] || '').trim().toUpperCase() === w.word).length;
        checkWrap.innerHTML = `
          <div class="text-sm font-semibold text-slate-700">
            ${state.quizChecked ? `Quiz Score: ${scoreCount} / ${words.length}` : 'Fill in all 4 words, then check your answers.'}
          </div>
          <button id="btn-check-quiz" type="button" class="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors">
            Check Answers
          </button>
        `;
        quizEl.appendChild(checkWrap);

        quizEl.querySelectorAll('.quiz-input').forEach((inp) => {
          inp.addEventListener('input', (e) => {
            state.quizInputs[e.target.dataset.word] = e.target.value;
          });
        });

        document.getElementById('btn-check-quiz').addEventListener('click', () => {
          state.quizChecked = true;
          playSound('correct');
          renderReview();
        });

        // Session log
        const logEl = document.getElementById('session-log');
        if (state.sessionLog.length === 0) {
          logEl.textContent = 'No rounds completed yet. Play a round in the Hangman Game tab to see your progress here!';
        } else {
          logEl.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">${state.sessionLog.map((entry) => `
            <div class="p-3 rounded-xl border ${entry.outcome === 'won' ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'} flex items-center justify-between">
              <div>
                <div class="font-bold text-slate-900">${entry.word}</div>
                <div class="text-xs text-slate-500">${entry.deck} &bull; ${entry.mistakes} misses</div>
              </div>
              <span class="text-xs font-bold px-2 py-0.5 rounded-full ${entry.outcome === 'won' ? 'bg-emerald-200 text-emerald-900' : 'bg-rose-200 text-rose-900'}">
                ${entry.outcome === 'won' ? 'Solved' : 'Missed'}
              </span>
            </div>
          `).join('')}</div>`;
        }
      }

      function renderAll() {
        populateDeckSelects();
        renderTabs();
        renderLesson();
        renderGame();
        renderReview();
      }

      // -------------------- EVENT LISTENERS --------------------
      document.getElementById('tab-lesson').addEventListener('click', () => {
        state.activeTab = 'lesson';
        renderTabs();
      });
      document.getElementById('tab-game').addEventListener('click', () => {
        state.activeTab = 'game';
        renderTabs();
      });
      document.getElementById('tab-review').addEventListener('click', () => {
        state.activeTab = 'review';
        renderTabs();
      });
      document.getElementById('btn-start-from-lesson').addEventListener('click', () => {
        state.activeTab = 'game';
        renderTabs();
      });
      document.getElementById('btn-read-story').addEventListener('click', () => {
        const storyEl = document.getElementById('story-text');
        if (storyEl) speakWord(storyEl.innerText);
      });
      document.getElementById('btn-toggle-comp').addEventListener('click', () => {
        const box = document.getElementById('comp-questions');
        const btn = document.getElementById('btn-toggle-comp');
        const hidden = box.classList.toggle('hidden');
        btn.innerHTML = hidden
          ? 'Show Quick Comprehension Questions (3) &darr;'
          : 'Hide Comprehension Questions &uarr;';
      });

      document.getElementById('btn-sound').addEventListener('click', () => {
        state.soundEnabled = !state.soundEnabled;
        document.getElementById('sound-icon').textContent = state.soundEnabled ? '🔊' : '🔇';
        document.getElementById('sound-label').textContent = state.soundEnabled ? 'Sound On' : 'Muted';
      });

      function onDeckChange(newKey) {
        state.deckKey = newKey;
        state.quizInputs = {};
        state.quizChecked = false;
        startRound(0);
      }

      document.getElementById('lesson-deck-select').addEventListener('change', (e) => onDeckChange(e.target.value));
      document.getElementById('game-deck-select').addEventListener('change', (e) => onDeckChange(e.target.value));

      document.getElementById('mode-solo').addEventListener('click', () => {
        state.mode = 'solo';
        renderGame();
      });
      document.getElementById('mode-team').addEventListener('click', () => {
        state.mode = 'team';
        renderGame();
      });

      document.getElementById('btn-hint').addEventListener('click', () => {
        state.clueShown = true;
        renderGame();
      });
      document.getElementById('btn-reveal-letter').addEventListener('click', revealHintLetter);
      document.getElementById('btn-speak-word').addEventListener('click', () => speakWord(currentWordObj().word));
      document.getElementById('btn-next-word').addEventListener('click', () => startRound(state.wordIndex + 1));

      document.getElementById('btn-new-quiz').addEventListener('click', () => {
        state.quizInputs = {};
        state.quizChecked = false;
        renderReview();
      });

      // Custom Word Modal
      const modal = document.getElementById('custom-modal');
      const closeModal = () => modal.classList.add('hidden');
      document.getElementById('btn-open-custom-modal').addEventListener('click', () => {
        document.getElementById('cw-error').classList.add('hidden');
        modal.classList.remove('hidden');
      });
      document.getElementById('btn-close-modal').addEventListener('click', closeModal);
      document.getElementById('btn-cancel-modal').addEventListener('click', closeModal);

      document.getElementById('custom-word-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const rawWord = document.getElementById('cw-word').value.trim().toUpperCase();
        const pos = document.getElementById('cw-pos').value;
        const def = document.getElementById('cw-def').value.trim();
        const sent = document.getElementById('cw-sent').value.trim();
        const errEl = document.getElementById('cw-error');

        if (!/^[A-Z]{3,16}$/.test(rawWord)) {
          errEl.textContent = 'Please enter 3–16 English letters only (no spaces or numbers).';
          errEl.classList.remove('hidden');
          return;
        }

        state.decks.custom.words.push({ word: rawWord, pos, def, sent });
        saveCustomDeck();
        state.deckKey = 'custom';
        e.target.reset();
        closeModal();
        startRound(state.decks.custom.words.length - 1);
        showToast(`Added "${rawWord}" to Custom Class List!`);
      });

      // Physical Keyboard Support
      window.addEventListener('keydown', (e) => {
        if (state.activeTab !== 'game') return;
        if (!modal.classList.contains('hidden')) return;
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return;

        if (e.key === 'Enter' && state.roundStatus !== 'playing') {
          startRound(state.wordIndex + 1);
          return;
        }
        if (/^[a-zA-Z]$/.test(e.key) && state.roundStatus === 'playing') {
          guessLetter(e.key.toUpperCase());
        }
      });

      // Init
      renderAll();
    })();
  </script>
</body>
</html>
