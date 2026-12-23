# CLAUDE.md

## Tech Stack

- Plain HTML, CSS, and JavaScript only.
- No frameworks and no build step: files run in the browser exactly as written.

## Project Structure

The repository is nearly empty for now. Update this list as files are added.

- `CLAUDE.md`: this file, at the top level

## Key Requirements

1. Every page must be responsive and work on desktop, tablet, and phone.
2. Users can toggle between a light and a dark theme. The default is the light theme.

## Feature Plan

A mini-course for ITE students, built once from one set of 3-5 slides. The goal is for students to understand a concept and explain it in their own words. Visitors do not upload files.

### Site structure

One long scrolling page, in this order:

1. Header: course title, lesson links, light/dark button
2. Introduction: what students will learn
3. Lessons: about one per slide, each with a plain explanation, an everyday example, and a key takeaway
4. Recap: all key takeaways together
5. Final quiz: about 5 multiple-choice questions, with a score, explanations, and "Try again"

Students scroll from top to bottom, or use the header links to jump to any section. Nothing is locked. There are no quizzes between lessons.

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

## Rules for Claude

- Explain technical terms in plain language.
- Ask before making big changes.
- Ask rather than guess when something is unclear.
