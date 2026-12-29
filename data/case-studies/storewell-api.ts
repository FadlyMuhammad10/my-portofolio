import { Blocks, Cpu, Database } from "lucide-react";
import { storewellProject } from "@/data/portfolio";
import type { CaseStudyImage } from "./types";

export const storewellCaseStudy = {
  project: storewellProject,
  title: "Storewell",
  eyebrow: "Full-Stack Case Study / E-Commerce & POS",
  description:
    "A full-stack e-commerce and Point of Sale (POS) software platform unifying online storefront orders and in-store checkout on a modular NestJS and TypeScript backend, MySQL relational persistence, and Redis caching.",
  technologies: storewellProject.technologies,
  overviewImage: {
    src: "/images/projects/storewell-api.png",
    alt: "Storewell NestJS REST API, MySQL, and Redis module preview",
    width: 1376,
    height: 768,
    caption: "Fig 1. NestJS service topology, MySQL persistence & Redis cache",
  } satisfies CaseStudyImage,
  // Replace with the real storefront/POS screenshot when available.
  applicationScreenshot: null as CaseStudyImage | null,
  screenshotPlaceholder: {
    title: "Storefront & POS Screenshot",
    description: "Storewell e-commerce & POS terminal preview coming soon.",
  },
  overview: {
    description:
      "Storewell is a full-stack e-commerce and Point of Sale (POS) software project built to unify online customer purchasing and in-store cashier checkout against a single source of inventory and order truth.",
    details: [
      {
        title: "E-Commerce & POS Workflows",
        description:
          "Supports storefront catalog browsing, cart and order checkout, alongside POS workflows for in-person item selection, order processing, and immediate stock updates.",
      },
      {
        title: "Problems Addressed",
        description:
          "Eliminates inventory drift between online and physical channels, prevents concurrent overselling through MySQL transactions, and keeps catalog reads fast using Redis caching.",
      },
    ],
  },
  architecture: {
    description:
      "Both the e-commerce storefront and POS interface communicate over versioned REST APIs with a modular NestJS and TypeScript backend. NestJS services coordinate transactional writes in MySQL and read-through caching in Redis.",
    image: {
      src: "/images/case-studies/storewell-api/storewell-architecture.png",
      alt: "Storewell full-stack system architecture connecting Storefront and POS frontend, NestJS REST API, MySQL database, and Redis cache",
      width: 1376,
      height: 768,
      caption:
        "Fig 2. End-to-end architecture across Storefront/POS UI, NestJS API, MySQL, and Redis",
    } satisfies CaseStudyImage,
    layers: [
      {
        title: "REST API Layer",
        icon: Blocks,
        description:
          "Versioned NestJS controllers with DTO validation, auth guards, and consistent error responses for storefront and POS clients.",
      },
      {
        title: "MySQL Database",
        icon: Database,
        description:
          "Normalized relational schema with ACID transactions for inventory reservation, POS sales, and order processing.",
      },
      {
        title: "Redis Cache",
        icon: Cpu,
        description:
          "Cache-aside catalog lookups, session/token handling, and explicit cache invalidation on stock or price updates.",
      },
    ],
  },
  frontend: [
    {
      title: "Next.js Storefront",
      description:
        "Shoppers can browse products by category or brand, review their cart, check out, and track orders from their account.",
    },
    {
      title: "React Back Office",
      description:
        "Store staff can manage product variants, adjust stock, and review orders in a React dashboard. Reusable tables and filters help them find individual products and orders.",
    },
    {
      title: "Storefront & POS Integration",
      description:
        "The storefront and point of sale use the same NestJS REST API for catalog lookups and order submission. Both interfaces can show validation errors returned by the API.",
    },
    {
      title: "State & Form Validation",
      description:
        "Redux Toolkit manages the storefront’s cart and checkout state. React Hook Form and Zod validate customer checkout details and staff inventory adjustments before submission.",
    },
  ],
  backend: [
    {
      title: "NestJS Modular Architecture",
      description:
        "Encapsulates domain areas (auth, products, inventory, orders, POS) into dedicated NestJS modules with explicit dependency injection boundaries.",
    },
    {
      title: "REST API & Business Logic",
      description:
        "Controllers map HTTP routes to service methods that enforce pricing rules, stock availability, and order state transitions.",
    },
    {
      title: "Authentication & Authorization",
      description:
        "Guards enforce authenticated access and role separation between storefront customers, POS cashiers, and administrative operations.",
    },
    {
      title: "Validation & Error Handling",
      description:
        "Validation pipes sanitize incoming payloads against TypeScript DTOs, while global exception filters return consistent structured error responses.",
    },
  ],
  database: [
    {
      title: "MySQL Inventory & Transactions",
      description:
        "Order processing and POS checkouts execute inside MySQL ACID transactions. Stock verification, inventory decrement, and order line-item creation succeed or roll back together to keep stock counts consistent across channels.",
    },
    {
      title: "Redis Caching & Invalidation",
      description:
        "Read-heavy product and catalog endpoints use a cache-aside pattern backed by Redis. Write operations that modify product details or inventory levels explicitly invalidate affected cache keys so storefront and POS clients see up-to-date data.",
    },
  ],
  challenges: [
    {
      title: "Inventory consistency & transactions",
      description:
        "Wrapped multi-step order and POS checkout mutations in MySQL transactions to prevent race conditions when concurrent requests target the same SKU.",
    },
    {
      title: "Caching & invalidation",
      description:
        "Paired short TTLs with targeted key eviction on product/stock mutations so Redis accelerates reads without serving stale availability.",
    },
    {
      title: "Frontend–backend contract & validation",
      description:
        "Standardized REST request DTOs and error payloads so both storefront and POS clients handle validation failures predictably.",
    },
  ],
  roadmap: [
    {
      title: "Implemented Scope",
      description:
        "Modular NestJS/TypeScript REST API, role-based authentication, DTO validation, MySQL transactional order & inventory management, and Redis cache-aside integration.",
    },
    {
      title: "Planned Improvements",
      description:
        "Offline-resilient POS queue synchronization, automated receipt/invoice generation workers, and expanded integration test coverage across checkout edge cases.",
    },
  ],
};
