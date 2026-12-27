# Bubble Sheet

A quiz app built with React and styled like an exam answer sheet. Choose from 13 computer science subjects, fill in the bubbles, have each answer marked at once and keep a history of your scores.

**Live app:** add your Vercel or Netlify link here

## Features

- 13 subjects: DAA, PDC, AI, ML, DS, OOP, ICT, CN, COAL, NC, Web App, Mobile Dev and Compiler Construction
- 390 questions: 30 for each subject, 10 at each level
- Quizzes of 5 to 30 questions. Above 10, a single level is topped up from the closest levels
- A short revision note from the Wikipedia API on the results page
- Answers marked as soon as they are chosen, and an answer sheet that fills in as you go
- Results page with your score and a review that can show only your mistakes
- Score history saved in the browser, with a topic filter
- Loading and error states, with a way to retry
- Responsive layout and keyboard support

## Run it on your computer

You need [Node.js](https://nodejs.org/) 20.19 or newer (22.12 or newer if you use version 22).

```bash
npm install
npm run dev
```

Open the address shown in the terminal, usually http://localhost:5173.

To make the production version, run `npm run build`. The result goes in `dist`.

## Deploy

**Vercel:** import the GitHub repository. Vercel detects Vite, so keep the default settings and choose Deploy.

**Netlify:** import the repository, set the build command to `npm run build` and the publish directory to `dist`.

`vercel.json` and `public/_redirects` are included so that pages such as `/history` still open after a refresh.

## Project structure

```
src/
  components/   Reusable parts: Bubble, QuestionCard, AnswerSheet and others
  context/      QuizContext: settings, questions, answers and history
  data/         The subject list and one question file for each subject
  pages/        Home, Quiz, Result, History, NotFound
  services/     wikipediaApi.js (API requests) and questionBank.js
  utils/        Shuffle and score functions
  App.jsx       Routes
  index.css     All styling
```

## Concepts used

| Concept | Where to look |
|---|---|
| Functions, arrow functions | `utils/quiz.js` |
| `map()` | `QuestionCard.jsx`, `History.jsx` |
| `filter()` | `countCorrect` in `utils/quiz.js`, `Result.jsx`, `History.jsx` |
| `find()` | Chosen topic in `Home.jsx` |
| Destructuring | `prepare` in `services/questionBank.js` |
| Spread operator | `context/QuizContext.jsx` |
| Reusable components and props | `Bubble.jsx`, `BubblePicker.jsx` |
| `useState` | `Home.jsx`, `Quiz.jsx` |
| `useEffect` and API requests | `TopicInfo.jsx` |
| Loading and error states | `TopicInfo.jsx`, `Loader.jsx`, `ErrorMessage.jsx` |
| Forms and controlled inputs | `Home.jsx` |
| Conditional rendering | `Quiz.jsx`, `Result.jsx` |
| React Router | `App.jsx`, `Navbar.jsx` |
| Context API | `context/QuizContext.jsx` |

## API

Revision notes come from the [Wikipedia REST API](https://en.wikipedia.org/api/rest_v1/). No key is needed, and the text is licensed under CC BY-SA 4.0.

- `GET https://en.wikipedia.org/api/rest_v1/page/summary/Machine_learning` returns a short summary and a link

If a request fails, the app shows a message with a retry button, and the quiz still works.

## Add or change questions

Edit the files in `src/data/questions`. Each question looks like this:

```json
{ "difficulty": "easy", "question": "...", "correct": "...", "wrong": ["...", "...", "..."] }
```
