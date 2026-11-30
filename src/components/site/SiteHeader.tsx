import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/respira-logo.png.asset.json";
import { cn } from "@/lib/utils";

const SITE = "https://respiracomunicacao.com.br";
const nav = [
  { label: "Home", href: `${SITE}/` },
  { label: "Sobre", href: `${SITE}/sobre/` },
  { label: "Serviços", href: `${SITE}/#servicos` },
  { label: "Portfólio", href: `${SITE}/#portfolio` },
  { label: "Blog", href: `${SITE}/blog/` },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "bg-background/90 shadow-sm backdrop-blur-md" : "bg-background/0",
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <a href={`${SITE}/`} aria-label="Respira Comunicação">
          <img src={logo.url} alt="Respira agência de marketing" width={180} height={53} className="h-10 w-auto" />
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <a key={n.label} href={n.href} className="nav-link text-sm font-medium text-foreground/80 hover:text-primary">
              {n.label}
            </a>
          ))}
          <Link to="/cases" className="nav-link text-sm font-semibold text-primary" activeProps={{ "aria-current": "page" }}>
            Cases
          </Link>
          <a
            href="https://forms.gle/MQB7bw2xxHkpvqaLA"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-105"
          >
            Fale conosco
          </a>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Fechar menu" : "Abrir menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-4 bg-background px-6 pb-6 md:hidden">
          {nav.map((n) => (
            <a key={n.label} href={n.href} className="font-medium">
              {n.label}
            </a>
          ))}
          <Link to="/cases" className="font-semibold text-primary" onClick={() => setOpen(false)}>
            Cases
          </Link>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <p className="text-2xl font-bold">respira</p>
          <p className="mt-3 max-w-xs text-sm text-ink-foreground/70">
            Atendimento 360° que oxigena a sua empresa. Construir marcas de valor, a partir de seus reais valores.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Navegue</p>
          <ul className="mt-3 space-y-2 text-ink-foreground/70">
            {nav.map((n) => (
              <li key={n.label}>
                <a href={n.href} className="hover:text-accent">{n.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Redes</p>
          <ul className="mt-3 space-y-2 text-ink-foreground/70">
            <li><a className="hover:text-accent" href="https://www.instagram.com/respiracomunicacao/" target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a className="hover:text-accent" href="https://www.facebook.com/Respiracomunicacao" target="_blank" rel="noreferrer">Facebook</a></li>
            <li><a className="hover:text-accent" href="https://www.linkedin.com/company/81310312/" target="_blank" rel="noreferrer">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-ink-foreground/10 py-6 text-center text-xs text-ink-foreground/50">
        © {new Date().getFullYear()} Respira Comunicação
      </p>
    </footer>
  );
}
