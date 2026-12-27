
const quotes = [
  {id:1,
  text:"Power of my inner ass cheek will help it run."},
  {id:2,
  text:"Put the knife down I’m not done talking to you."},
  {id:3,
  text:"Nooooooooo don’t take my soa awayyyyy."},
  {id:4,
  text:"Can the lovely toxic Yuri convince you to sleep?"},
  {id:5,
  text:"sacrifice miliastra."},
  {id:6, 
  text:"i thought me and natu going to sleep meant we'd fuh but no."},
  {id:7,
  text:"How is this a normal conversation? We are literally talking about man ink turning acidic"},
  {id:8,
  text:"SAY BYEBYE LOUDER!! SAY YOU LUV US!!"},
  {id:9,
  text:"I blocked my MOM for YOU!"},
  {id:10,
  text:"I LIKE TOXIC RELATIONSHIPS SO WHAT!??"},
  {id:11,
  text:"Get on your knees and beg."},
  {id:12,
  text:"Aaaand the camera shifts to the gay dudes."},
  {id:13,
  text:"I HAVE  A KATANA! ILL SWORD YOU DOWN!!"},
  {id:14,
  text:"Can she draw you as a submissive cat girl?"},
  {id:15,
  text:"i can draw him pregnant."},
  {id:16,
  text:"ill draw catboy mitya in a maid dress."},
  {id:17,
  text:"What if i wanna have infinite kids?"},
  {id:18,
  text:"CRISTMASS THEMED POTATO SALAD?"},
  {id:19,
  text:"But I’m not revealing my sword tho good luck with someone else."},
  {id:20,
  text:"BRO IM CRACKING!"},
  {id:21,
  text:" I fear my laptop keyboard might scadaddle after that many notes."},
  {id:22,
  text:"Who the HELL R U!?"},
  {id:23,
  text:"im perfectly happy with my married life thank you very much"},
  {id:24,
  text:"Shes more hyped up than my MOM when she see's me"},
  {id:25,
  text:"your the mother of my children."},
  {id:26,
  text:"ti xe un mona (your a dumbass)."},
  {id:27,
  text:"two asscheeks together makes a fart."},
  {id:28,
  text:"I MEAN DESTROY SOME D DAMN!"},
  {id:29,
  text:"Welcome home master, would you like a bath? A meal? Rest? Or perhaps... "},
  {id:30,
  text:"VIVA LA FIGAAAAA! (FOR THA PU**YYYYYY!)"},
  {id:31,
  text:"where is the D coming from? —my pants"},
  {id:32, 
  text:"67! NO IT WAS 67! WHY grrr"}
    // Continue until id 32
];


function generateMatches(quoteList) {
    const matches = [];

    for (let i = 0; i < quoteList.length - 1; i += 2) {
        matches.push({
            quote1: quoteList[i],
            quote2: quoteList[i + 1],
            winner: null
        });
    }

    return matches;
}

// ==========================================
// TOURNAMENT VARIABLES
// ==========================================

const firstRound = generateMatches(quotes);

let roundTwoMatches = [];
let roundThreeMatches = [];
let roundFourMatches = [];
let roundFiveMatches = [];
let roundSixMatches = [];

let savedResults = JSON.parse(
    localStorage.getItem("tournamentResults32") || "{}"
);

let roundTwoResults = JSON.parse(
    localStorage.getItem("roundTwoResults") || "{}"
);

let roundThreeResults = JSON.parse(
    localStorage.getItem("roundThreeResults") || "{}"
);

let roundFourResults = JSON.parse(
    localStorage.getItem("roundFourResults") || "{}"
);

let roundFiveResults = JSON.parse(
    localStorage.getItem("roundFiveResults") || "{}"
);

let roundSixResults = JSON.parse(
    localStorage.getItem("roundSixResults") || "{}"
);

// ==========================================
// DASHBOARD
// ==========================================

function updateDashboard() {
    const completed =
        Object.keys(savedResults).length +
        Object.keys(roundTwoResults).length +
        Object.keys(roundThreeResults).length +
        Object.keys(roundFourResults).length +
        Object.keys(roundFiveResults).length +
        Object.keys(roundSixResults).length;

    const remaining = 32 - completed;

    document.getElementById("completed-matches").textContent =
        completed;

    document.getElementById("remaining-matches").textContent =
        remaining;
}

