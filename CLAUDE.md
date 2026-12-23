# CLAUDE.md

## Tech Stack

- Plain HTML, CSS, and JavaScript only.
- No frameworks and no build step: files run in the browser exactly as written.

## Project Structure

Update this list as files are added.

Files are at the top level, except the fonts.

- `index.html`: the page and all lesson text
- `styles.css`: layout and the colours for both themes
- `script.js`: theme button, switching between sections, and the quiz
- `fonts/`: copies of the two fonts, with their licences
- `CLAUDE.md`: this file

The slide deck is not kept in the repository.

## Key Requirements

1. Every page must be responsive and work on desktop, tablet, and phone.
2. Users can toggle between a light and a dark theme. The default is the light theme.

## Feature Plan

A mini-course for ITE students, built once from one set of slides. The goal is for students to understand a concept and explain it in their own words. Visitors do not upload files.

### Site structure

One page that shows one section at a time, switched with JavaScript, in this order:

1. Header: course title, lessons menu, light/dark button
2. Introduction: what students will learn
3. Lessons: one per content slide, each with a plain explanation, an everyday example, and a key takeaway
4. Recap: all key takeaways together
5. Final quiz: about 5 multiple-choice questions, with a score, explanations, and "Try again"

Students use the Previous and Next links, or the lessons menu to jump to any section. Nothing is locked. There are no quizzes between lessons.

### Phases

**Phase 1: Course from the slides**
- Ask the user for the slides (PDF or PowerPoint) before building anything.
- Agree on a lesson outline, then build the header, introduction, lessons, and recap.
- Keep the slides' points, add plain explanations and examples, and list what was added for the user to check.
- Meet both Key Requirements from the start.

**Phase 2: Final quiz**
- Add the quiz, based only on the lessons.
- Scores are not saved or sent anywhere.

**Phase 3: Check and polish**
- Test on phone, tablet, and desktop sizes, in both themes, and by keyboard.
- Fix problems and have the user check the content.

Not planned: logins, saved scores, slide uploads. Ask before adding them.

## Design

The chosen look is "Study cards": calm and friendly, with rounded cards on a soft green page.

- Fonts: Lexend for headings, menus, and buttons; Atkinson Hyperlegible for text.
- Colours are set once per theme at the top of `styles.css`. Use those names instead of new colour values.
- In each lesson, the first paragraph sits on the page and the rest goes in cards. The purple highlight is for the key takeaway and chosen quiz answers.

## Rules for Claude

- Explain technical terms in plain language.
- Ask before making big changes.
- Ask rather than guess when something is unclear.
