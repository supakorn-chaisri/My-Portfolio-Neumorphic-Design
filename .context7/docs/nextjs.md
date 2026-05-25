# Next.js 16+ Offline Reference Documentation

This document provides the latest API specs, architecture, and feature references for Next.js 16+, gathered from Context7.

## Next.js 16 Overview & App Router

### Implement Server Component with Data Fetching in Next.js

Source: https://github.com/vercel/next.js/blob/canary/docs/01-app/02-guides/migrating/app-router-migration.mdx

Demonstrates creating a Server Component in the app directory that fetches data asynchronously and passes it to a Client Component. This replaces legacy methods like getServerSideProps and getStaticProps with a simpler async/await pattern.

```tsx
// Import your Client Component
import HomePage from './home-page'

async function getPosts() {
  const res = await fetch('https://...')
  const posts = await res.json()
  return posts
}

export default async function Page() {
  // Fetch data directly in a Server Component
  const recentPosts = await getPosts()
  // Forward fetched data to your Client Component
  return <HomePage recentPosts={recentPosts} />
}
```

```jsx
// Import your Client Component
import HomePage from './home-page'

async function getPosts() {
  const res = await fetch('https://...')
  const posts = await res.json()
  return posts
}

export default async function Page() {
  // Fetch data directly in a Server Component
  const recentPosts = await getPosts()
  // Forward fetched data to your Client Component
  return <HomePage recentPosts={recentPosts} />
}
```

--------------------------------

### Dynamic Data Fetching in Next.js Server Components

Source: https://github.com/vercel/next.js/blob/canary/docs/01-app/02-guides/migrating/app-router-migration.mdx

Illustrates the App Router approach to dynamic fetching using async components and the fetch API with the no-store cache option. This pattern replaces getServerSideProps by colocating data fetching within the component.

```tsx
// `app` directory

// This function can be named anything
async function getProjects() {
  const res = await fetch(`https://...`, { cache: 'no-store' })
  const projects = await res.json()

  return projects
}

export default async function Dashboard() {
  const projects = await getProjects()

  return (
    <ul>
      {projects.map((project) => (
        <li key={project.id}>{project.name}</li>
      ))}
    </ul>
  )
}
```

```jsx
// `app` directory

// This function can be named anything
async function getProjects() {
  const res = await fetch(`https://...`, { cache: 'no-store' })
  const projects = await res.json()

  return projects
}

export default async function Dashboard() {
  const projects = await getProjects()

  return (
    <ul>
      {projects.map((project) => (
        <li key={project.id}>{project.name}</li>
      ))}
    </ul>
  )
}
```

--------------------------------

### Migrate Data Fetching to Next.js App Router

Source: https://github.com/vercel/next.js/blob/canary/docs/01-app/02-guides/migrating/app-router-migration.mdx

Demonstrates how to replace legacy data fetching methods with the fetch API and async Server Components. It covers static caching, dynamic fetching, and time-based revalidation patterns.

```tsx
export default async function Page() {
  // This request should be cached until manually invalidated.
  // Similar to `getStaticProps`.
  // `force-cache` is the default and can be omitted.
  const staticData = await fetch(`https://...`, { cache: 'force-cache' })

  // This request should be refetched on every request.
  // Similar to `getServerSideProps`.
  const dynamicData = await fetch(`https://...`, { cache: 'no-store' })

  // This request should be cached with a lifetime of 10 seconds.
  // Similar to `getStaticProps` with the `revalidate` option.
  const revalidatedData = await fetch(`https://...`, {
    next: { revalidate: 10 },
  })

  return <div>...</div>
}
```

```jsx
export default async function Page() {
  // This request should be cached until manually invalidated.
  // Similar to `getStaticProps`.
  // `force-cache` is the default and can be omitted.
  const staticData = await fetch(`https://...`, { cache: 'force-cache' })

  // This request should be refetched on every request.
  // Similar to `getServerSideProps`.
  const dynamicData = await fetch(`https://...`, { cache: 'no-store' })

  // This request should be cached with a lifetime of 10 seconds.
  // Similar to `getStaticProps` with the `revalidate` option.
  const revalidatedData = await fetch(`https://...`, {
    next: { revalidate: 10 },
  })

  return <div>...</div>
}
```

--------------------------------

### Access Server-Side Environment Variables in Next.js 16

Source: https://github.com/vercel/next.js/blob/canary/docs/01-app/02-guides/upgrading/version-16.mdx

Demonstrates accessing server-only environment variables directly within a Server Component in Next.js 16.

```tsx
async function fetchData() {
  const dbUrl = process.env.DATABASE_URL
  // Use for server-side operations only
  return await db.query(dbUrl, 'SELECT * FROM users')
}

