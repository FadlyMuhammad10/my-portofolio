import { Database, Network, PanelsTopLeft } from "lucide-react";
import { goChatProject } from "@/data/portfolio";
import type { CaseStudyImage } from "./types";

export const goChatCaseStudy = {
  project: goChatProject,
  eyebrow: "Full-Stack Case Study / Real-Time Communication",
  description:
    "A full-stack real-time communication application combining a React and TypeScript client with a Go and Fiber backend, PostgreSQL persistence via GORM, WebSocket messaging, and native WebRTC peer-to-peer voice calling.",
  technologies: [
    "React",
    "TypeScript",
    "Go",
    "Fiber",
    "PostgreSQL",
    "GORM",
    "WebSocket",
    "Native WebRTC",
  ],
  overviewImage: {
    src: "/images/projects/go-chat-service.png",
    alt: "Go Chat Service Clean / Hexagonal Architecture and WebSocket / WebRTC preview",
    width: 1376,
    height: 768,
    caption: "Fig 1. Hexagonal backend core & real-time transport overview",
  } satisfies CaseStudyImage,
  // Add a real application screenshot here when it is available.
  applicationScreenshot: null as CaseStudyImage | null,
  screenshotPlaceholder: {
    title: "Application Screenshot",
    description: "React chat & WebRTC voice call preview coming soon.",
  },
  overview: {
    description:
      "Go Chat Service is a full-stack real-time communication application built to support instant text messaging, persistent conversation history, unread message tracking, and direct peer-to-peer voice calls in a single unified interface.",
    details: [
      {
        title: "Problems Addressed",
        description:
          "Separating HTTP request/response workflows from long-lived WebSocket state, preventing tight coupling between transport frameworks and business rules, and coordinating WebRTC voice signaling without external media SDKs.",
      },
      {
        title: "End-to-End Functionality",
        description:
          "Users authenticate via REST, load conversation lists and message history from PostgreSQL, exchange live messages and read receipts over WebSocket, and initiate browser-to-browser audio calls via native WebRTC.",
      },
    ],
  },
  architecture: {
    description:
      "The application pairs a typed React client with a Go backend organized using Clean / Hexagonal Architecture. Initial state hydration and authentication flow over Fiber REST endpoints, while real-time chat events and WebRTC call signaling share a persistent WebSocket connection.",
    image: {
      src: "/images/case-studies/go-chat-service/full-stack-flow.png",
      alt: "Full-stack data flow diagram connecting React TypeScript frontend, Go Fiber REST and WebSocket Hub, WebRTC peer signaling, and PostgreSQL GORM persistence",
      width: 1376,
      height: 768,
      caption:
        "Fig 2. Full-stack data flow across React, Fiber REST/WS, WebRTC, and PostgreSQL",
    } satisfies CaseStudyImage,
    layers: [
      {
        title: "React Client",
        icon: PanelsTopLeft,
        description:
          "TypeScript SPA managing auth state, REST history fetching, WebSocket event listeners, and browser RTCPeerConnection audio streams.",
      },
      {
        title: "Go Hexagonal Core",
        icon: Network,
        description:
          "Pure domain entities and service ports isolated from Fiber HTTP/WS inbound adapters and GORM outbound adapters.",
      },
      {
        title: "PostgreSQL & GORM",
        icon: Database,
        description:
          "Relational persistence for users, conversations, membership, messages, and per-member read/unread state.",
      },
    ],
  },
  frontend: [
    {
      title: "Auth & Application State",
      description:
        "Handles user login/registration against Fiber REST endpoints and maintains authenticated session state before opening the WebSocket transport.",
    },
    {
      title: "Conversation Management",
      description:
        "Renders conversation lists, active room selection, member context, and unread counts synchronized with backend read-tracking updates.",
    },
    {
      title: "Messaging & Synchronization",
      description:
        "Combines initial REST pagination for message history with incoming WebSocket message events to keep active timelines ordered and responsive.",
    },
    {
      title: "Voice Calls in Chat",
      description:
        "Users can answer a call, minimize it to a compact bar, and keep typing in the same conversation. A React hook manages microphone access and the WebRTC peer connection while the view changes.",
    },
  ],
  backend: [
    {
      title: "REST API & Authentication",
      description:
        "Fiber routes handle user authentication, conversation creation, and message history retrieval behind auth middleware.",
    },
    {
      title: "Domain, Service & Repository Layers",
      description:
        "Use-case services orchestrate conversation membership, message persistence, and read-receipt updates via repository interfaces implemented in GORM.",
    },
    {
      title: "WebSocket Hub & Client",
      description:
        "A central Hub tracks active Client connections, manages registration/unregistration channels, and broadcasts room messages without blocking slow readers.",
    },
    {
      title: "WebRTC Signaling Events",
      description:
        "Routes call-control payloads (call offer, answer, ICE candidates, and hangup signals) between target participants over the WebSocket Hub.",
    },
  ],
  challenges: [
    {
      title: "Real-time message synchronization",
      description:
        "Reconciled REST-fetched history with live WebSocket frames using deterministic message IDs and timestamps to avoid duplicate rendering in React.",
    },
    {
      title: "WebSocket connection lifecycle",
      description:
        "Isolated per-client read/write pumps in Go with explicit cleanup on disconnect so stale sockets never leak goroutines or block room broadcasts.",
    },
    {
      title: "WebRTC signaling & ICE exchange",
      description:
        "Multiplexed SDP offer/answer and trickle ICE candidate messages over the authenticated WebSocket channel, allowing React peers to negotiate NAT traversal cleanly.",
    },
  ],
  roadmap: [
    {
      title: "Implemented Scope",
      description:
        "Hexagonal Go backend, Fiber REST auth & history endpoints, PostgreSQL/GORM persistence with unread tracking, WebSocket Hub, peer-to-peer WebRTC voice signaling, and React/TypeScript UI.",
    },
    {
      title: "Planned Improvements",
      description:
        "Horizontal WebSocket fan-out via Redis Pub/Sub for multi-instance scaling, TURN server integration for strict symmetric NATs, and automated end-to-end tests.",
    },
  ],
};
