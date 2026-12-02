# Pawgress 🥚🐥 (C304 CA1)

Ok so this is our CA1 project. It's a Tamagotchi-style web app. You start with an egg, finish your daily tasks to get XP, and when the XP bar is full the egg hatches into a little chick.

There are only **2 random tasks per day**, so it never feels like a giant to-do list.

Team: **Tanesh, Aisyah, Faris**

## How to run it

1. Unzip, then open a terminal **inside the `pawgress` folder** (the one with `package.json` in it, we all messed this up once)
2. `npm install` (wait a bit)
3. `npm start`, it opens at http://localhost:3000

Don't want to wait for a new day? Press the **"Demo: skip to next day"** button at the bottom. It gives you 2 new random tasks.

## The problem

Habit apps and to-do lists get boring fast. People download them, use them for 3 days, then forget. We wanted something that feels more like a game so people actually come back.

- **Who it's for:** students and young adults who want small daily habits
- **What they need:**
  - Not too many tasks (2 a day, no overload)
  - Seeing progress (the XP bar)
  - A reason to come back tomorrow (the egg wants to hatch)
- **Why a web app:** works on phone and laptop with no install. In CA2 we need a backend anyway to save each person's pet and login.

## Pages and what you can do


| Page      | What's on it                                                                    |
| --------- | ------------------------------------------------------------------------------- |
| My pet    | The egg/pet, XP bar, today's 2 tasks. You can**Complete** a task or **Undo** it |
| Task pool | Add your own task (form checks your input), filter by category, remove tasks    |
| History   | Everything you completed, with a**Remove** button that takes the XP back        |

**Flow:** My pet <-> Task pool <-> History, using the navbar at the top.
We didn't use React Router (it's optional for CA1), `App.js` just keeps a `view` state and shows the right page.

Some details:

- Form errors: name too short, duplicate task, XP not between 10 and 100
- Empty states: no tasks, nothing in history, nothing in a category
- Pet hatches at **300 XP**. If you remove tasks and go under 300 it goes back to an egg (it's a prototype lol)

## Component tree

```
App
├─ Navbar
├─ HomePage ── PetDisplay ── ExpBar
│            └─ TodayTasks ── TaskCard
├─ TaskPoolPage ── TaskForm
└─ HistoryPage
```

`App.js` holds all the state (pool, today's tasks, history, xp, day) and passes data and functions down as props.

## Mock data

It's in `src/data.js`. Right now it's just a list of 8 starter tasks and it lives in state, so refreshing the page resets everything. CA2 will fix that with a real backend.

## Data we'll store in CA2

- **User**: id, name, email, passwordHash
- **Pet**: id, userId, stage, totalXp
- **Task**: id, userId, title, category, exp
- **DailyPick**: id, userId, date, the 2 task ids
- **Completion**: id, userId, taskId, date, exp

## API endpoints we plan to make (CA2)


| Method | Path                    | What it does                         | Data                         |
| ------ | ----------------------- | ------------------------------------ | ---------------------------- |
| POST   | /api/auth/register      | Make an account                      | { name, email, password }    |
| POST   | /api/auth/login         | Log in                               | { email, password } -> token |
| GET    | /api/pet                | Get pet stage and XP                 | -> { stage, totalXp }        |
| GET    | /api/tasks/today        | Get today's 2 random tasks           | -> Task[2]                   |
| POST   | /api/tasks/:id/complete | Complete a task, add XP              | -> { totalXp, stage }        |
| POST   | /api/tasks/:id/undo     | Undo a task done today               | -> { totalXp, stage }        |
| GET    | /api/tasks              | Get the task pool                    | -> Task[]                    |
| POST   | /api/tasks              | Add a task                           | { title, category, exp }     |
| DELETE | /api/tasks/:id          | Remove a task                        | -                            |
| GET    | /api/history            | Get completed tasks                  | -> Completion[]              |
| DELETE | /api/history/:id        | Remove a history entry, take XP back | -                            |

## Who did what


| Who                   | What they did                                                              | Files                                                    |
| --------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------- |
| Tanesh (ID:25044865)  | Navbar, pet display, XP bar, home page layout                              | `Navbar.js`, `ExpBar.js`, `PetDisplay.js`, `HomePage.js` |
| Aisyah (ID: 25013229) | Today's tasks, random daily tasks, task card,**Undo** button               | `TodayTasks.js`, `TaskCard.js`                           |
| Faris (ID:25046710 )  | Add-task form + validation, task pool page, history page,**Remove** button | `TaskForm.js`, `TaskPoolPage.js`, `HistoryPage.js`       |
| Everyone              | `App.js` (state + handlers), `data.js`, `index.css`                        | we told each other in the group chat before editing      |

### Still to add before submitting

- [ ]  Code explanation videos (~3 min each)
- [ ]  Each person's improvement note (what we changed after testing, and why)
- [ ]  Screenshots of the app



## GitHub Insights (Commit Contribution)
![GitHub contributions](screenShot/contribution.png)

## Screenshots

### Home with egg

![Home with egg](screenShot/HomewithEgg.png)

### Home with chick

![Home with chick](screenShot/HomewithChick.png)

### Task pool

![Task pool](screenShot/Taskpool.png)

### History

![History](screenShot/History.png)

## AI use

We used AI (Claude) to help with the starting code and the README draft. We went through the code ourselves and each of us explains our own files.
