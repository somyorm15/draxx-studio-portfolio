/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  coverImage: string;
  industry: string;
  description: string;
  technologies: string[];
  challenge: string;
  solution: string;
  processSteps: {
    title: string;
    description: string;
  }[];
  client: string;
  year: string;
  outcome: string;
  // Optional custom details for rich case studies
  overview?: string;
  designObjective?: string;
  creativeApproach?: string;
  keyDesignElements?: { title: string; description: string }[];
  finalOutcome?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ProcessStep {
  id: number;
  title: string;
  phase: string;
  description: string;
  badge: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  position: string;
  feedback: string;
  avatarUrl: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
}
