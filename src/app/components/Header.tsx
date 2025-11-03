"use client";
import { useLanguage } from "../providers/LanguageProvider";
import './Header.module.scss'
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.scss";

export default function Header() {
  const { lang, setLang } = useLanguage();
  const pathname = usePathname();

  const nav: Record<string, { home: string; directory: string; register: string; about: string; faq: string }>= {
    en: { home: "Home", directory: "Directory", register: "Register", about: "About", faq: "FAQ" },
    de: { home: "Start", directory: "Verzeichnis", register: "Registrieren", about: "Über uns", faq: "FAQ" },
    fr: { home: "Accueil", directory: "Annuaire", register: "S'inscrire", about: "À propos", faq: "FAQ" },
  };
  const t = nav[lang] ?? nav.en;
  return (
    <header className={`${styles.header} border-bottom fixed-top`}>
      <nav className="navbar navbar-expand-lg navbar-light container">
        <Link className="navbar-brand d-flex align-items-center" href="/">
          <span className="border rounded d-inline-flex align-items-center justify-content-center mr-2" style={{width:28,height:28}}>🧩</span>
          <strong>Network Nutriteam</strong>
        </Link>

        {/* Collapsible menu placeholder (requires Bootstrap JS + jQuery/Popper if you want it functional) */}
        {/* <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button> */}

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item"><Link className={`nav-link ${pathname === '/' ? styles.active : ''}`} href="/">{t.home}</Link></li>
            <li className="nav-item"><Link className={`nav-link ${pathname?.startsWith('/directory') ? styles.active : ''}`} href="/directory">{t.directory}</Link></li>
            <li className="nav-item"><a className="nav-link" href="#">{t.register}</a></li>
            <li className="nav-item"><a className="nav-link" href="#">{t.about}</a></li>
            <li className="nav-item"><a className="nav-link" href="#">{t.faq}</a></li>
          </ul>
          <div className="d-none d-lg-flex align-items-center">
            <button className={`btn btn-link ${styles.langBtn} ${lang === 'de' ? styles.langActive : ''}`} onClick={() => setLang('de')}>DE</button>
            <button className={`btn btn-link ${styles.langBtn} ${lang === 'en' ? styles.langActive : ''}`} onClick={() => setLang('en')}>EN</button>
            <button className={`btn btn-link ${styles.langBtn} ${lang === 'fr' ? styles.langActive : ''}`} onClick={() => setLang('fr')}>FR</button>
          </div>
        </div>
      </nav>
    </header>
  );
}
