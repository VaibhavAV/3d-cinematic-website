# Root Galaxy project instructions

## Creative direction

Build a premium cinematic software company website. Aim for Awwwards-level visual quality with low GPU usage. Use Scrolltide-inspired storytelling to connect the homepage into one continuous digital universe. Favor crafted typography, generous space, cinematic lighting and restrained orbital details. Use deep navy and near-black with selective cyan and violet accents. Avoid generic layouts, excessive gradients, glass effects and distracting motion.

Keep hero copy and actions on the left and the cinematic galaxy on the right on desktop. Stack copy first on narrow screens. Center the headings and subheadings of every subsequent section.

Keep this homepage order.

1. Navbar and Hero
2. Trusted By / Digital Capabilities Ticker
3. Our Services
4. Why Root Galaxy?
5. Our Process: From Idea to Orbit
6. Testimonials and FAQ
7. Final CTA
8. Footer

Core services are Web Development, App Development, SEO and Digital Marketing.

## Hero and motion

When the hero migration is requested, replace the procedural Three.js particle canvas with an optimized cinematic galaxy image. Preserve the responsive composition, typography, actions and navigation. Use responsive AVIF/WebP sources, a fallback and explicit dimensions. Load the above-the-fold image promptly. Keep the bright core clear of text and blend the edges into the background. Use empty alt text for purely decorative art.

Create depth with subtle CSS transforms or opacity on a few layers. Avoid continuous WebGL, large animated filters and React state updates on every pointer event. Pause decorative motion offscreen and in hidden tabs. Respect prefers-reduced-motion with a static composition. Clean up listeners, timelines and rendering resources.

Target smooth 60 FPS on capable devices. Adapt effects to device capacity. Defer expensive noncritical content. Keep interactions accessible, text readable and layouts stable without horizontal overflow on desktop, tablet and mobile.

## Architecture and scope

- Inspect relevant source, dependencies and configuration before editing. Follow index.html through main.tsx to src/App.tsx. Reuse src/components, src/index.css and Tailwind design tokens.
- Preserve React, Vite, strict TypeScript, Tailwind, PostCSS, working components, existing configurations and compatible installed versions. Keep code modular, reusable and type-safe.
- Prefer CSS for simple motion. Reserve GSAP with ScrollTrigger for complex scroll sequences and Framer Motion for suitable UI interactions. Avoid multiple systems animating the same property. Use React Three Fiber and Drei only where genuine 3D adds value, with a WebGL fallback and limited draw calls.
- Avoid unnecessary dependencies and paid services. Do not change the stack without approval.
- Develop one section at a time. Implement only the requested scope, check integration and stop before the next phase. Never add another section without explicit instructions.
- Preserve working functionality. Avoid project recreation, nested projects, duplicate components or styles, and unrelated rewrites. Obtain approval before destructive file or Git operations.
- Never invent clients, testimonials, results, statistics or contact details. Label placeholders clearly. Protect credentials. Verify submission before claiming a form works.

## Verification and reporting

The user manages Vite manually through VS Code. Do not start or restart development servers or launch extra instances unless explicitly requested. Reuse the existing server for browser checks. Vite is configured for port 3000. Avoid unnecessary background processes.

For application changes, run relevant TypeScript and production build checks as appropriate. Verify actual behavior in a browser using the running app. A successful build alone is insufficient. Check desktop, tablet and mobile layouts, navigation, menu controls, keyboard access, CTA destinations, reduced motion and console errors as relevant. For the galaxy, inspect image loading, cropping, layout shifts and idle rendering with browser performance tools.

Report changes, files touched, dependency changes, validation and browser results, limitations and outstanding manual checks. If the browser or server is unavailable, state what remains unverified. Never claim untested behavior works. Stop after the requested task.