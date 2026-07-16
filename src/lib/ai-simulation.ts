import type { AiSuggestion, Website } from "./types";

const LOW_TRAFFIC_THRESHOLD = 50;

/**
 * Rule-based local simulation of an "AI assistant" recommending whether a
 * site should be visible or hidden. This runs entirely in the browser
 * against the site's mock signal fields — it does not call any external
 * API or LLM. Callers are expected to label suggestions as simulated.
 */
export function getAiSuggestion(site: Website): AiSuggestion {
  const generatedAt = new Date().toISOString();

  if (site.isStaging) {
    return {
      recommended: "hidden",
      reason:
        "This looks like a staging environment — staging sites are usually kept hidden from visitors.",
      generatedAt,
    };
  }

  if (site.hasDuplicateContent) {
    return {
      recommended: "hidden",
      reason:
        "This site shares content with another visible site — hiding duplicates avoids confusing visitors.",
      generatedAt,
    };
  }

  if (site.monthlyVisits < LOW_TRAFFIC_THRESHOLD) {
    return {
      recommended: "hidden",
      reason:
        "Traffic is very low — hiding it keeps your public dashboard focused on active sites.",
      generatedAt,
    };
  }

  return {
    recommended: "visible",
    reason: "Looks active and unique — recommended to keep it visible.",
    generatedAt,
  };
}
