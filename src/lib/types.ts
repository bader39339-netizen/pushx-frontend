export type VisibilityState = "visible" | "hidden";

export interface AiSuggestion {
  recommended: VisibilityState;
  reason: string;
  generatedAt: string;
}

export interface Website {
  id: string;
  name: string;
  url: string;
  visibility: VisibilityState;
  monthlyVisits: number;
  isStaging: boolean;
  hasDuplicateContent: boolean;
  createdAt: string;
  aiSuggestion?: AiSuggestion;
  isAiLoading?: boolean;
}

export type NewWebsiteInput = Pick<
  Website,
  "name" | "url" | "monthlyVisits" | "isStaging" | "hasDuplicateContent"
>;
