"use client";

import { Link } from "next-intl/navigation";
import { Menu, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { LanguageSwitcher } from "./language-switcher";
import { useTranslations } from "next-intl";

export function SiteHeader() {
  const t = useTranslations('SiteHeader');

  const navLinks = [
    { href: "/#", label: t('buyParts') },
    { href: "/sell", label: t('sellParts') },
    { href: "/#about", label: t('about') },
    { href: "/#contact", label: t('contact') },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Wrench className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block font-headline">Piecety</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-foreground/80 text-foreground/60"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">{t('toggleMenu')}</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="rtl:side-right">
              <Link href="/" className="flex items-center space-x-2 mb-6">
                <Wrench className="h-6 w-6 text-primary" />
                <span className="font-bold font-headline">Piecety</span>
              </Link>
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="transition-colors hover:text-foreground/80 text-foreground/60"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
        
        <div className="flex items-center md:hidden flex-grow justify-center">
            <Link href="/" className="flex items-center space-x-2">
                <Wrench className="h-6 w-6 text-primary" />
                <span className="font-bold font-headline">Piecety</span>
            </Link>
        </div>


        <div className="flex flex-1 items-center justify-end space-x-2">
          <LanguageSwitcher />
          <Button variant="ghost" asChild>
            <Link href="/login">{t('login')}</Link>
          </Button>
          <Button asChild variant="accent" className="font-bold hidden sm:inline-flex">
            <Link href="/sell">{t('sellPart')}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
