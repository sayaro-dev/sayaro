"use client";

import { createContext, useContext } from "react";
import { defaultSiteSettings } from "@/lib/site-defaults";
import type { SiteSettings } from "@/types/sanity";

const SiteSettingsContext = createContext<SiteSettings>(defaultSiteSettings);

export const SiteSettingsProvider = SiteSettingsContext.Provider;

export const useSiteSettings = () => useContext(SiteSettingsContext);
