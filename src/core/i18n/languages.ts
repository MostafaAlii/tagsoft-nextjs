import { env } from "@/core/config/env";

// Every language here needs a messages/<code>.json file.
const supported = [
  { code: "ar", name: "العربية", dir: "rtl" },
  { code: "en", name: "English", dir: "ltr" },
  { code: "fr", name: "Français", dir: "ltr" },
] as const;

// Later this list comes from the languages API.
const enabled = supported.filter((language) =>
  env.locales.includes(language.code),
);
export const languages = enabled.length ? enabled : [...supported];
