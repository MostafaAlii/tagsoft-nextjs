// Read each variable by its full name so Next.js can inline it in the browser bundle.
export const env = {
  appName: process.env.NEXT_PUBLIC_APP_NAME || "Tagsoft",
  defaultLocale: process.env.NEXT_PUBLIC_DEFAULT_LOCALE || "ar",
  defaultTheme:
    process.env.NEXT_PUBLIC_DEFAULT_THEME === "dark"
      ? ("dark" as const)
      : ("light" as const),
  locales: (process.env.NEXT_PUBLIC_LOCALES || "ar,en")
    .split(",")
    .map((code) => code.trim()),
};