export default async function Page() {
  const data = await fetchData()
  return <div>{/* render data */}</div>
}
```

### App Router > Overview

Source: https://github.com/vercel/next.js/blob/canary/docs/01-app/index.mdx

The **App Router** is a file-system based router that uses React's latest features such as Server Components, Suspense, and Server Functions. It represents the modern approach to routing in Next.js applications, leveraging contemporary React capabilities for building performant and scalable applications.

---

## Cache Components & use cache & PPR

### Cache Next.js Component Output with `use cache` (TypeScript/JavaScript)

Source: https://github.com/vercel/next.js/blob/canary/docs/01-app/03-api-reference/01-directives/use-cache.mdx

Use `use cache` within a component to cache its fetches or computations. The cache entry is reused if serialized props remain consistent.

```tsx
export async function Bookings({ type = 'haircut' }: BookingsProps) {
  'use cache'
  async function getBookingsData() {
    const data = await fetch(`/api/bookings?type=${encodeURIComponent(type)}`)
    return data
  }
  return //...
}

interface BookingsProps {
  type: string
}
```

```jsx
export async function Bookings({ type = 'haircut' }) {
  'use cache'
  async function getBookingsData() {
    const data = await fetch(`/api/bookings?type=${encodeURIComponent(type)}`)
    return data
  }
  return //...
}
```

--------------------------------

### Enable cacheComponents in next.config

Source: https://github.com/vercel/next.js/blob/canary/docs/01-app/03-api-reference/01-directives/use-cache.mdx

Enable the experimental Cache Components feature in your configuration file to use the "use cache" directive.

```typescript
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig
```

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
}

module.exports = nextConfig
```

--------------------------------

### Cache Next.js Route Layout with `use cache` (TypeScript/JavaScript)

Source: https://github.com/vercel/next.js/blob/canary/docs/01-app/03-api-reference/01-directives/use-cache.mdx

Add `use cache` to the top of your layout file to cache the entire route segment. This directive ensures the layout and its children are cached independently.

```tsx
'use cache'

export default async function Layout({ children }: { children: ReactNode }) {
  return <div>{children}</div>
}
```

```jsx
'use cache'

export default async function Layout({ children }) {
  return <div>{children}</div>
}
```

--------------------------------

### Cache non-deterministic operations in Next.js

Source: https://github.com/vercel/next.js/blob/canary/docs/01-app/01-getting-started/08-caching.mdx

Use 'use cache' directive to cache the result of non-deterministic operations like crypto.randomUUID(), so all users see the same value until revalidation occurs.

```tsx
export default async function Page() {
  'use cache'
  const buildId = crypto.randomUUID()
  return <p>Build ID: {buildId}</p>
}
```

--------------------------------

### Cache Next.js Route Page with `use cache` (TypeScript/JavaScript)

Source: https://github.com/vercel/next.js/blob/canary/docs/01-app/03-api-reference/01-directives/use-cache.mdx

Apply `use cache` to your page file to cache the page segment and any components imported into it. This caches the page's output, including data fetches.

```tsx
'use cache'

async function Users() {
  const users = await fetch('/api/users')
  // loop through users
}

export default async function Page() {
  return (
    <main>
      <Users />
    </main>
  )
}
```

