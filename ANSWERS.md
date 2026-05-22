# ANSWERS

## 1. How to run

1. Clone the repository
2. Open the project folder in VS Code
3. Run index.html directly in browser

OR

Use Live Server extension:

- Right click index.html
- Click "Open with Live Server"

No additional installation is required.

---

## 2. Stack choice

I chose vanilla JavaScript, HTML, and CSS because this project is relatively small and does not require a complex framework.

Using vanilla JavaScript keeps the project lightweight, easier to understand, and faster to run on a fresh machine without installing dependencies.

A worse choice would have been a large backend framework because the project only consumes a public API and does not need server-side logic.---

## 3. One real edge case

The application correctly handles empty user input before making an API request.

File:
script.js

Line:
76

If the user clicks the search button without entering a country name, the app displays a validation message instead of making an invalid API request.

Without this handling, unnecessary API calls would be made and users would receive confusing error messages.

---

## 4. AI usage

I used ChatGPT for:

- Brainstorming project ideas
- Improving README wording
- Understanding fetch API error handling
- Structuring ANSWERS.md

I modified the generated JavaScript code structure and variable naming to make it cleaner and easier to understand.

I also simplified some AI-generated code to reduce unnecessary complexity.

---

## 5. Honest gap

The current UI design is functional but basic.

With another day, I would improve responsiveness, add charts for country comparison, and implement a better loading animation.