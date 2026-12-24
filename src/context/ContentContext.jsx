import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  CLASSIC_DANCES,
  DEFAULT_SECTIONS,
  EVENT_TYPES,
  GALLERY_ITEMS,
  HOME_PROGRAMS,
  INSTRUCTORS,
  TRADITIONAL_MUSIC
} from "../data/content";

const ContentContext = createContext(null);

const INITIAL_CONTENT = {
  sections: DEFAULT_SECTIONS,
  programs: HOME_PROGRAMS,
  dances: CLASSIC_DANCES,
  instruments: TRADITIONAL_MUSIC,
  instructors: INSTRUCTORS,
  gallery: GALLERY_ITEMS,
  eventTypes: EVENT_TYPES
};

export function ContentProvider({ children }) {
  const [content, setContent] = useState(INITIAL_CONTENT);
  const [loading, setLoading] = useState(true);

  const refreshContent = useCallback(async () => {
    try {
      const response = await fetch("/api/content");
      if (!response.ok) return;
      const data = await response.json();
      setContent({
        sections: { ...DEFAULT_SECTIONS, ...(data.sections || {}) },
        programs: Array.isArray(data.programs) ? data.programs : HOME_PROGRAMS,
        dances: Array.isArray(data.dances) ? data.dances : CLASSIC_DANCES,
        instruments: Array.isArray(data.instruments) ? data.instruments : TRADITIONAL_MUSIC,
        instructors: Array.isArray(data.instructors) ? data.instructors : INSTRUCTORS,
        gallery: Array.isArray(data.gallery) ? data.gallery : GALLERY_ITEMS,
        eventTypes: Array.isArray(data.eventTypes) ? data.eventTypes : EVENT_TYPES
      });
    } catch {
      // Retain default fallback content if API is temporarily unreachable
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshContent();
  }, [refreshContent]);

  return (
    <ContentContext.Provider value={{ ...content, loading, refreshContent }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error("useContent must be used within ContentProvider");
  }
  return ctx;
}
