// Each entry is an original exercise. The matcher reads titles and prompts.
// Hints and technique explanations are only displayed on request.
const practiceTechniques = [
  {
    id: "bfs",
    name: "Breadth-first search",
    connection: "Treat each state as a node and each allowed move as an edge. When every move costs one step, exploring one layer at a time finds the shortest route.",
    cues: [
      "minimum number of moves from a starting state to a target when every move has the same cost",
      "shortest path through an unweighted graph using a queue breadth first search BFS",
      "fewest hops through a network of neighbors or levels from a source",
      "grid maze walls obstacles four directions shortest route between two cells",
      "transform a string one letter at a time with the fewest changes"
    ],
    problems: [
      ["Word relay", "Given a dictionary and two words of equal length, change one letter per turn. Every intermediate word must be in the dictionary. Find the fewest turns needed, or report that the target is unreachable.", "Consider all valid words one turn away before exploring words two turns away."],
      ["Museum after hours", "A museum floor plan is a grid of open rooms and walls. You may move one room up, down, left, or right. Find the minimum number of moves from the entrance to the exit.", "Two routes reaching the same room in the same number of moves have the same remaining choices."],
      ["Message relay", "A club directory lists pairs of students who can contact each other. Each student can forward a message to all their contacts in one round. Find the earliest round in which a named student can receive it.", "Group students by the first round in which the message reaches them."],
      ["Dial lock", "A lock has three dials numbered 0 through 9. One move rotates one dial by one position, with wraparound. Some combinations are jammed. Find the smallest number of moves from 000 to the target.", "Think of a whole lock combination as one position you can visit."]
    ]
  },
  {
    id: "window",
    name: "Sliding window",
    connection: "Both problems ask about a contiguous stretch. Keep track of what enters and leaves that stretch so adjacent candidates can share work.",
    cues: [
      "longest contiguous segment subarray substring consecutive elements without repeating characters",
      "fixed size rolling window of k consecutive readings maximum sum or average",
      "longest stretch with at most k distinct values under a budget of nonnegative costs",
      "sliding window moving left and right boundaries through a sequence"
    ],
    problems: [
      ["Playlist without repeats", "Given the song IDs in a listening history, find the longest uninterrupted stretch in which no song plays twice.", "When a duplicate song arrives, which starts of the current stretch can you discard?"],
      ["Busiest five minutes", "A server logs a request count every minute. Find the five consecutive minutes with the largest total. Return the starting minute and the total.", "When a five-minute period shifts by one minute, only two counts change roles."],
      ["Snack budget", "Snack stalls line a walkway. Each stall has a nonnegative price. Find the largest number of consecutive stalls where buying one snack at each stays within budget.", "Once you exceed the budget, moving the start forward can restore a valid stretch."],
      ["Two-colour banner", "A banner is made of a row of coloured squares. Find the longest unbroken piece you could cut out that contains at most two distinct colours.", "Maintain counts of the colours currently inside the piece."]
    ]
  },
  {
    id: "capacity",
    name: "Binary search on the answer",
    connection: "Guess a limit and test whether it works. If increasing the limit always preserves feasibility, you can discard half the remaining candidate values after each test.",
    cues: [
      "smallest possible maximum minimum feasible capacity limit threshold rate speed",
      "finish all work within a deadline in h hours at an integer processing rate",
      "ship packages in order within d days minimum daily load capacity",
      "split an array into k contiguous groups minimizing the largest sum",
      "binary search on the answer using a monotonic feasibility check"
    ],
    problems: [
      ["Ferry loading", "Crates with positive weights must cross a river in arrival order. Each trip carries a consecutive group of crates. Find the smallest integer load capacity that lets the ferry finish within T trips.", "For a guessed capacity, load each trip as fully as you can and count the trips."],
      ["Print room", "Each print job contains a positive number of pages. A printer runs at an integer rate of R pages per minute. Each job requires a whole number of minutes, rounded up separately. Find the lowest R that finishes all jobs within H minutes, or report impossibility.", "Check a proposed rate by adding the rounded-up durations."],
      ["Reading assignments", "Split a sequence of chapters among K readers, giving each reader a nonempty consecutive group. Chapter lengths are positive and K is at most the chapter count. Minimize the largest number of pages anyone receives.", "Test a page limit by counting how many groups you need. A group can be split if more readers are available."],
      ["Workshop deadline", "Machines build identical parts in parallel. Machine i completes one part every t[i] minutes, starting at time zero. Given a production target, find the earliest whole minute at which the target is reached.", "For a proposed time, add up the number of whole parts each machine can finish."]
    ]
  },
  {
    id: "interval",
    name: "Greedy interval scheduling",
    connection: "Each choice occupies a time interval and every accepted item is worth one. Choosing the compatible interval that ends earliest leaves the most room for later choices.",
    cues: [
      "maximum number of non overlapping intervals appointments events meetings one room",
      "select most compatible activities with start and finish times no overlap",
      "greedy interval scheduling sort by earliest finishing time",
      "minimum removals so all remaining intervals fit without conflicts"
    ],
    problems: [
      ["Festival pass", "Talks have fixed start and end times. You can attend only complete talks, one at a time. Find the greatest number you can attend. A talk may start exactly when another ends.", "When two available talks compete for your time, think about which choice leaves you free sooner."],
      ["Camera bookings", "Students request a camera for fixed time slots. You own one camera and every fulfilled request counts equally. Select the largest compatible set of bookings. Touching endpoints are allowed.", "Try sorting requests by when the camera would become available again."],
      ["Clear the calendar", "Your calendar contains fixed appointments. Find the fewest appointments you must cancel so the rest do not overlap. An appointment ending at noon is compatible with one starting at noon.", "Can you count the largest set of appointments you could keep?"],
      ["Telescope night", "Targets are visible during fixed observation intervals. Photographing a target takes its entire interval and you have one telescope. Pick as many targets as possible. Back-to-back intervals are allowed.", "After selecting a target, consider only intervals starting at or after its end."]
    ]
  },
  {
    id: "union",
    name: "Union-find",
    connection: "The input keeps joining groups and asking which items are connected. Track a representative for each group and merge representatives when a link is added.",
    cues: [
      "add edges incrementally and check whether two nodes are connected in the same component",
      "merge groups disjoint sets union find DSU connectivity after each update",
      "join networks of friends cables roads islands and count connected components",
      "detect whether a new undirected edge creates a cycle"
    ],
    problems: [
      ["Campus cables", "Buildings begin with separate networks. Technicians add undirected cables one by one. Between installations, answer whether two buildings can already communicate through any chain of cables.", "Adding a cable can join two existing groups. It never needs to split one."],
      ["Club count", "Everyone starts in a separate club. Each instruction merges the clubs of two named students. Report the number of distinct clubs after every instruction, including repeated merges.", "The total drops only when the two students previously belonged to different groups."],
      ["Redundant track", "An undirected rail network starts empty. Tracks between stations are proposed one at a time. For each track, report whether it would connect stations already linked by a route, then add it.", "Before adding a track, compare the groups that contain its endpoints."],
      ["Islands at low tide", "A map starts as water. Each update exposes one cell of land. After every update, count the islands formed by horizontally or vertically touching land. A cell may be exposed more than once.", "A new cell starts an island, then may join several neighbouring islands."]
    ]
  },
  {
    id: "dijkstra",
    name: "Dijkstra’s shortest path",
    connection: "Each move has a nonnegative cost. Keep the cheapest known cost to every state and expand the lowest-cost unsettled state next.",
    cues: [
      "minimum total cost route across a weighted graph with nonnegative edge weights",
      "fastest route when different roads have different travel times",
      "cheapest path with variable fares tolls or terrain costs",
      "single source shortest distances using a priority queue Dijkstra"
    ],
    problems: [
      ["Campus shuttle", "Shuttle rides between stops take different positive numbers of minutes. Transfers are immediate. Given two stops, find the fastest possible journey.", "A journey with more rides can still arrive earlier. Which unfinished journey should you extend first?"],
      ["Trail permits", "Every path between two camps charges a nonnegative toll. You can combine paths in any order. Find the cheapest total toll from the trailhead to every reachable camp.", "Track the least amount spent reaching each camp so far."],
      ["Mud map", "A robot starts in a corner of a grid. Entering a cell consumes the positive amount of energy printed on it. Moving is allowed in four directions. Find the minimum energy needed to reach the opposite corner.", "Record a total energy cost for each cell. A newly discovered route might improve it."],
      ["Parcel express", "Direct flights carry parcels between cities. Each directed flight has a nonnegative fee, and there is no limit on transfers. Find the cheapest route and list the cities it visits.", "When you find a cheaper way to reach a city, remember which city you came from."]
    ]
  },
  {
    id: "topological",
    name: "Topological sorting",
    connection: "Model prerequisites as directed edges. Repeatedly choose an item with no unfinished prerequisites. If items remain when every choice is blocked, the dependencies contain a cycle.",
    cues: [
      "arrange tasks in a valid order respecting prerequisites and dependencies",
      "determine if all courses can be completed when some require other courses first",
      "dependency cycle in a directed graph build order indegree topological sort",
      "schedule steps so every prerequisite appears before the task that depends on it"
    ],
    problems: [
      ["Album credits", "An editor has a list of album-production tasks. Some tasks require other tasks to finish first. Output any valid order for completing all tasks, or report a dependency cycle.", "Count how many unfinished requirements each task still has."],
      ["Museum labels", "Each museum label may refer to earlier labels. The curator wants a reading order where every referenced label appears before the label that cites it. Decide whether such an order exists and produce one if it does.", "Start with a label that refers to no others. Whose requirements does reading it satisfy?"],
      ["Package workshop", "Each software package names the other packages it needs before installation. Given a finite list covering every dependency, find a valid installation order or report that the installation is blocked by a cycle.", "When you install one package, update the packages that were waiting for it."],
      ["Debate programme", "For each pair A and B on a list, speaker A must appear before speaker B. Arrange every speaker exactly once while respecting the constraints, or show that it cannot be done.", "Which speakers can go first without violating any remaining constraint?"]
    ]
  },
  {
    id: "prefix",
    name: "Prefix sums",
    connection: "The sequence stays fixed while many questions ask for totals between two positions. Store a running total at each boundary, then subtract the two boundary totals for each query.",
    cues: [
      "answer many range sum queries on a static array between left and right indices",
      "total in an inclusive interval from L to R by subtracting cumulative prefix sums",
      "preprocess an unchanged series for repeated questions about sums between two positions",
      "count occurrences inside many given ranges using running totals"
    ],
    problems: [
      ["Canteen receipts", "You have the final sales for each day of term. Hundreds of students ask for the total sales between two given days, inclusive. The daily figures will never change. Answer each query efficiently.", "Think about the total before the first requested day and the total through the last day."],
      ["Rain ledger", "A weather station has a fixed row of daily rainfall readings. For each of thousands of supplied date ranges, return the amount of rain that fell during that range.", "What single array would let two reads answer any date range?"],
      ["Concert lights", "A fixed row of seats is marked occupied or vacant. For many pairs of seat numbers, count how many occupied seats lie between the endpoints, inclusive.", "Represent an occupied seat as one and a vacant seat as zero."],
      ["Ledger audit", "An immutable ledger lists credits and debits as signed integers. For each requested pair of transaction indices, return the net change across that inclusive section.", "Include a zero before the first cumulative balance. How can two balances give the net change?"]
    ]
  }
];

if (typeof module !== "undefined" && module.exports) module.exports = practiceTechniques;
