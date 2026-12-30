"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type DesignSampleId = "saas" | "campus";

interface DesignSampleContextValue {
  sample: DesignSampleId;
  setSample: (next: DesignSampleId) => void;
}

const DesignSampleContext = createContext<DesignSampleContextValue>({
  sample: "campus",
  setSample: () => {},
});

const STORAGE_KEY = "growthweave_design_sample_v1";

export function DesignSampleProvider({ children }: { children: React.ReactNode }) {
  const [sample, setSampleState] = useState<DesignSampleId>("campus");

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = params.get("design");
      if (fromUrl === "campus" || fromUrl === "saas") {
        setSampleState(fromUrl);
        return;
      }
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "campus" || saved === "saas") {
        setSampleState(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  const setSample = (next: DesignSampleId) => {
    setSampleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      const url = new URL(window.location.href);
      url.searchParams.set("design", next);
      window.history.replaceState({}, "", url.toString());
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <DesignSampleContext.Provider value={{ sample, setSample }}>
      {children}
    </DesignSampleContext.Provider>
  );
}

export function useDesignSample() {
  return useContext(DesignSampleContext);
}
