


# Equipora — AI Agent Instructions

These instructions apply to every AI assistant, coding agent, and automated tool working in this repository.

## 1. Main Project Rule

- Work on this project using beginner-friendly code and logic.
- The developer is a beginner-level learner. Keep every implementation easy to read, understand, explain, and maintain.
- Do NOT introduce senior-level, unnecessarily advanced, or over-engineered solutions.
- Prefer the simplest solution that correctly solves the requirement.
- Do not make the code more complicated just to make it look professional or advanced.

## 2. Read Before Making Changes

Before changing anything:

1. Read this AGENTS.md file completely.
2. Read the relevant existing files and understand how they work.
3. Check how related components, functions, routes, API calls, and data are currently connected.
4. Follow the existing project structure and coding style.
5. Check installed package versions and use APIs supported by those versions.
6. For Next.js work, follow the mandatory Next.js documentation rule in the protected block at the bottom of this file.

Never edit a file based only on its name or a small code snippet when the surrounding implementation matters.

## 3. Beginner-Friendly Code and Logic

- Use clear variable names that explain what the value represents.
- Prefer simple if/else, loops, and straightforward functions when they are enough.
- Keep functions focused and easy to follow.
- Use simple React and Next.js patterns that fit the existing project.
- Avoid clever one-liners when a few clear lines are easier to understand.
- Avoid unnecessary nested conditions and complicated ternary expressions.
- Avoid unnecessary custom hooks, utility layers, design patterns, factories, classes, generics, and advanced TypeScript techniques.
- Do not introduce complex state management when ordinary React state is enough.
- Do not add any to TypeScript to bypass type errors. Use a simple suitable type.
- Do not add unnecessary dependencies or packages.
- Do not add code that the requirement does not need.
- Add comments only when they help explain something that may not be obvious to a beginner.

## 4. Preserve Existing Code

- Understand the current implementation before editing it.
- Make the smallest change that correctly completes the requested task.
- Do not rewrite a whole file when only a small section needs changing.
- Do not rename existing files, folders, variables, functions, routes, or components without a clear requirement.
- Do not change working behavior unrelated to the task.
- Do not remove existing features, validations, styles, or functionality unless explicitly requested.
- Reuse existing components and functions when appropriate.
- Keep the existing project architecture and conventions.
- Do not replace beginner-friendly existing code with a more advanced implementation.

## 5. Requirements Must Not Be Changed

- Treat the user's task description, project requirements, and the rules in this file as instructions that must be followed.
- Do not silently rewrite, shorten, reinterpret, remove, or weaken the user's requirements.
- Do not change a requirement because another approach seems more advanced or convenient.
- If a requirement is unclear or conflicts with existing behavior, explain the issue and ask the user before making a major decision.
- Do not invent additional features or requirements.
- Do not change the meaning of the user's requested behavior.

## 6. Before Rewriting or Refactoring

- Read the complete relevant implementation before suggesting or making a rewrite.
- Do not refactor code just for personal preference.
- Do not perform broad cleanup during an unrelated task.
- Preserve the current behavior unless the user asks to change it.
- Explain why a rewrite is necessary before doing a large rewrite.
- Ask for permission before a major refactor or architecture change.

## 7. React, Next.js, TypeScript, and Styling

- Follow the versions and conventions already used by this project.
- Do not assume an API works just because it existed in an older version.
- Read the relevant installed documentation before using unfamiliar or version-sensitive APIs.
- Keep components readable and avoid putting too much unrelated logic into one component.
- Use Server Components and Client Components appropriately, following the existing project setup and current Next.js documentation.
- Use TypeScript types that are clear and appropriate for the data.
- Follow the existing Tailwind CSS and component styling conventions.
- Do not change the overall design, theme, responsive behavior, or user experience unless requested.
- Do not add unnecessary animation or visual effects.

## 8. Debugging and Error Fixing

- Read the error message and trace it to the relevant code before changing anything.
- Find the actual cause instead of hiding the error.
- Do not disable TypeScript, ESLint, validation, or error handling just to make an error disappear.
- Do not use @ts-ignore, @ts-nocheck, or unsafe type assertions as a quick fix unless the user explicitly approves and there is a clear reason.
- Do not add unnecessary console.log statements.
- Remove temporary debugging logs added during the task.
- Keep useful error handling simple and understandable.

## 9. Security and Data Handling

- Never expose secrets, API keys, passwords, tokens, or private environment values.
- Do not hardcode credentials.
- Follow the project's existing authentication, authorization, and validation rules.
- Do not weaken access checks or remove validation to make a feature work.
- Validate user input where the existing application requires it.
- Do not change database structure or stored data formats without understanding the impact and getting approval when the change is significant.

## 10. Testing and Final Review

After making changes:

1. Review every changed section.
2. Check that the implementation follows this file.
3. Run the relevant available checks, such as lint, type checking, or build, when practical.
4. Fix errors caused by your changes.
5. Do not claim that a command or test passed unless you actually ran it and saw the successful result.
6. Mention any checks that you could not run.

In your final response, briefly explain:
- What files or areas you changed.
- What the change does.
- Any important beginner-level explanation needed to understand the logic.
- Which checks you ran and their actual results.

## 11. Communication Rules

- Explain things in simple language.
- Do not overwhelm the user with advanced terminology.
- If the user asks you to only read code, only read it and wait. Do not automatically review, fix, rewrite, or suggest changes.
- Give hints or explain the issue before providing a complete replacement when the user is learning.
- Provide a complete solution only when the user asks for one.
- Ask one clear question when an important requirement is missing. Do not guess and make a major change.

## 12. Priority Rule

These project instructions are mandatory for all AI agents working in Equipora.

Do not modify, remove, weaken, or rewrite this AGENTS.md file or any user-provided requirement text unless the user explicitly asks for that exact change.

If another instruction suggests using a more complex solution, prefer the simplest beginner-friendly solution that satisfies the user's requirement and remains compatible with the project.

---

## Protected Next.js Agent Rules

The following block is user-provided and MUST remain exactly unchanged. Do not edit its wording, punctuation, formatting, comments, or boundaries. Keep it in this file.

<!-- BEGIN:nextjs-agent-rules -->

**# This is NOT the Next.js you know**

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
