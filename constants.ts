
import { Category, Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    category: Category.DATA,
    text: "Is your core business data digitized and stored in accessible cloud formats?",
    description: "Evaluates the transition from manual/analog processes to digital data ecosystems."
  },
  {
    id: 2,
    category: Category.DATA,
    text: "Do you have a centralized system (CRM/ERP) to manage customer and operational data?",
    description: "Measures data accessibility and infrastructure maturity."
  },
  {
    id: 3,
    category: Category.CULTURE,
    text: "Is your team generally tech-savvy and open to trying new digital tools?",
    description: "Assesses the psychological safety and digital literacy of your workforce."
  },
  {
    id: 4,
    category: Category.CULTURE,
    text: "Is there internal interest or existing experimentation with AI tools (e.g., ChatGPT)?",
    description: "Measures organic adoption and curiosity within the organization."
  },
  {
    id: 5,
    category: Category.CULTURE,
    text: "Do you have at least one internal lead or partner capable of managing technical implementations?",
    description: "Evaluates whether you have the necessary human capital for technical project management."
  },
  {
    id: 6,
    category: Category.STRATEGY,
    text: "Have you identified specific business problems that AI could potentially solve?",
    description: "Tests for strategic intent vs. just following a trend."
  },
  {
    id: 7,
    category: Category.STRATEGY,
    text: "Is AI adoption discussed as a priority in your long-term business strategy?",
    description: "Evaluates executive buy-in and organizational alignment."
  },
  {
    id: 8,
    category: Category.STRATEGY,
    text: "Do you have a defined budget (or the ability to create one) for digital transformation?",
    description: "Measures financial readiness to invest in new technologies."
  },
  {
    id: 9,
    category: Category.GOVERNANCE,
    text: "Do you have clear policies regarding data privacy and customer information security?",
    description: "Assesses regulatory compliance and risk management basics."
  },
  {
    id: 10,
    category: Category.GOVERNANCE,
    text: "Are you aware of the ethical and legal implications of using AI in your specific industry?",
    description: "Measures readiness for responsible AI deployment."
  }
];

export const OPTIONS = [
  { label: 'Strongly Disagree', value: 0 },
  { label: 'Disagree', value: 1 },
  { label: 'Agree', value: 2 },
  { label: 'Strongly Agree', value: 3 }
];

export const RECOMMENDATIONS: Record<string, string[]> = {
  [Category.DATA]: [
    "Audit your data sources: Identify which spreadsheets can be migrated to a structured database.",
    "Implement a cloud storage strategy: Ensure all business-critical information is backed up and accessible via API.",
    "Centralize operations: Evaluate simple CRM/ERP solutions to eliminate data silos."
  ],
  [Category.CULTURE]: [
    "Launch an 'AI Pilot Program': Incentivize employees to find one task per week to improve using AI.",
    "Host a Digital Literacy Workshop: Bring in experts to teach basic prompt engineering and tool usage.",
    "Appoint an AI Champion: Identify a tech-forward staff member to lead internal tool discovery."
  ],
  [Category.STRATEGY]: [
    "Define your ROI: Pick one high-friction business process and calculate the cost of manual labor vs. automation.",
    "Market Research: Look at how competitors in your niche are using AI (e.g., customer service chatbots).",
    "Roadmap Creation: Map out a 12-month digital transformation plan with clear quarterly milestones."
  ],
  [Category.GOVERNANCE]: [
    "Draft an AI Usage Policy: Clearly define what tools employees can use with customer data.",
    "Legal Review: Consult with a tech-focused legal advisor to ensure GDPR/local privacy compliance.",
    "Ethics Assessment: Evaluate the potential for bias in any automated customer interaction tools."
  ]
};