// ==========================================
// CLEAR LATER TOURNAMENT STAGES
// ==========================================

function hidePodium() {
    document.getElementById("podium-section").style.display = "none";
}

function clearRoundTwoOnward() {
    roundTwoResults = {};
    roundThreeResults = {};
    roundFourResults = {};
    roundFiveResults = {};
    roundSixResults = {};

    roundTwoMatches = [];
    roundThreeMatches = [];
    roundFourMatches = [];
    roundFiveMatches = [];
    roundSixMatches = [];

    for (let i = 2; i <= 6; i++) {
        localStorage.removeItem(
            i === 2 ? "roundTwoResults" :
            i === 3 ? "roundThreeResults" :
            i === 4 ? "roundFourResults" :
            i === 5 ? "roundFiveResults" :
            "roundSixResults"
        );
    }

    document.getElementById("round-two-list").innerHTML = "";
    document.getElementById("round-three-list").innerHTML = "";
    document.getElementById("round-four-list").innerHTML = "";
    document.getElementById("round-five-list").innerHTML = "";
    document.getElementById("round-six-list").innerHTML = "";

    hidePodium();
}

function clearRoundThreeOnward() {
    roundThreeResults = {};
    roundFourResults = {};
    roundFiveResults = {};
    roundSixResults = {};

    roundThreeMatches = [];
    roundFourMatches = [];
    roundFiveMatches = [];
    roundSixMatches = [];

    localStorage.removeItem("roundThreeResults");
    localStorage.removeItem("roundFourResults");
    localStorage.removeItem("roundFiveResults");
    localStorage.removeItem("roundSixResults");

    document.getElementById("round-three-list").innerHTML = "";
    document.getElementById("round-four-list").innerHTML = "";
    document.getElementById("round-five-list").innerHTML = "";
    document.getElementById("round-six-list").innerHTML = "";

    hidePodium();
}

function clearRoundFourOnward() {
    roundFourResults = {};
    roundFiveResults = {};
    roundSixResults = {};

    roundFourMatches = [];
    roundFiveMatches = [];
    roundSixMatches = [];

    localStorage.removeItem("roundFourResults");
    localStorage.removeItem("roundFiveResults");
    localStorage.removeItem("roundSixResults");

    document.getElementById("round-four-list").innerHTML = "";
    document.getElementById("round-five-list").innerHTML = "";
    document.getElementById("round-six-list").innerHTML = "";

    hidePodium();
}

function clearFinalsOnward() {
    roundFiveResults = {};
    roundSixResults = {};

    roundFiveMatches = [];
    roundSixMatches = [];

    localStorage.removeItem("roundFiveResults");
    localStorage.removeItem("roundSixResults");

    document.getElementById("round-five-list").innerHTML = "";
    document.getElementById("round-six-list").innerHTML = "";

    hidePodium();
}

// ==========================================
// GENERAL MATCH DISPLAY AND VOTING SYSTEM
// ==========================================

