/**
 * Only the production microchef.app project may be indexed. Every other
 * deployment (this demo, previews, local builds) is noindex, so a copy of the
 * site never competes with the real one in search.
 */
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "";

export const indexable = /(^|\.)microchef\.app$/.test(productionHost);

export const siteUrl = productionHost
  ? `https://${productionHost}`
  : "http://localhost:3000";

export const supportEmail = "Support@microchef.app";

export const title = "MicroChef: recipes from the ingredients you have";

export const description =
  "MicroChef is an iPhone app. Photograph your ingredients, get three recipes with estimated calories and macros, and keep a food diary with Sizzle, your little chef.";
