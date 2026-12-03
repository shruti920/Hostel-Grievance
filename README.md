# Hostel Grievance Portal

**A centralised complaint submission and tracking system for IIT Bhubaneswar hostels.**

[Live portal](https://hostelgrievance.webnd-iitbbs.in)

![Next.js](https://img.shields.io/badge/Next.js-18181B?style=flat-square&logo=nextdotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Appwrite](https://img.shields.io/badge/Appwrite-F02E65?style=flat-square&logo=appwrite&logoColor=white) ![NextAuth](https://img.shields.io/badge/NextAuth-475569?style=flat-square)

## Overview

Students can submit hostel complaints and follow their progress. Hall-level staff and wardens have dedicated tracking views, so grievances can be handled at the appropriate level. The project is intended to support an institute-wide student population rather than relying on informal complaint handoffs.

## Workflow

```mermaid
flowchart LR
    A["Student"] --> B["Google sign-in"]
    B --> C["Submit grievance"]
    C --> D[("Appwrite collections")]
    D --> E["Hall tracking"]
    D --> F["Warden tracking"]
    D --> G["Chief warden tracking"]
    E --> D
    D --> H["Student status view"]
```

- Student onboarding, complaint submission and tracking.
- Dedicated hall, warden and chief warden tracking pages.
- Google OAuth through NextAuth.
- Server-side complaint actions for resolution, reopening and hostel-specific retrieval.

## Repository stack

This public codebase uses Next.js App Router, TypeScript, NextAuth and the Appwrite Node SDK. It documents the implementation in this repository, which may differ from other deployment versions.

| Path | Purpose |
| --- | --- |
| [app/submit](app/submit) | Grievance submission |
| [app/track](app/track) | Student tracking |
| [app/hall-track](app/hall-track) | Hall tracking |
| [app/warden-track](app/warden-track) | Warden tracking |
| [app/chief-warden-track](app/chief-warden-track) | Chief warden tracking |
| [app/api](app/api) | API routes |
| [lib/actions.ts](lib/actions.ts) | User and complaint actions |
| [lib/auth.ts](lib/auth.ts) | OAuth configuration |
| [lib/appwrite.config.ts](lib/appwrite.config.ts) | Appwrite client configuration |

## Local development

```bash
git clone https://github.com/shruti920/Hostel-Grievance.git
cd Hostel-Grievance
npm ci
npm run dev
```

Before exercising authenticated features, configure a separate development Google OAuth application and Appwrite project. Review the environment variables in `lib/auth.ts` and `lib/actions.ts`, including `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `DATABASE_ID`, `USERS_COLLECTION_ID` and `COMPLAINTS_COLLECTION_ID`. Configure the Appwrite client for your development project. Never reuse institutional credentials or real student data in a local demo.

Open http://localhost:3000. Use `npm run build` to check the production build.

## Privacy

This is institutional software. Use synthetic complaints when demonstrating the project and do not publish student records, credentials or internal administrative screenshots.
