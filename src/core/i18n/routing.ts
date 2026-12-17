import { defineRouting } from "next-intl/routing";
import { env } from "@/core/config/env";
import { languages } from "./languages";

const locales = languages.map((language) => language.code);

export const routing = defineRouting({
  locales,
  defaultLocale:
    locales.find((code) => code === env.defaultLocale) ?? locales[0],
  localePrefix: "as-needed",
  localeDetection: false,
});
