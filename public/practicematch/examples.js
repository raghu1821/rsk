// The keys are the same exercise IDs used by the notebook. Examples stay out of the search index.
const practiceExamples = {
  "bfs/Word relay": {
    question: "Your dictionary contains COLD, CORD, CARD, WARD and WARM. How many turns does the shortest relay from COLD to WARM take?",
    answer: 4,
    explanation: "COLD → CORD → CARD → WARD → WARM takes four turns. All four letter positions differ between the start and finish, so a shorter relay is impossible."
  },
  "bfs/Museum after hours": {
    question: "A museum has two rows of three rooms. You start at the top left and the exit is at the top right. Only the top middle room is blocked. How many moves does the shortest route take?",
    answer: 4,
    explanation: "Go down, right, right and up. The blocked room forces a trip through the lower row."
  },
  "bfs/Message relay": {
    question: "The two-way contacts are Ana–Bo, Ana–Cy, Bo–Dee, Cy–Eli and Eli–Dee. Ana starts with a message at round zero. In which round can Dee first receive it?",
    answer: 2,
    explanation: "Bo and Cy receive the message in round 1. Bo can forward it to Dee in round 2."
  },
  "bfs/Dial lock": {
    question: "Start at 000 and reach 002. Only 001 is jammed. What is the minimum number of dial moves?",
    answer: 4,
    explanation: "One route is 000 → 010 → 011 → 012 → 002. Avoiding 001 requires moving a spare dial out and back, or taking eight steps around the last dial."
  },
  "window/Playlist without repeats": {
    question: "The song history is A, B, A, C, D, B, E. How many songs are in the longest stretch without a repeat?",
    answer: 5,
    explanation: "Starting at the second A gives A, C, D, B, E. Each possible stretch of six songs contains a repeated song."
  },
  "window/Busiest five minutes": {
    question: "Minute-by-minute request counts are 2, 1, 3, 4, 1, 6, 2. What is the largest five-minute total?",
    answer: 16,
    explanation: "The three five-minute totals are 11, 15 and 16. Minutes 3 through 7 give 3 + 4 + 1 + 6 + 2 = 16."
  },
  "window/Snack budget": {
    question: "The stalls charge 2, 1, 3, 2 and 1 in that order. With a budget of 6, what is the largest number of consecutive stalls you can buy from?",
    answer: 3,
    explanation: "The first three cost exactly 6. The two runs of four stalls cost 8 and 7, both over budget."
  },
  "window/Two-colour banner": {
    question: "A banner reads A, B, B, C, C, B, A, where each letter is a colour. How long is its longest piece with at most two colours?",
    answer: 5,
    explanation: "B, B, C, C, B uses two colours. Both six-square pieces include all three colours."
  },
  "capacity/Ferry loading": {
    question: "Crates weigh 3, 2, 2, 4 and 1 in arrival order. What is the smallest capacity that lets you finish in two trips?",
    answer: 7,
    explanation: "Capacity 7 lets you take 3 + 2 + 2, then 4 + 1. With capacity 6, the fullest first trip carries 3 + 2, leaving 7 for the second trip."
  },
  "capacity/Print room": {
    question: "Jobs contain 3, 6 and 7 pages. Each job rounds up separately to a whole minute. What is the lowest integer pages-per-minute rate that finishes in five minutes?",
    answer: 4,
    explanation: "At 4 pages per minute the jobs take 1 + 2 + 2 = 5 minutes. At rate 3 they take 1 + 2 + 3 = 6."
  },
  "capacity/Reading assignments": {
    question: "Two readers must split consecutive chapters of 10, 20, 30 and 40 pages. What is the smallest possible load of the busier reader?",
    answer: 60,
    explanation: "Splitting after chapter 1, 2 or 3 gives maximum loads of 90, 70 or 60 pages respectively."
  },
  "capacity/Workshop deadline": {
    question: "Two machines finish one part every 3 and 5 minutes respectively. They work in parallel. At what whole minute will at least seven parts be ready?",
    answer: 15,
    explanation: "At minute 14 there are 4 + 2 = 6 finished parts. At minute 15 both machines finish another part, taking the total to 8."
  },
  "interval/Festival pass": {
    question: "Talks run from 1–4, 2–3, 3–5, 5–7 and 4–8. What is the largest number of complete talks you can attend?",
    answer: 3,
    explanation: "Take 2–3, 3–5 and 5–7. These are the earliest-finishing compatible talks at each step."
  },
  "interval/Camera bookings": {
    question: "One camera is requested for 0–6, 1–2, 2–3, 3–4 and 4–5. How many requests can you fulfil at most?",
    answer: 4,
    explanation: "The four short bookings fit back to back. The long booking overlaps every short one."
  },
  "interval/Clear the calendar": {
    question: "Appointments run from 1–5, 1–3, 3–4, 4–6 and 5–7. What is the minimum number you must cancel?",
    answer: 2,
    explanation: "Keep 1–3, 3–4 and 4–6. Earliest-finish scheduling keeps three appointments, so two of the five must go."
  },
  "interval/Telescope night": {
    question: "Observation slots are 0–2, 1–4, 2–5, 4–6, 5–7 and 7–9. What is the maximum number of targets you can photograph?",
    answer: 4,
    explanation: "Choose 0–2, 2–5, 5–7 and 7–9. Each begins as soon as the telescope is free."
  },
  "union/Campus cables": {
    question: "Install A–B, B–C, D–E and C–D in that order. After how many installations can building A first communicate with E?",
    answer: 4,
    explanation: "After three installations, A, B and C share one network while D and E share another. The fourth cable joins them."
  },
  "union/Club count": {
    question: "Six students A through F start in separate clubs. Process merges A–B, B–C, A–C and D–E. How many clubs remain?",
    answer: 3,
    explanation: "The remaining clubs are {A, B, C}, {D, E} and {F}. A and C already shared a club when their merge arrived."
  },
  "union/Redundant track": {
    question: "Tracks arrive in the order A–B, B–C, C–A, C–D and A–D. How many connect stations that already had a route between them?",
    answer: 2,
    explanation: "C–A closes the first triangle. By the time A–D arrives, A can already reach D through C."
  },
  "union/Islands at low tide": {
    question: "Expose cells (1,1), (1,3), (1,2), (2,3), (1,1) and (3,1) in that order. How many islands are there at the end?",
    answer: 2,
    explanation: "The first row and (2,3) are one island. Exposing (1,1) again changes nothing. Cell (3,1) is separate."
  },
  "dijkstra/Campus shuttle": {
    question: "Direct rides take 12 minutes from A to C, 4 from A to B and 3 from B to C. How many minutes does the fastest trip from A to C take?",
    answer: 7,
    explanation: "The transfer at B gives 4 + 3 = 7 minutes. The direct ride takes 12."
  },
  "dijkstra/Trail permits": {
    question: "Two-way trail tolls are A–B 6, A–C 2, C–B 1, B–D 3 and C–D 9. Starting at A, what is the cheapest total toll to D?",
    answer: 6,
    explanation: "A → C → B → D costs 2 + 1 + 3 = 6. Going directly from A to B already costs 6 before paying to reach D."
  },
  "dijkstra/Mud map": {
    question: "The grid rows are [0, 9, 1], [2, 2, 2] and [8, 8, 1]. Start at the top left. What is the least energy needed to reach the bottom right?",
    answer: 7,
    explanation: "Go down, right, right and down. Entering those cells costs 2 + 2 + 2 + 1 = 7."
  },
  "dijkstra/Parcel express": {
    question: "Directed flights cost A→C 8, A→B 2, B→C 1, C→D 3, B→D 9 and A→D 12. What is the lowest fee for sending a parcel from A to D?",
    answer: 6,
    explanation: "The route A → B → C → D costs 2 + 1 + 3 = 6. Either two-flight option costs 11."
  },
  "topological/Album credits": {
    question: "A records vocals, B records drums, C mixes and D masters. Give one valid production order.",
    before: ["AC", "BC", "CD"], answer: "ABCD",
    explanation: "Both recordings must precede mixing. Mastering comes after the mix."
  },
  "topological/Museum labels": {
    question: "The curator has labels A, B, C and D. Arrange all four in a valid reading order.",
    before: ["AB", "AC", "CD"], answer: "ACDB",
    explanation: "Read A before B and C. Once C has been read, D is available."
  },
  "topological/Package workshop": {
    question: "Install packages A, B, C, D and E. Give an order that satisfies their dependencies.",
    before: ["AC", "BC", "BD", "CE", "DE"], answer: "BADCE",
    explanation: "A and B unlock C. B also unlocks D. E needs both C and D."
  },
  "topological/Debate programme": {
    question: "Arrange speakers A, B, C and D so every speaking constraint is respected.",
    before: ["DA", "DB", "BC"], answer: "DBCA",
    explanation: "D speaks before A and B. C can speak as soon as B has finished."
  },
  "prefix/Canteen receipts": {
    question: "Sales for days 1 through 6 are 8, 2, 7, 0, 4 and 3. What are the total sales from day 2 through day 5 inclusive?",
    answer: 13,
    explanation: "Sales through day 5 total 21. Subtract the 8 from day 1 to get 13."
  },
  "prefix/Rain ledger": {
    question: "Rainfall on days 1 through 6 is 0, 5, 2, 0, 7 and 3 mm. How many millimetres fell from day 3 through day 6 inclusive?",
    answer: 12,
    explanation: "The total through day 6 is 17 mm and the total through day 2 is 5 mm. Their difference is 12 mm."
  },
  "prefix/Concert lights": {
    question: "Seats 1 through 7 are occupied, vacant, occupied, occupied, vacant, occupied and vacant. How many seats from 2 through 6 inclusive are occupied?",
    answer: 3,
    explanation: "Four seats are occupied through seat 6. Subtract the occupied first seat, leaving seats 3, 4 and 6."
  },
  "prefix/Ledger audit": {
    question: "Five transactions are +12, −5, −8, +4 and −3. What is the signed net change from transaction 2 through transaction 5 inclusive?",
    answer: -12,
    explanation: "The balance change through transaction 5 is zero. Subtract the +12 from transaction 1 to get −12."
  }
};

function checkExample(example, text) {
  const input = text.trim();
  if (example.before) {
    const order = input.toUpperCase().replace(/->|→|[\s,]/g, "");
    const labels = [...example.answer].sort().join("");
    if ([...order].sort().join("") !== labels) {
      return { correct: false, message: "Include each of " + [...labels].join(", ") + " exactly once." };
    }
    for (const [first, second] of example.before) {
      if (order.indexOf(first) > order.indexOf(second)) {
        return { correct: false, message: first + " must come before " + second + ". Try moving one of them." };
      }
    }
    return { correct: true, message: "Correct. Your order satisfies every dependency." };
  }
  const number = input.replace(/^−/, "-");
  if (!/^[+-]?\d+$/.test(number)) return { correct: false, message: "Enter a whole number." };
  if (Number(number) === example.answer) return { correct: true, message: "Correct. " + example.explanation };
  return { correct: false, message: "Try again. You can open the hint or compare your steps with the worked answer." };
}

if (typeof module !== "undefined" && module.exports) module.exports = { practiceExamples, checkExample };
