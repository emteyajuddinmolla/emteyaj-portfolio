import type { Project, ProjectCategory } from "@/types";

/**
 * ---------------------------------------------------------------------------
 * PROJECTS
 * ---------------------------------------------------------------------------
 * All entries below are clearly labelled CONCEPT PROJECTS: self-directed
 * sample builds created to demonstrate approach and capabilities. They do not
 * represent real clients, paid work or measured business results.
 *
 * To add a real project:
 * 1. Duplicate an entry (or add a new object) and change the slug.
 * 2. Add screenshots to /public/images/projects and reference them here.
 * 3. Set `status` to "Concept project" or update the Project type if desired.
 * 4. Add `links.demo` / `links.repo` only for genuinely reachable URLs.
 */
export const projects: Project[] = [
  {
    slug: "ledgerly",
    name: "Ledgerly",
    category: "SaaS Dashboard",
    tagline: "A multi-tenant revenue dashboard that turns billing data into clear answers.",
    summary:
      "A concept SaaS dashboard that brings subscriptions, invoices and revenue reporting into one workspace for small finance teams.",
    year: "2026",
    status: "Concept project",
    featured: true,
    accent: "#EEF0FF",
    thumbnail: "/images/projects/ledgerly-dashboard.webp",
    thumbnailAlt:
      "Ledgerly dashboard showing revenue overview cards, a monthly revenue chart and recent invoices.",
    screenshots: [
      {
        src: "/images/projects/ledgerly-dashboard.webp",
        alt: "Ledgerly dashboard with revenue metrics, a bar chart and a recent invoices table.",
        caption: "Workspace overview: recurring revenue, active subscriptions and recent invoices.",
      },
      {
        src: "/images/projects/ledgerly-reports.webp",
        alt: "Ledgerly reports view showing revenue by plan and a customer health breakdown.",
        caption: "Reports view with date-range controls and revenue broken down by plan.",
      },
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Auth.js", "Tailwind CSS"],
    scope: "Product design, frontend, backend, database, deployment",
    overview:
      "Ledgerly is a concept for a multi-tenant SaaS dashboard that helps small finance teams understand revenue, churn and invoice health without exporting spreadsheets. It brings recurring billing data, customer records and reporting into a single calm workspace.",
    problem:
      "Small finance teams often stitch together billing exports, spreadsheets and manual notes to answer basic questions: which customers are growing, which invoices are overdue, and where revenue is leaking. The goal was a focused dashboard that answers those questions at a glance while keeping the underlying data model flexible enough for different subscription plans.",
    solution:
      "A role-aware web application with a normalised billing schema, server-side aggregations and a fast, uncluttered interface. Recurring revenue, refunds and invoice status are derived from ledger events rather than edited by hand, so every chart can be traced back to actual transactions.",
    contribution:
      "Product definition, interface design, frontend implementation, API design, database modelling and deployment configuration — a complete end-to-end build built as a self-directed concept.",
    frontend:
      "Built with the Next.js App Router and TypeScript. Server components fetch initial data while small client components handle date-range controls and chart tooltips. The interface uses a restrained design system with keyboard-accessible tables, considered empty and loading states, and layouts that collapse the sidebar into a slim navigation rail on smaller screens.",
    backend:
      "Route handlers expose a typed REST surface for invoices, customers and reports. Every handler validates input with Zod, checks the active workspace and role, and returns consistent error shapes. Aggregations are computed on the server and cached per workspace so the dashboard stays quick as data grows.",
    data:
      "PostgreSQL with Prisma models for workspaces, users, customers, subscriptions, invoices and ledger entries. Monetary values are stored as integers in minor units to avoid floating-point drift, and every record is scoped by workspace. Authentication uses Auth.js with database sessions and role-based permissions.",
    features: [
      {
        title: "Revenue overview",
        description: "Recurring revenue, active subscriptions and churn with an adjustable date range.",
      },
      {
        title: "Invoice health",
        description: "Filterable invoice list with paid, open and overdue states highlighted clearly.",
      },
      {
        title: "Customer history",
        description: "A single customer view combining plan changes, invoices and payment activity.",
      },
      {
        title: "Role-based access",
        description: "Owners, analysts and viewers each see only the workspaces and actions they should.",
      },
      {
        title: "Report exports",
        description: "Download the currently filtered report as CSV for accounting or analysis.",
      },
      {
        title: "Keyboard-friendly tables",
        description: "Sorting, filtering and row actions work without a mouse and announce state changes.",
      },
    ],
    links: {},
    seo: {
      title: "Ledgerly — SaaS dashboard concept",
      description:
        "A concept SaaS dashboard that turns billing data into revenue, invoice and customer insights. Built with Next.js, TypeScript, PostgreSQL and Prisma.",
    },
  },
  {
    slug: "aster-and-oak",
    name: "Aster & Oak",
    category: "E-commerce",
    tagline: "An editorial storefront for a small-batch homeware studio.",
    summary:
      "A concept e-commerce storefront pairing a photography-led catalogue with a short, trustworthy path from product to payment.",
    year: "2026",
    status: "Concept project",
    featured: true,
    accent: "#F4EFE6",
    thumbnail: "/images/projects/aster-storefront.webp",
    thumbnailAlt:
      "Aster & Oak storefront with a large editorial hero image and a row of ceramic homeware products.",
    screenshots: [
      {
        src: "/images/projects/aster-storefront.webp",
        alt: "Aster & Oak storefront homepage with an editorial heading, product photography and product cards.",
        caption: "Storefront home with a calm, editorial layout and a curated product grid.",
      },
      {
        src: "/images/projects/aster-product.webp",
        alt: "Aster & Oak product detail page showing a ceramic vase, price, variant selector and add-to-cart button.",
        caption: "Product detail page with gallery, variant selection and a persistent cart.",
      },
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe", "PostgreSQL", "Prisma"],
    scope: "Storefront design, frontend, backend, payments, database",
    overview:
      "Aster & Oak is a concept storefront for a small-batch homeware studio. It pairs an editorial, photography-led catalogue with a straightforward purchase flow, so a small range of products feels considered rather than crowded.",
    problem:
      "Small product ranges often get lost in dense marketplace templates. The objective was a calm storefront that gives each piece room to breathe, keeps product and inventory data easy to manage, and provides a checkout that feels native to the brand rather than bolted on.",
    solution:
      "A content-driven catalogue backed by a typed product model and Stripe Checkout. Collection pages, product variants and inventory are managed from structured data, while the frontend focuses on image quality, clear pricing and a short path from product to payment.",
    contribution:
      "Storefront design, component architecture, catalogue modelling, cart and checkout integration, and deployment setup.",
    frontend:
      "Next.js App Router renders product and collection pages on the server for fast first loads. Product galleries use next/image with responsive sizes, variant selection is a small client component, and the cart persists in a cookie-backed store so it survives reloads without requiring an account.",
    backend:
      "Server actions handle cart mutations, inventory checks and checkout-session creation. Availability is validated on the server before payment, and Stripe webhooks update order status and decrement inventory idempotently. All prices are calculated server-side from the catalogue, never trusted from the browser.",
    data:
      "PostgreSQL via Prisma stores products, variants, collections, orders and inventory levels, with Stripe as the payment system of record. Product media is delivered through the Next.js image optimiser with explicit dimensions to avoid layout shift.",
    features: [
      {
        title: "Curated collections",
        description: "Category and collection pages driven by structured product data.",
      },
      {
        title: "Product gallery",
        description: "Responsive photography with variant-aware pricing and availability.",
      },
      {
        title: "Persistent cart",
        description: "Cart state survives reloads and stays in sync across tabs.",
      },
      {
        title: "Stripe Checkout",
        description: "Hosted payment flow with server-calculated totals and webhook confirmation.",
      },
      {
        title: "Inventory checks",
        description: "Stock is verified on the server before a checkout session is created.",
      },
      {
        title: "Order status tracking",
        description: "Idempotent webhook handling keeps orders and inventory consistent.",
      },
    ],
    links: {},
    seo: {
      title: "Aster & Oak — E-commerce concept",
      description:
        "A concept e-commerce storefront for a small-batch homeware studio, built with Next.js, TypeScript, Stripe and PostgreSQL.",
    },
  },
  {
    slug: "marlow-studio",
    name: "Marlow Studio",
    category: "Business Website",
    tagline: "A quiet, image-led website for an architecture practice.",
    summary:
      "A concept business website that presents an architecture practice through a structured project archive and a direct inquiry flow.",
    year: "2026",
    status: "Concept project",
    featured: true,
    accent: "#EAF3EF",
    thumbnail: "/images/projects/marlow-home.webp",
    thumbnailAlt:
      "Marlow Studio homepage with a large architectural photograph, serif headline and project index.",
    screenshots: [
      {
        src: "/images/projects/marlow-home.webp",
        alt: "Marlow Studio homepage showing a wide architectural photograph and an introduction to the practice.",
        caption: "Homepage led by large imagery and restrained, editorial typography.",
      },
      {
        src: "/images/projects/marlow-project.webp",
        alt: "Marlow Studio project case study page with a photo grid, project facts and descriptive text.",
        caption: "Project case study with a photo essay, concise facts and next-project navigation.",
      },
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Resend"],
    scope: "Content architecture, design, frontend, SEO, contact integration",
    overview:
      "Marlow Studio is a concept website for a small architecture practice. It presents projects as a quiet, image-led archive, alongside a concise services page and a direct inquiry flow.",
    problem:
      "Architecture practices need a portfolio that feels as considered as their buildings, but many small studios have no in-house developer or content editor. The site needed to be easy to update, quick on mobile, and structured so individual projects are discoverable in search.",
    solution:
      "A content-first marketing site with a file-based project archive. Each project is a small bundle of structured content and images, so adding a case study is a matter of adding one folder. Pages are statically rendered and ship minimal JavaScript.",
    contribution:
      "Content architecture, visual design, frontend implementation, metadata and structured data, and the contact flow.",
    frontend:
      "Built with Next.js and Tailwind CSS. Typography and spacing carry the design; images are served responsively and lazy-loaded below the fold. The inquiry form is the only interactive element on most pages, keeping the bundle small and interactions fast.",
    backend:
      "The contact form posts to a server route that validates submissions, filters spam and sends a plain-text email through Resend. No database or account system is needed, which keeps the operational surface tiny.",
    data:
      "Projects are stored as typed content files with local images and validated at build time. The contact flow uses environment-based email credentials and stores no personal data.",
    features: [
      {
        title: "Project archive",
        description: "A filterable index of projects with typology, location and year metadata.",
      },
      {
        title: "Structured case studies",
        description: "Each project page combines a photo essay, facts and next-project navigation.",
      },
      {
        title: "Validated inquiry form",
        description: "Server-side validation, spam protection and honest success and error states.",
      },
      {
        title: "Responsive image pipeline",
        description: "Generated sizes and lazy loading keep pages fast on mobile connections.",
      },
      {
        title: "SEO foundations",
        description: "Per-page metadata, Open Graph previews, sitemap and structured data.",
      },
      {
        title: "Accessible navigation",
        description: "Keyboard-friendly mobile menu, visible focus states and reduced-motion support.",
      },
    ],
    links: {},
    seo: {
      title: "Marlow Studio — Business website concept",
      description:
        "A concept business website for an architecture practice, built with Next.js, TypeScript and Tailwind CSS.",
    },
  },
  {
    slug: "tempo",
    name: "Tempo",
    category: "Web Application",
    tagline: "A focused project board for small teams who just need to know what's next.",
    summary:
      "A concept project-management application combining a kanban board, task threads, activity history and simple role-based access.",
    year: "2026",
    status: "Concept project",
    featured: false,
    accent: "#F2EEF9",
    thumbnail: "/images/projects/tempo-board.webp",
    thumbnailAlt:
      "Tempo kanban board showing columns and task cards with assignees, labels and due dates.",
    screenshots: [
      {
        src: "/images/projects/tempo-board.webp",
        alt: "Tempo board view with three columns of task cards, avatars and coloured labels.",
        caption: "Board view with drag-and-drop ordering and quick task creation.",
      },
      {
        src: "/images/projects/tempo-task.webp",
        alt: "Tempo task detail panel showing description, assignee, due date, labels and comment history.",
        caption: "Task detail with comments, assignees and an activity trail.",
      },
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Auth.js", "Zod"],
    scope: "Product design, frontend, backend, database",
    overview:
      "Tempo is a concept project-management tool for small teams. It combines a lightweight kanban board with task threads, activity history and simple role-based access, keeping the feature set intentionally narrow.",
    problem:
      "Small teams often outgrow shared documents but do not need a heavyweight enterprise platform. The aim was a tool that makes it obvious who is doing what and what changed recently, without configuration overhead or a crowded interface.",
    solution:
      "A workspace-based web application with boards, columns and tasks stored relationally. Every mutation is validated on the server and written with an activity record, giving teams an audit trail and dependable state without complex infrastructure.",
    contribution:
      "Information architecture, interface design, frontend and backend implementation, database schema and deployment.",
    frontend:
      "Next.js App Router and TypeScript with optimistic UI for task moves and edits. A small client cache keeps the board responsive while server responses reconcile in the background. Keyboard shortcuts and focus management make task dialogs usable without a mouse.",
    backend:
      "Server actions and route handlers enforce workspace membership and role permissions. Input is validated with Zod on both sides, and every task or column change writes an activity entry inside a transaction.",
    data:
      "PostgreSQL with Prisma models for workspaces, members, boards, columns, tasks, comments and activity. Indexes support board queries ordered by position, and task ordering uses fractional positions so moving a card never renumbers the whole column.",
    features: [
      {
        title: "Kanban board",
        description: "Drag-and-drop columns and cards with ordering persisted on the server.",
      },
      {
        title: "Task details",
        description: "Assignees, due dates, labels, descriptions and comment history in one panel.",
      },
      {
        title: "Activity log",
        description: "Every meaningful change is recorded against the task and workspace.",
      },
      {
        title: "Role-based access",
        description: "Owners, admins and members get exactly the permissions they need.",
      },
      {
        title: "Optimistic updates",
        description: "Moves feel instant and reconcile with the server response in the background.",
      },
      {
        title: "Keyboard-friendly UI",
        description: "Dialogs trap focus, Escape closes them and shortcut hints are discoverable.",
      },
    ],
    links: {},
    seo: {
      title: "Tempo — Project management concept",
      description:
        "A concept project-management app with a kanban board, task threads, activity history and roles. Built with Next.js, TypeScript, PostgreSQL and Prisma.",
    },
  },
];

export const projectCategories: ProjectCategory[] = [
  "SaaS Dashboard",
  "E-commerce",
  "Business Website",
  "Web Application",
];

export function categorySlug(category: ProjectCategory | "All"): string {
  return category === "All" ? "all" : category.toLowerCase().replace(/\s+/g, "-");
}
