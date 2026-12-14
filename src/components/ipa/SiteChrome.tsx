import { Link } from "@tanstack/react-router";
import { Monitor, Moon, Sun } from "lucide-react";
import type { ReactNode } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTheme, type ThemeMode } from "@/hooks/use-theme";
import { supportedLanguages, useLanguage } from "@/lib/i18n";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="IPA Transcriber home">
      <span className="bg-brand font-ipa grid size-9 place-items-center rounded-xl text-xl text-primary-foreground shadow-glow">ə</span>
      <span className="font-display text-lg font-bold tracking-tight">IPA Transcriber</span>
    </Link>
  );
}

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const opts: { v: ThemeMode; icon: ReactNode; label: string }[] = [
    { v: "light", icon: <Sun className="size-4" />, label: t("light") },
    { v: "dark", icon: <Moon className="size-4" />, label: t("dark") },
    { v: "system", icon: <Monitor className="size-4" />, label: t("system") },
  ];
  return (
    <div role="radiogroup" aria-label={t("theme")} className="flex rounded-full border bg-card p-0.5">
      {opts.map((o) => (
        <button key={o.v} role="radio" aria-checked={theme === o.v} aria-label={o.label} title={o.label} onClick={() => setTheme(o.v)}
          className={`grid size-8 place-items-center rounded-full transition ${theme === o.v ? "bg-secondary text-secondary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
          {o.icon}
        </button>
      ))}
    </div>
  );
}

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <Select value={language} onValueChange={(value) => setLanguage(value as typeof language)}>
      <SelectTrigger aria-label={t("language")} className="w-[145px] rounded-full bg-card sm:w-[170px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end">
        {supportedLanguages.map(({ code, name }) => (
          <SelectItem key={code} value={code}>{name}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="mt-20 border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} IPA Transcriber. {t("footerBuilt")}</p>
        <nav aria-label={t("footerNav")} className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <Link to="/about" className="hover:text-foreground">{t("about")}</Link>
          <Link to="/manual" className="hover:text-foreground">{t("manual")}</Link>
          <Link to="/privacy" className="hover:text-foreground">{t("privacy")}</Link>
          <Link to="/contact" className="hover:text-foreground">{t("contact")}</Link>
        </nav>
      </div>
      <p className="border-t py-4 text-center text-sm text-muted-foreground">
        IPA Transcriber by{" "}
        <a href="https://velocityvibesystems.vercel.app" target="_blank" rel="noreferrer" className="font-medium text-foreground underline underline-offset-4 hover:text-primary">
          VelocityVibe Systems
        </a>
      </p>
    </footer>
  );
}

export function SimplePage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4"><Logo /><div className="flex items-center gap-2"><LanguageSwitcher /><ThemeSwitcher /></div></header>
      <main className="mx-auto max-w-2xl px-4 py-12">
        <h1 className="text-4xl font-bold">{title}</h1>
        <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
