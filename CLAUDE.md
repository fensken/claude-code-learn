# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
bun dev          # Start Next.js dev server
bun build        # Production build
bun lint         # Run ESLint
npx convex dev   # Start Convex dev server (run alongside bun dev)
```

**Environment**: Requires `NEXT_PUBLIC_CONVEX_URL` environment variable for Convex connection.

## Conventions

- When creating a new page, add the link to the header

## Architecture

This is a Next.js 16 App Router application with Convex as the backend.

### Stack
- **Frontend**: Next.js 16 with React 19, Tailwind CSS v4
- **Backend**: Convex (real-time database + serverless functions)
- **UI Components**: shadcn/ui (base-mira style) with hugeicons icon library
- **AI Components**: From Vercel AI SDK registry (`https://registry.ai-sdk.dev/`)
- **AI**: Vercel AI SDK (`ai`, `@ai-sdk/gateway`)
- **Other**: Motion (animations), @xyflow/react (node graphs), shiki (syntax highlighting)

### Key Directories
- `app/` - Next.js App Router pages and layouts
- `convex/` - Convex backend functions and schema (file-based routing)
- `components/ui/` - shadcn/ui components
- `components/ai-elements/` - AI-specific UI components (chat, prompts, artifacts)
- `providers/` - React context providers (ConvexClientProvider wraps the app)
- `lib/utils.ts` - Utility functions including `cn()` for class merging

### Path Aliases
- `@/*` maps to project root

## Convex Guidelines

### Function Syntax
Always use the object syntax with explicit validators:
```typescript
import { query } from "./_generated/server";
import { v } from "convex/values";

export const myFunction = query({
  args: { name: v.string() },
  returns: v.string(),
  handler: async (ctx, args) => {
    return "Hello " + args.name;
  },
});
```

### HTTP Endpoints
Define in `convex/http.ts` with `httpAction`:
```typescript
import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
const http = httpRouter();
http.route({
  path: "/echo",
  method: "POST",
  handler: httpAction(async (ctx, req) => {
    const body = await req.bytes();
    return new Response(body, { status: 200 });
  }),
});
```

### Key Rules
- Always include `args` and `returns` validators on all functions
- Use `v.null()` for functions that return nothing (functions returning `undefined` implicitly return `null`)
- Use `internalQuery`/`internalMutation`/`internalAction` for private functions
- Use `query`/`mutation`/`action` for public API functions
- Do NOT use `filter()` in queries - use `withIndex()` instead
- Define schema in `convex/schema.ts`
- Actions cannot access `ctx.db` directly - call queries/mutations instead
- Add `"use node";` at top of files using Node.js built-in modules

### Function Calling
- `ctx.runQuery` - call a query from query, mutation, or action
- `ctx.runMutation` - call a mutation from mutation or action
- `ctx.runAction` - call an action from an action (only for crossing runtimes, e.g., V8 to Node)
- Always pass a `FunctionReference`, not the function directly
- When calling functions in the same file, add type annotation on return value for TypeScript circularity

### Function References
- Public functions: `api.module.function`
- Internal functions: `internal.module.function`
- Import from `convex/_generated/api`
- File-based routing: `convex/messages/access.ts` → `api.messages.access.functionName`

### Schema & Indexes
- Always include all index fields in index name (e.g., `by_field1_and_field2`)
- Index fields must be queried in order they are defined
- System fields `_id` (`v.id(tableName)`) and `_creationTime` (`v.number()`) are auto-added

### Queries
- Do NOT use `.filter()` - define an index and use `.withIndex()` instead
- Use `.unique()` for single document (throws if multiple match)
- Default order is ascending `_creationTime`; use `.order('asc')` or `.order('desc')`
- No `.delete()` on queries - use `.collect()` then iterate with `ctx.db.delete(row._id)`

### Mutations
- `ctx.db.replace(id, newDoc)` - fully replace document (throws if not exists)
- `ctx.db.patch(id, partialDoc)` - shallow merge updates (throws if not exists)

### Validators
- Use `v.int64()` instead of deprecated `v.bigint()`
- Use `v.record(keys, values)` for records (`v.map()` and `v.set()` not supported)
- Arrays can have at most 8192 values
- Objects can have at most 1024 entries; field names must not start with `$` or `_`

### TypeScript
- Use `Id<"tableName">` for document ID types (import from `convex/_generated/dataModel`)
- Use `as const` for string literals in discriminated unions
- Be strict with ID types: use `Id<"users">` not `string`

### Pagination
```typescript
import { paginationOptsValidator } from "convex/server";
export const list = query({
  args: { paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) => {
    return await ctx.db.query("messages").paginate(args.paginationOpts);
  },
});
```
Returns `{ page, isDone, continueCursor }`.

### Crons
Use `crons.interval` or `crons.cron` (not `crons.hourly`/`daily`/`weekly`):
```typescript
import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";
const crons = cronJobs();
crons.interval("job name", { hours: 2 }, internal.module.function, {});
export default crons;
```

### File Storage
- `ctx.storage.getUrl(fileId)` returns signed URL (or `null` if not exists)
- Query `_storage` system table for metadata: `ctx.db.system.get(fileId)`
- Files stored as `Blob` objects