```jsx
'use cache'

async function Users() {
  const users = await fetch('/api/users')
  // loop through users
}

export default async function Page() {
  return (
    <main>
      <Users />
    </main>
  )
}
```

---

## Turbopack, React Compiler & proxy.ts

### Update package.json scripts for Next.js 16 (after)

Source: https://github.com/vercel/next.js/blob/canary/docs/01-app/02-guides/upgrading/version-16.mdx

Simplified configuration for Next.js 16 where Turbopack is now the default bundler. Remove the --turbopack flag from dev and build scripts.

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}
```

--------------------------------

### React Compiler Configuration

Source: https://github.com/vercel/next.js/blob/canary/docs/01-app/02-guides/upgrading/version-16.mdx

Enable the stable React Compiler in Next.js 16 to automatically memoize components and reduce unnecessary re-renders. Configure via next.config.ts or next.config.js.

```APIDOC
## React Compiler Configuration

### Description
Enable the React Compiler in Next.js 16 configuration. The compiler automatically memoizes components, reducing unnecessary re-renders with zero manual code changes.

### Configuration Option
- **reactCompiler** (boolean) - Optional - Enable React Compiler (default: false)

### Configuration Example (TypeScript)
```ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactCompiler: true,
}

export default nextConfig
```

### Configuration Example (JavaScript)
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
}

module.exports = nextConfig
```

### Installation
Install the React Compiler Babel plugin:

```bash
npm install -D babel-plugin-react-compiler
```

### Notes
- Not enabled by default
- Expect higher compile times in development and during builds
- Relies on Babel for compilation
- Automatically memoizes components without manual code changes
```

--------------------------------

### Next.js 16 Upgrade Guide: Middleware to Proxy Migration

Source: https://github.com/vercel/next.js/blob/canary/next.js/docs/01-app/02-guides/upgrading/version-16.mdx

The official Next.js 16 upgrade documentation confirms that middleware.ts is renamed to proxy.ts. The named export 'middleware' becomes 'proxy', and config flags like skipMiddlewareUrlNormalize become skipProxyUrlNormalize. Notably, the edge runtime is NOT supported in proxy — if you need edge runtime (which next-intl's middleware traditionally uses), you must keep using middleware.ts. This is critical for next-intl users: the i18n/request.ts config location is a next-intl concern (not Next.js), and the 'Couldn't find next-intl config file' error comes from the next-intl package, not Next.js itself.

```markdown
## `middleware` to `proxy`

The `middleware` filename is deprecated, and has been renamed to `proxy` to clarify network boundary and routing focus.

The `edge` runtime is **NOT** supported in `proxy`. The `proxy` runtime is `nodejs`, and it cannot be configured. If you want to continue using the `edge` runtime, keep using `middleware`. We will follow up on a minor release with further `edge` runtime instructions.

```bash filename="Terminal"
# Rename your middleware file
mv middleware.ts proxy.ts
# or
mv middleware.js proxy.js
```

The named export `middleware` is also deprecated. Rename your function to `proxy`.

```ts filename="proxy.ts" switcher
export function proxy(request: Request) {}
```
```

--------------------------------

### Enable React Compiler in Next.js config

Source: https://github.com/vercel/next.js/blob/canary/docs/01-app/02-guides/upgrading/version-16.mdx

Configure the React Compiler in next.config.ts or next.config.js to enable automatic component memoization. Install babel-plugin-react-compiler as a dev dependency.

```TypeScript
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactCompiler: true,
}

export default nextConfig
```

```JavaScript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
}

module.exports = nextConfig
```

--------------------------------

### Turbopack configuration in Next.js 16 (top-level)

Source: https://github.com/vercel/next.js/blob/canary/docs/01-app/02-guides/upgrading/version-16.mdx

In Next.js 16, turbopack is moved to the top level of nextConfig. Update your configuration to use the new structure.

```typescript
import type { NextConfig } from 'next'

// Next.js 16 - turbopack at the top level of nextConfig
const nextConfig: NextConfig = {
  turbopack: {
    // options
  },
}

export default nextConfig
```

---

