# What Is Information?

An interactive, static educational website for first-year secondary school students (Programming and Artificial Intelligence / ICT, Unit 1: *What Is Information?*). The student platform is in English; the academic-preparation documents are for the instructor.

## Project structure

```text
What-Is-Information/
├── academic-preparation/        (instructor DOCX files - not part of the website)
├── student-platform/
│   ├── index.html               Home
│   ├── pages/                   introduction, lesson-1, lesson-2, final-exam, progress
│   ├── css/                     style.css (main), responsive.css (media queries)
│   ├── js/                      app, lessons, activities, quizzes, progress
│   └── assets/                  images/, icons/ (currently empty)
└── README.md
```

## Technologies

HTML5, CSS3, and vanilla JavaScript only. No frameworks, build tools, backend, or database.

## Main features

- Home page, unit introduction, two lessons, final examination, and progress page.
- Immediate-feedback activities: multiple choice, true/false, and matching/classification.
- Lesson quizzes, and a 12-question final exam (one question at a time, score and percentage, answer review, feedback, retake). Pass mark: 70%.
- Progress saved in the browser; the Progress page shows only real saved results. Resetting requires confirmation.
- Responsive, accessible layout (keyboard-friendly, visible focus, skip link).

## Run locally

Open `student-platform/index.html` in a browser (double-click), or serve the folder:

```bash
cd student-platform
python -m http.server 8000
# open http://localhost:8000
```

## Deploy

**GitHub**

1. Create a new repository on GitHub.
2. In the project folder: `git init`, `git add .`, `git commit -m "Initial commit"`.
3. `git remote add origin <your-repo-url>`, then `git branch -M main` and `git push -u origin main`.

**Vercel**

1. In Vercel, choose **Add New → Project** and import the GitHub repository.
2. Set **Root Directory** to `student-platform`.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty.
4. Click **Deploy**. No `vercel.json` or environment variables are needed.

## About localStorage and its limits

Progress is stored in the browser under the key `wii-progress-v1`. It is per browser and per device, is not shared between devices, and is erased if the student clears browser data or uses private browsing. It is not secure or tamper-proof, so it is not suitable for official grading. Corrupted or missing data is handled by starting fresh.

## Content source

Definitions follow the course textbook (Chapter 1: What is Information?, sections 1-1 and 1-2). Examples, scenarios, and quiz questions were written for this platform.
