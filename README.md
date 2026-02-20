# PlanetCare - Sustainable Farming Platform

PlanetCare is a gamified web application built with Next.js and Firebase, designed to track and verify sustainable farming milestones.

## Features

- **Quest Log**: Accept and complete sustainable farming tasks verified by AI.
- **Player Hub**: Track your XP, power level, and seasonal progress.
- **Impact Leaderboard**: Compete with other planetary guardians globally.
- **Skill Library**: Educational resources to master permaculture and regenerative practices.
- **Character Sheet**: Visualize your personal environmental impact and skill masteries.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS & ShadCN UI
- **Database & Auth**: Firebase (Firestore, Auth)
- **AI**: Genkit (Gemini 2.5 Flash)

## Getting Started

1. **Clone the repository**
2. **Set up Firebase**: Create a project in the Firebase Console and enable Authentication (Email/Password & Anonymous) and Firestore.
3. **Configuration**: Add your Firebase configuration to `src/firebase/config.ts`.
4. **Run the development server**: `npm run dev`

## GitHub Upload Instructions

To upload this project to your own GitHub repository:

1. Create a new repository on GitHub.
2. Open your terminal in this project's root directory.
3. Run the following commands:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Gamified PlanetCare Prototype"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

Nurturing the earth, one task at a time.
