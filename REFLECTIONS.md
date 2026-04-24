# CW-05 Reflection Responses

## 1. Component Design & Reusability

Breaking the UI into separate components like `HelloWorld`, `Counter`, `List`, and `FilteredList` makes each piece reusable and easier to debug. For example, my `List` component just takes an `items` prop and renders an `<li>` for each — I could drop it into a todo app or a shopping cart with zero changes. If filtering breaks, I know to look at `FilteredList.jsx` and nothing else, which follows the Single Responsibility Principle.

## 2. State vs Props

**State** is data a component owns and can change (like `count` in `Counter` or `search` and `type` in `FilteredList`). **Props** are read-only data passed down from a parent (like the `items` array App passes to `FilteredList`). I have to use `setState()` instead of writing `this.state.count = 6` because direct mutation doesn't tell React anything changed, so the screen won't update. `setState()` schedules a re-render and lets React diff the Virtual DOM to update only what actually changed.

## 3. Asset Organization & Scalability

For 50 components I'd split `/components/` into subfolders by purpose: `/components/ui/` for shared pieces (Button, Card), `/components/features/` for feature-specific ones (ProductList, UserProfile), and a `/utils/` folder for helper functions. Each component would live in its own folder with `Component.jsx`, `Component.css`, and `Component.test.js` together. PascalCase for components, camelCase for utilities — this feature-based grouping scales much better than dumping everything in one folder.

## 4. DOM vs Virtual DOM

The real DOM is like a classroom whiteboard — slow to erase and rewrite. The Virtual DOM is like a draft notebook: React writes updates there first, compares the new version to the old one (diffing), and then only changes the parts of the whiteboard that are different (reconciliation). With plain `document.getElementById`, I'd have to manually track every change, which gets messy fast. React's declarative style lets me describe what the UI *should* look like for any state, and it figures out the minimum work to get there.

## 5. UI/UX Decisions for Learning & Accessibility

For my `FilteredList`, I'd add ARIA labels to the search input and dropdown so screen readers can announce them, and make sure both work with keyboard navigation (Tab + Enter). A small "Showing X of Y items" label would give visual feedback when filters are active. For new React developers, the trickiest concept is "state changes trigger re-renders" — it isn't intuitive that calling `setState()` redraws the screen. Interactive examples and clear file separation (one component per file) help beginners build a mental model one piece at a time.
