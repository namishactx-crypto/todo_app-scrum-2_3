# Todo App — Architecture

## Overview

A purely client-side single-page application with no backend or persistent storage. All state lives in an in-memory JavaScript array for the duration of the browser session.

## File Structure

```
todo-app/
├── index.html       # Shell markup and DOM skeleton
├── style.css        # All visual styling
├── app.js           # State management + DOM rendering logic
└── package.json     # Dev tooling (Jest tests)
```

## Layers

### 1. Data Layer (`app.js` — pure functions)
- `addTask(text)` — validates input, creates a task object `{ id, text }`, pushes to in-memory array, returns the new task or `null` on empty input.
- `deleteTask(id)` — removes a task by id from the array, returns a boolean.
- `getTasks()` — returns a shallow copy of the tasks array.
- `generateId()` — produces a random string id.

### 2. Render Layer (`app.js` — DOM functions)
- `renderTask(task)` — builds and returns a `<li>` element for a single task, wiring the delete button's click handler inline.
- `showError(bool)` — toggles the validation error message visibility.

### 3. Event Layer (`app.js` — init function)
- `handleAdd()` — reads the input value, delegates to `addTask`, appends the rendered element, or shows a validation error.
- `init()` — attaches all event listeners after the DOM is ready (click on Add button, Enter keydown on input, input event for live error clearing).

## Data Flow

```
User types task → clicks Add (or presses Enter)
        │
        ▼
   handleAdd()
        │
        ├─ addTask(text) ──► [in-memory tasks array]
        │       │
        │   returns task / null
        │
        ├─ null → showError(true)
        │
        └─ task → renderTask(task) → append <li> to #task-list

User clicks ✕ on a task
        │
        ▼
   deleteTask(id) ──► splice from tasks array
        │
        └─ li.remove() ──► element removed from DOM
```

## Mermaid Diagram

```mermaid
flowchart TD
    A([User]) -->|types text + clicks Add / Enter| B[handleAdd]
    B --> C{addTask - text valid?}
    C -- No --> D[showError true]
    C -- Yes --> E[Push task to tasks array]
    E --> F[renderTask - build li element]
    F --> G[Append li to task-list in DOM]

    A -->|clicks ✕ button| H[deleteTask - remove from array]
    H --> I[li.remove - remove from DOM]
```
