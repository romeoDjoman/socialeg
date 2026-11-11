---
name: socialeg-frontend-architecture
description: Structure the Socialeg Next.js frontend around protected contexts, reusable layouts and server-enforced permissions.
---

# Socialeg frontend architecture

Use this skill for routes, layouts, component boundaries, data fetching and frontend authorization in Socialeg.

## Architecture rules

- Prefer Next.js App Router server components; add client components only for interactive browser state.
- Separate public, authentication and workspace route groups. Inside the workspace, compose employer/RH and employee/insured views around the active context.
- Treat the active context as server-derived. Never trust a route segment, local storage value or client-side role check as authorization.
- Keep business and legal decision logic out of UI components. The frontend renders results returned by a versioned, authorized backend contract.
- Use feature folders for domain assembly, `components/ui` for stable primitives and `components/layouts` for navigation shells.

## Required checks

- Each data request must be scoped by user, active context and permission server-side.
- Provide meaningful unauthorized and not-found responses without exposing another tenant’s existence.
- Prevent accidental transfer of personal employee data into employer pages by default.
- Keep legal-content status/source/version present in the view model when the UI displays legal content.

Before changing a repository, inspect its existing routing, style and test conventions and preserve them unless the user approves a migration.
