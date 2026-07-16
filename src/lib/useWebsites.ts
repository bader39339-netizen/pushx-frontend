"use client";

import { useCallback, useEffect, useReducer, useRef } from "react";
import type { NewWebsiteInput, VisibilityState, Website } from "./types";
import { generateId } from "./id";
import { getAiSuggestion } from "./ai-simulation";
import { loadWebsites, saveWebsites } from "./storage";
import { createSeedWebsites } from "./seed-data";

interface State {
  websites: Website[];
  isHydrated: boolean;
}

type Action =
  | { type: "HYDRATE"; websites: Website[] }
  | { type: "ADD"; website: Website }
  | { type: "REMOVE"; id: string }
  | { type: "SET_VISIBILITY"; id: string; visibility: VisibilityState }
  | { type: "AI_LOADING"; id: string }
  | { type: "AI_RESULT"; id: string; suggestion: Website["aiSuggestion"] };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "HYDRATE":
      return { websites: action.websites, isHydrated: true };
    case "ADD":
      return { ...state, websites: [...state.websites, action.website] };
    case "REMOVE":
      return {
        ...state,
        websites: state.websites.filter((w) => w.id !== action.id),
      };
    case "SET_VISIBILITY":
      return {
        ...state,
        websites: state.websites.map((w) =>
          w.id === action.id ? { ...w, visibility: action.visibility } : w
        ),
      };
    case "AI_LOADING":
      return {
        ...state,
        websites: state.websites.map((w) =>
          w.id === action.id ? { ...w, isAiLoading: true } : w
        ),
      };
    case "AI_RESULT":
      return {
        ...state,
        websites: state.websites.map((w) =>
          w.id === action.id
            ? { ...w, isAiLoading: false, aiSuggestion: action.suggestion }
            : w
        ),
      };
    default:
      return state;
  }
}

export function useWebsites() {
  const [state, dispatch] = useReducer(reducer, {
    websites: [],
    isHydrated: false,
  });
  const hasHydrated = useRef(false);

  useEffect(() => {
    if (hasHydrated.current) return;
    hasHydrated.current = true;
    const stored = loadWebsites();
    dispatch({ type: "HYDRATE", websites: stored ?? createSeedWebsites() });
  }, []);

  useEffect(() => {
    if (!state.isHydrated) return;
    saveWebsites(state.websites);
  }, [state.websites, state.isHydrated]);

  const addWebsite = useCallback((input: NewWebsiteInput) => {
    dispatch({
      type: "ADD",
      website: {
        id: generateId(),
        createdAt: new Date().toISOString(),
        visibility: "visible",
        ...input,
      },
    });
  }, []);

  const removeWebsite = useCallback((id: string) => {
    dispatch({ type: "REMOVE", id });
  }, []);

  const setVisibility = useCallback((id: string, visibility: VisibilityState) => {
    dispatch({ type: "SET_VISIBILITY", id, visibility });
  }, []);

  const loadExamples = useCallback(() => {
    createSeedWebsites().forEach((website) => dispatch({ type: "ADD", website }));
  }, []);

  const requestAiSuggestion = useCallback(
    (id: string) => {
      dispatch({ type: "AI_LOADING", id });
      const site = state.websites.find((w) => w.id === id);
      if (!site) return;
      const delay = 300 + Math.random() * 300;
      window.setTimeout(() => {
        const suggestion = getAiSuggestion(site);
        dispatch({ type: "AI_RESULT", id, suggestion });
      }, delay);
    },
    [state.websites]
  );

  return {
    websites: state.websites,
    isHydrated: state.isHydrated,
    addWebsite,
    removeWebsite,
    setVisibility,
    requestAiSuggestion,
    loadExamples,
  };
}
