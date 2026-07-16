import type { Website } from "./types";
import { generateId } from "./id";

export function createSeedWebsites(): Website[] {
  const now = new Date().toISOString();
  return [
    {
      id: generateId(),
      name: "Marketing Site",
      url: "https://www.example.com",
      visibility: "visible",
      monthlyVisits: 18400,
      isStaging: false,
      hasDuplicateContent: false,
      createdAt: now,
    },
    {
      id: generateId(),
      name: "Old Staging Blog",
      url: "https://staging.example.com/blog",
      visibility: "visible",
      monthlyVisits: 12,
      isStaging: true,
      hasDuplicateContent: false,
      createdAt: now,
    },
    {
      id: generateId(),
      name: "Docs Portal",
      url: "https://docs.example.com",
      visibility: "visible",
      monthlyVisits: 3200,
      isStaging: false,
      hasDuplicateContent: true,
      createdAt: now,
    },
  ];
}