function renderStage(
    matches,
    listId,
    results,
    storageKey,
    heading,
    optionLabel,
    onWinnerChanged,
    onComplete,
    winnerStatus,
    winnerPrefix
) {
    const list = document.getElementById(listId);

    list.innerHTML = "";

    matches.forEach(function(match, index) {
        const card = document.createElement("div");

        card.className = "match-card";

        card.innerHTML = `
            <div class="match-header">
                <h3>${heading(index)}</h3>
                <span>Pending</span>
            </div>

            <p class="winner-display"></p>

            <div class="quote-option">
                <p>${optionLabel(match.quote1)}</p>
                <h4>${match.quote1.text}</h4>
                <button class="winner-button">Vote</button>
            </div>

            <div class="versus">VS</div>

            <div class="quote-option">
                <p>${optionLabel(match.quote2)}</p>
                <h4>${match.quote2.text}</h4>
                <button class="winner-button">Vote</button>
            </div>
        `;

        list.appendChild(card);

        const options = card.querySelectorAll(".quote-option");
        const status = card.querySelector(".match-header span");
        const display = card.querySelector(".winner-display");

        function showWinner(winnerIndex) {
            options.forEach(function(option) {
                option.classList.remove("winner");

                option.querySelector(".winner-button").textContent =
                    "Vote";
            });

            const winner = options[winnerIndex];

            winner.classList.add("winner");

            winner.querySelector(".winner-button").textContent =
                "Voted";

            status.textContent = winnerStatus || "Decided";

            display.textContent =
                (winnerPrefix || "Winner: ") +
                winner.querySelector("h4").textContent;
        }

        function selectWinner(winnerIndex) {
            const previousWinner = results[index];

            // Clear later stages only when a winner changes
            if (
                previousWinner !== undefined &&
                previousWinner !== winnerIndex
            ) {
                onWinnerChanged();
            }

            showWinner(winnerIndex);

            results[index] = winnerIndex;

            localStorage.setItem(
                storageKey,
                JSON.stringify(results)
            );

            updateDashboard();

            // Continue only when every match is decided
            const allDecided = matches.every(function(match, i) {
                return results[i] !== undefined;
            });

            if (allDecided) {
                onComplete();
            }
        }

        // Restore saved vote without changing saved results
        if (results[index] !== undefined) {
            showWinner(results[index]);
        }

        options.forEach(function(option, optionIndex) {
            option.querySelector(".winner-button")
                .addEventListener("click", function() {
                    selectWinner(optionIndex);
                });
        });
    });

    // Continue automatically after restoring all saved votes
    const allDecided = matches.length > 0 &&
        matches.every(function(match, index) {
            return results[index] !== undefined;
        });

    if (allDecided) {
        onComplete();
    }
}

// ==========================================
// STAGE 1: ROUND OF 32
// ==========================================

const matchList = document.getElementById("match-list");

renderStage(
    firstRound,
    "match-list",
    savedResults,
    "tournamentResults32",

    function(index) {
        return "Match " + String(index + 1).padStart(2, "0");
    },

    function(quote) {
        return "QUOTE " + quote.id;
    },

    clearRoundTwoOnward,

    generateRoundTwo,

    "Decided",
    "Winner: "
);

// ==========================================
// STAGE 2: ROUND OF 16
// ==========================================

function generateRoundTwo() {
    const winners = [];

    firstRound.forEach(function(match, index) {
        if (savedResults[index] !== undefined) {
            winners.push(
                match["quote" + (savedResults[index] + 1)]
            );
        }
    });

    if (winners.length !== firstRound.length) {
        return;
    }

    roundTwoMatches = generateMatches(winners);

    renderStage(
        roundTwoMatches,
        "round-two-list",
        roundTwoResults,
        "roundTwoResults",

        function(index) {
            return "Match " + String(index + 1).padStart(2, "0");
        },

        function() {
            return "ADVANCING QUOTE";
        },

        clearRoundThreeOnward,

        generateRoundThree,

        "Decided",
        "Winner: "
    );
}

// ==========================================
// STAGE 3: QUARTER-FINALS
// ==========================================

function generateRoundThree() {
    const winners = [];

    roundTwoMatches.forEach(function(match, index) {
        if (roundTwoResults[index] !== undefined) {
            winners.push(
                match["quote" + (roundTwoResults[index] + 1)]
            );
        }
    });

    if (winners.length !== roundTwoMatches.length) {
        return;
    }

    roundThreeMatches = generateMatches(winners);

    renderStage(
        roundThreeMatches,
        "round-three-list",
        roundThreeResults,
        "roundThreeResults",

        function(index) {
            return "Match " + String(index + 1).padStart(2, "0");
        },

        function() {
            return "ADVANCING QUOTE";
        },

        clearRoundFourOnward,

        generateRoundFour,

        "Decided",
        "Winner: "
    );
}

// ==========================================
// STAGE 4: SEMI-FINALS
// ==========================================

function generateRoundFour() {
    const winners = [];

    roundThreeMatches.forEach(function(match, index) {
        if (roundThreeResults[index] !== undefined) {
            winners.push(
                match["quote" + (roundThreeResults[index] + 1)]
            );
        }
    });

    if (winners.length !== roundThreeMatches.length) {
        return;
    }

    roundFourMatches = generateMatches(winners);

    renderStage(
        roundFourMatches,
        "round-four-list",
        roundFourResults,
        "roundFourResults",

        function(index) {
            return "Match " + String(index + 1).padStart(2, "0");
        },

        function() {
            return "ADVANCING QUOTE";
        },

        clearFinalsOnward,

        function() {
            generateRoundFive();
            generateRoundSix();
        },

        "Decided",
        "Winner: "
    );
}

