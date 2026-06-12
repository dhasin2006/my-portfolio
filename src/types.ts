/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Skill {
  name: string;
  category: "Frontend" | "Backend" | "AI & Data Science" | "Tools & DevOps";
  level: number; // 0 to 100
  iconName: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  imageUrl: string;
  imageAlt: string;
  liveLink: string;
  githubLink: string;
  category: string;
}

export interface Experience {
  year: string;
  role: string;
  company: string;
  description: string;
  skills: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export interface ChatMessage {
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}
