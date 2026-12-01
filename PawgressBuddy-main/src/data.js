// Mock data (CA2: this will come from the database)
export const HATCH_XP = 300; // XP needed for the egg to hatch

// The pool of tasks. 2 random ones are picked each day.
export const initialTaskPool = [
  { id: 1, title: "Drink 2 litres of water", category: "Health", exp: 50 },
  { id: 2, title: "Study for 30 minutes", category: "Study", exp: 60 },
  { id: 3, title: "Go for a 15-minute walk", category: "Health", exp: 50 },
  { id: 4, title: "Tidy your desk", category: "Home", exp: 40 },
  { id: 5, title: "Message a friend or family member", category: "Social", exp: 40 },
  { id: 6, title: "Read 10 pages of a book", category: "Study", exp: 50 },
  { id: 7, title: "Sleep before 11pm", category: "Health", exp: 60 },
  { id: 8, title: "Do 10 minutes of stretching", category: "Health", exp: 40 },
];
