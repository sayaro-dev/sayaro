import { cache } from "react";
import { client } from "@/lib/sanity";
import { aboutPageQuery, homePageQuery, siteSettingsQuery } from "@/lib/sanity-queries";
import { defaultAboutPage, defaultHomePage, defaultSiteSettings } from "@/lib/site-defaults";
import type { AboutPageContent, HomePageContent, SiteSettings } from "@/types/sanity";

// Defaults only show until the document is first published in /studio.
export const getSiteSettings = cache(
  async () =>
    (await client.fetch<SiteSettings | null>(siteSettingsQuery)) ?? defaultSiteSettings,
);

export const getAboutPage = async () =>
  (await client.fetch<AboutPageContent | null>(aboutPageQuery)) ?? defaultAboutPage;

export const getHomePage = async () =>
  (await client.fetch<HomePageContent | null>(homePageQuery)) ?? defaultHomePage;
