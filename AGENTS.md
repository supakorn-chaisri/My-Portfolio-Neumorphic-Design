# 🤖 Agent Coding Guidelines: Atomic Design & Context Boundaries

This document defines strict architectural constraints and directory organization rules for all AI agents and developers working on this project. These guidelines ensure our Neumorphic Portfolio codebase remains highly modular, scalable, and easy to maintain.

---

## 1. Context Boundaries & Directory Layout (`src/features/`)

To prevent dependency tangles and massive "god files," all project modules must belong to specific, isolated features under the `src/features/` directory.

### Directory Structure
```text
src/
├── app/                  # Next.js App Router (pages, layouts, global providers)
├── components/           # Global, shared UI components (not tied to specific features)
│   ├── atoms/
│   ├── molecules/
│   └── organisms/
├── features/             # Feature Modules (Context Boundaries)
│   ├── profile/          # Example feature: User profile & intro
│   │   ├── components/   # Feature-specific components
│   │   │   ├── atoms/
│   │   │   ├── molecules/
│   │   │   └── organisms/
│   │   ├── hooks/        # Feature-specific hooks
│   │   ├── assets/       # Feature-specific assets
│   │   └── index.ts      # Public API for this feature
│   └── portfolio/        # Example feature: Works, projects, experience
│       ├── components/
│       │   ├── atoms/
│       │   ├── molecules/
│       │   └── organisms/
│       └── index.ts
└── styles/               # Global CSS files (defining @theme)
```

### Context Boundary Rules
1. **Isolate Features**: A component inside `src/features/profile/` must NEVER directly import internal components or helpers from `src/features/portfolio/`.
2. **Public API (Barrel Exports)**: Each feature must expose a clean public interface via an `index.ts` file at its root. Other parts of the application should only import from this `index.ts` file (e.g., `import { ProfileCard } from '@/features/profile'`).
3. **Global Fallbacks**: Common reusable elements that don't belong to a specific feature (like standard buttons, icons, or navigation layouts) must reside in `src/components/`.

---

## 2. Atomic Design Architecture

We strictly enforce **Atomic Design** to prevent code duplication and ensure UI components are reusable, modular, and maintainable.

```mermaid
graph TD
    A[Atoms: Basic components] --> B[Molecules: Small assemblies]
    B --> C[Organisms: Complete modules]
    C --> D[Pages & Layouts]
    A --> C
```

### Component Categories

#### 1. Atoms (อะตอม)
* **Definition:** The absolute base elements of our UI. They cannot be broken down further without losing their function.
* **Neumorphic styling:** Define base shadows, bevels, active/inactive neumorphic states.
* **Examples:** `Button`, `Input`, `Icon`, `Text`, `Badge`.
* **Constraint:** Atoms must be stateless or manage only primitive local state (e.g., input values or hover flags). They must not fetch data.

#### 2. Molecules (โมเลกุล)
* **Definition:** Simple combinations of two or more atoms working together as a functional unit.
* **Examples:** `SearchInput` (Input atom + SearchIcon atom + ClearButton atom), `FormGroup` (Label atom + Input atom + ErrorMessage atom), `NeumorphicSocialLinks` (multiple Icon atoms grouped together).
* **Constraint:** Molecules should focus on self-contained layout and simple interactive behaviors. They must not fetch remote data.

#### 3. Organisms (ออร์แกนิซึม)
* **Definition:** Complex UI components composed of molecules and/or atoms. They represent a distinct, complete section of the interface.
* **Examples:** `ProfileCard`, `ProjectGrid`, `NeumorphicNavBar`, `ExperienceTimeline`.
* **Constraint:** Organisms manage interactive states, trigger event handlers, and can act as the integration point for custom hooks. They should not directly handle complex server logic, but can receive data passed down from Next.js Server Components.

---

## 3. Strict Development Constraints

> [!WARNING]
> **Anti-Pattern Prohibitions:**
> - **NO MONOLITHIC FILES:** Writing an entire page, sidebar, or major component block (containing forms, buttons, icons, lists) in a single file is strictly prohibited.
> - **MAX FILE LENGTH:** Any single UI component file should ideally not exceed **150 lines of code**. If it does, extract sub-elements into smaller atoms or molecules immediately.
> - **STRICT PROP TYPES:** All React components must be fully typed with TypeScript interfaces. Avoid `any`.

---

## 4. Verification Check for Agents

Before any agent writes or refactors a component, they must verify:
1. Did I read the latest Next.js 16 and Tailwind 4 specifications in `.context7/docs/`?
2. Does this element fit under a specific feature module (`src/features/`) or is it global (`src/components/`)?
3. Have I separated the UI into Atoms, Molecules, and Organisms instead of coding a monolithic segment?
4. Is this component file clean, focused, and under the 150-line limit?
