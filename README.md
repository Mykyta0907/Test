## React Component Library (Test Assignment)

A small React component library built as a test assignment.  
The goal of this project is to demonstrate reusable UI components, proper props usage, and Storybook documentation.

---

## Getting Started

### Prerequisites

- Node.js v18+
- npm 

---

### Install dependencies

```bash
npm install
````

### Run Storybook

Storybook is the main way to view and test components.
```
 npm run storybook
```

---

# Components Overview

## Input

A reusable input component with multiple variants.

Features:
- Supports text, password, and number types
- Password visibility toggle (eye icon)
- Optional clear button (clearable)
- Styled focus states with animation

States in Storybook:
- Text input 
- Password input (with toggle)
- Number input 
- With / without clear button

Screenshots:
![img_1.png](screenshots/img_1.png)
![img.png](screenshots/img.png)
![img.png](screenshots/img_2.png)
![img.png](screenshots/img_3.png)


## Toast

A notification component for displaying feedback messages.

Features:
- Appears in the bottom-right corner 
- Auto-dismiss after configurable duration 
- Fade / slide animation 
- Variants: success, error, info, warning 
- Optional manual close button

States in Storybook:
- Different toast types 
- Different durations 
- Closable / non-closable

Screenshots:
![img.png](screenshots/img_4.png)
![img.png](screenshots/img_5.png)
![img.png](screenshots/img_6.png)
![img.png](screenshots/img_7.png)
![img.png](screenshots/img_8.png)



## Sidebar Menu

A sliding sidebar navigation component.

Features:
- Slides in from the right 
- Closes on background (overlay) click 
- Supports 1-level and 2-level nested menus 
- Smooth slide animation 

States in Storybook:
- Open / closed state 
- One-level menu 
- Two-level nested menu

Screenshots:
![img.png](screenshots/img_9.png)
![img.png](screenshots/img_10.png)
