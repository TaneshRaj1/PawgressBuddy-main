# Pet Quest (C304 CA1)

A Tamagotchi-style app. Users start with an egg and complete **2 random daily tasks** to earn XP. When the XP bar is full (300 XP) the egg hatches into a small pet.

## Setup
```
npm install
npm start
```
Copy `src` into a Create React App project. Use the "Demo: skip to next day" button to test several days quickly.

## Problem, users, needs
- **Problem:** Habit and to-do apps are easy to ignore because they feel like chores.
- **Users:** Students and young adults who want small daily habits.
- **Needs:** few tasks (no overload), visible progress, a reason to return daily.
- **Why a web app:** works on any device, and CA2 needs shared data and logins to keep a pet per user.

## Features / pages
| Page | What it does |
|---|---|
| My pet (`home`) | Egg/pet, XP bar, today's 2 tasks, complete button |
| Task pool (`pool`) | Add task (validated form), filter by category, remove tasks |
| History (`history`) | List of completed tasks with date and XP |

Flow: My pet <-> Task pool <-> History (navbar). React Router is not used in CA1; `App.js` switches pages with a `view` state.

## Component tree
```
App
├─ Navbar
├─ HomePage ── PetDisplay ── ExpBar
│            └─ TodayTasks ── TaskCard
├─ TaskPoolPage ── TaskForm
└─ HistoryPage
```

## Mock data and planned entities
`src/data.js` (state only, no storage in CA1).
- **User** { id, name, email, passwordHash }
- **Pet** { id, userId, stage, totalXp }
- **Task** { id, userId, title, category, exp }
- **DailyPick** { id, userId, date, taskIds[2] }
- **Completion** { id, userId, taskId, date, exp }

## Planned API endpoints (CA2)
| Method | Path | Purpose | Data |
|---|---|---|---|
| POST | /api/auth/register | Create account | { name, email, password } |
| POST | /api/auth/login | Log in | { email, password } -> token |
| GET | /api/pet | Get pet stage and XP | -> { stage, totalXp } |
| GET | /api/tasks/today | Get today's 2 random tasks | -> Task[2] |
| POST | /api/tasks/:id/complete | Complete task, add XP | -> { totalXp, stage } |
| GET | /api/tasks | List task pool | -> Task[] |
| POST | /api/tasks | Add task | { title, category, exp } |
| DELETE | /api/tasks/:id | Remove task | - |
| GET | /api/history | Completed tasks | -> Completion[] |

## Teamwork distribution
| Student | Ownership | Files |
|---|---|---|
| Student 1 (NAME, ID) | Pet display, XP bar, navbar, home page layout | `PetDisplay.js`, `ExpBar.js`, `Navbar.js`, `HomePage.js` |
| Student 2 (NAME, ID) | Daily task logic and task cards | `TodayTasks.js`, `TaskCard.js`, `pickRandomTasks()` in `TodayTasks.js` |
| Student 3 (NAME, ID) | Add-task form with validation, task pool page, history | `TaskForm.js`, `TaskPoolPage.js`, `HistoryPage.js` |
| Shared | `App.js` (state), data, CSS | agree changes in team chat first |

Add: GitHub link, commit insights screenshot, code explanation videos, one improvement note each.
