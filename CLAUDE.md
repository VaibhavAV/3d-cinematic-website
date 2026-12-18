# Root Galaxy — Master Project Instructions

## 1. Project identity

- Company: Root Galaxy
- Workspace: `new_3D`
- Project: Premium, immersive 3D software company website.
- Quality target: Awwwards-level creative design.
- Creative inspiration: Scrolltide-style scroll-driven storytelling.
- Core concept: One continuous digital universe, not disconnected website sections.

## 2. Design direction

- Dark cosmic visual identity.
- Deep navy and near-black backgrounds.
- Controlled neon cyan and cosmic violet accents.
- Premium typography and generous spacing.
- Cinematic lighting, depth, particles and orbital elements.
- Custom compositions instead of generic AI-generated layouts.
- Real 3D experiences using WebGL where appropriate.
- Avoid excessive gradients, glassmorphism and decorative animations.

## 3. Homepage structure

Maintain the following section order:

1. Navbar + Hero
2. Trusted By / Digital Capabilities Ticker
3. Our Services
4. Why Root Galaxy?
5. Our Process: From Idea to Orbit
6. Testimonials + FAQ
7. Final CTA
8. Footer

Core services:
- Web Development
- App Development
- SEO
- Digital Marketing

## 4. Technology architecture

Preferred technologies:
- React + Vite
- TypeScript
- Tailwind CSS
- Three.js
- React Three Fiber
- Drei
- GSAP + ScrollTrigger
- Motion
- Lenis
- Lucide React

Inspect the existing dependencies and configuration before making changes. Preserve compatible installed versions.

Use GSAP for complex scroll-driven sequences, React Three Fiber for 3D rendering, and Motion only where appropriate for UI interactions. Avoid competing animation systems controlling the same properties.

Do not introduce unnecessary dependencies or paid services.

## 5. 3D and animation standards

- Build cinematic, meaningful scroll-driven animations.
- Create smooth transitions between sections.
- Use procedural geometry and lightweight 3D assets.
- Maintain consistent lighting, colors and visual depth.
- Synchronize camera movement with scroll progress where appropriate.
- Avoid excessive WebGL canvases and unnecessary rendering.
- Clean up animation timelines, event listeners and rendering resources.
- Provide graceful fallbacks for unsupported WebGL environments.
- Respect reduced-motion preferences.

## 6. Performance and responsiveness

- Target smooth 60 FPS on capable devices.
- Optimize GPU usage, draw calls and particle counts.
- Adapt rendering quality to device capabilities.
- Lazy-load expensive components when appropriate.
- Support desktop, tablet and mobile.
- Prevent horizontal overflow and layout shifts.
- Maintain readable text and accessible interactions.
- Prioritize performance without unnecessarily sacrificing visual quality.

## 7. Development workflow

Development will happen through individual, sequential prompts.

For every task:

1. Read the existing project files.
2. Understand the current architecture.
3. Identify the scope of the requested changes.
4. Implement only the requested task.
5. Preserve previously completed functionality.
6. Check integration with existing components.
7. Run relevant validation and build checks.
8. Report the results.
9. Stop before beginning another phase.

Never build additional sections without explicit instructions.

## 8. Code protection

- Do not recreate the project.
- Do not create nested project folders.
- Do not overwrite working components unnecessarily.
- Do not change the technology stack without approval.
- Do not remove existing functionality to simplify implementation.
- Avoid duplicate components and styles.
- Use reusable components and centralized design tokens.
- Maintain clean, modular and type-safe code.
- Do not perform destructive file or Git operations without approval.

## 9. Content integrity

- Do not fabricate client names, testimonials, project results or company statistics.
- Clearly identify placeholder content.
- Do not invent contact information.
- Do not expose API keys or credentials.
- Do not claim that a contact form works unless its submission mechanism is implemented and verified.

## 10. Completion requirements

At the end of each task, provide a concise report containing:

- Changes implemented.
- Files created or modified.
- Dependencies added, if any.
- Build and validation results.
- Known issues or limitations.
- Any manual testing required.

Do not claim that untested functionality has been verified.

## 11. Primary objective

Create a distinctive, production-quality, immersive 3D website for Root Galaxy.

Prioritize visual excellence, smooth performance, maintainability and consistency over development speed.

Quality is more important than quantity.

Follow the current task prompt precisely and stop when its requirements are satisfied.
The development server is managed manually through VS Code.

Do not start or restart additional development server instances unless explicitly requested. Reuse the existing server for browser verification where possible.

Run production build and TypeScript validation as needed.

Preserve the existing project workspace and avoid unnecessary background processes.