// ==========================================
// STAGE 5: GRAND FINAL
// ==========================================

function generateRoundFive() {
    const winners = [];

    roundFourMatches.forEach(function(match, index) {
        if (roundFourResults[index] !== undefined) {
            winners.push(
                match["quote" + (roundFourResults[index] + 1)]
            );
        }
    });

    if (winners.length !== roundFourMatches.length) {
        return;
    }

    roundFiveMatches = generateMatches(winners);

    renderStage(
        roundFiveMatches,
        "round-five-list",
        roundFiveResults,
        "roundFiveResults",

        function() {
            return "GRAND FINAL";
        },

        function(quote, index) {
            return index === 0 ? "FINALIST 1" : "FINALIST 2";
        },

        function() {},

        generatePodium,

        "Winner!",
        "QUOTE OF THE YEAR: "
    );
}

// ==========================================
// STAGE 6: BRONZE MATCH
// ==========================================

function generateRoundSix() {
    const losers = [];

    roundFourMatches.forEach(function(match, index) {
        if (roundFourResults[index] !== undefined) {
            const loserIndex =
                roundFourResults[index] === 0 ? 1 : 0;

            losers.push(
                match["quote" + (loserIndex + 1)]
            );
        }
    });

    if (losers.length !== 2) {
        return;
    }

    roundSixMatches = generateMatches(losers);

    renderStage(
        roundSixMatches,
        "round-six-list",
        roundSixResults,
        "roundSixResults",

        function() {
            return "BRONZE MATCH";
        },

        function(quote, index) {
            return index === 0 ?
                "THIRD PLACE FINALIST 1" :
                "THIRD PLACE FINALIST 2";
        },

        function() {},

        generatePodium,

        "Voted",
        "THIRD PLACE: "
    );
}

// ==========================================
// FINAL PODIUM
// ==========================================

function generatePodium() {
    // Make sure both matches have been generated
    if (
        !roundFiveMatches[0] ||
        !roundSixMatches[0]
    ) {
        return;
    }

    // Wait until both final votes are recorded
    if (
        roundFiveResults[0] === undefined ||
        roundSixResults[0] === undefined
    ) {
        return;
    }

    const finalMatch = roundFiveMatches[0];

    const champion = finalMatch[
        "quote" + (roundFiveResults[0] + 1)
    ];

    const runnerUp = finalMatch[
        "quote" + (roundFiveResults[0] === 0 ? 2 : 1)
    ];

    const bronzeMatch = roundSixMatches[0];

    const thirdPlace = bronzeMatch[
        "quote" + (roundSixResults[0] + 1)
    ];

    document.getElementById("first-quote").textContent =
        champion.text;

    document.getElementById("second-quote").textContent =
        runnerUp.text;

    document.getElementById("third-quote").textContent =
        thirdPlace.text;

    document.getElementById("podium-section").style.display =
        "block";
}

// ==========================================
// RESET ENTIRE TOURNAMENT
// ==========================================

function resetTournament() {
    const confirmed = confirm(
        "Your Either testing this for funs or somehow found another use if you want to reset, but feel free to reset if you want!"
    );

    if (!confirmed) {
        return;
    }

    const storageKeys = [
        "tournamentResults32",
        "roundTwoResults",
        "roundThreeResults",
        "roundFourResults",
        "roundFiveResults",
        "roundSixResults"
    ];

    storageKeys.forEach(function(key) {
        localStorage.removeItem(key);
    });

    savedResults = {};
    roundTwoResults = {};
    roundThreeResults = {};
    roundFourResults = {};
    roundFiveResults = {};
    roundSixResults = {};

    roundTwoMatches = [];
    roundThreeMatches = [];
    roundFourMatches = [];
    roundFiveMatches = [];
    roundSixMatches = [];

    hidePodium();

    location.reload();
}

// ==========================================
// INITIAL DASHBOARD
// ==========================================

updateDashboard();
