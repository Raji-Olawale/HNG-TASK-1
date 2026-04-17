Build a Testable Profile Card

In this task, you’ll build a small, accessible, responsive Profile Card component/page using semantic HTML and modern frontend patterns (HTML/CSS/vanilla JS only). Every visible element must include a data-testid attribute so automated tests can target it.

Task — Profile Card (core requirements)

Required content (each item must exist and include the specified data-testid)

Profile card root container — data-testid="test-profile-card"
Name (plain text) — data-testid="test-user-name"
Short biography (paragraph) — data-testid="test-user-bio"
Current time (in milliseconds) — data-testid="test-user-time"
The component should show the current epoch time in milliseconds at render or update.
Avatar image (user photo) — data-testid="test-user-avatar"
Social links list (one element containing the links) — data-testid="test-user-social-links"
Each link item may have data-testid="test-user-social-<network>" (e.g. "test-user-social-twitter")
Hobbies (list) — data-testid="test-user-hobbies"
Dislikes (list) — data-testid="test-user-dislikes"

All data-testid attributes are required exactly as shown so tests are stable.

HTML & semantics:  Example suggestions:
Wrap the card in <article> ("test-profile-card")
Name inside a <header> or an <h2> with aria-label as needed
Bio in a <p>
Avatar inside a <figure> with <img> and <figcaption> (if caption used)
Social links inside a <nav> or <ul>
Hobbies/dislikes each inside <section> and presented as <ul>/<li>
All interactive items (links/buttons) must be keyboard-focusable.

Accessibility requirements:
Provide meaningful alt text for the avatar image.
Ensure color contrast meets WCAG AA for text.
All form-like or interactive elements must have accessible names.
Provide aria-live or similar if time updates dynamically (so screen readers can be notified OR ensure time is announced on demand).
Keyboard navigation: user must be able to tab through the card, focus each link, and activate them.

Responsiveness
Card must look good on mobile, tablet, and desktop.
On small screens, stack content vertically; on wider screens, arrange avatar to the left and text to the right (or any clean layout).
Use CSS that doesn’t break layout when content length changes (word-wrap, truncation with accessible expansion, etc.)

