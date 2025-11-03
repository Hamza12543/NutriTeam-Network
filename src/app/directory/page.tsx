"use client";
import Footer from "../components/Footer";
import styles from "./page.module.scss";
import { useLanguage } from "../providers/LanguageProvider";
import { useEffect, useRef, useState } from "react";

export default function DirectoryPage() {
  const { lang } = useLanguage();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const [leafletReady, setLeafletReady] = useState(false);

  const copy: Record<string, {
    h1: string;
    sub: string;
    searchPlaceholder: string;
    searchAria: string;
    fitMap: string;
    selectAria: string;
    all: string; doctor: string; therapist: string; nutrition: string;
    count0: string;
    emptyTitle: string; emptyDesc: string;
    mapAria: string; mapBadge: string;
  }> = {
    en: {
      h1: "Find Healthcare Professionals",
      sub: "Search our directory of verified professionals across Europe",
      searchPlaceholder: "Search by name, city, or country...",
      searchAria: "Search by name, city, or country",
      fitMap: "Fit Map",
      selectAria: "Filter by category",
      all: "All Categories", doctor: "Doctor", therapist: "Therapist", nutrition: "Nutrition",
      count0: "0 professionals found",
      emptyTitle: "No professionals found",
      emptyDesc: "Try adjusting your search criteria or clearing filters to see more results.",
      mapAria: "Map placeholder", mapBadge: "mapbox",
    },
    de: {
      h1: "Gesundheitsfachpersonen finden",
      sub: "Durchsuchen Sie unser Verzeichnis verifizierter Fachpersonen in Europa",
      searchPlaceholder: "Suche nach Name, Stadt oder Land...",
      searchAria: "Suche nach Name, Stadt oder Land",
      fitMap: "Karte anpassen",
      selectAria: "Nach Kategorie filtern",
      all: "Alle Kategorien", doctor: "Ärzt:in", therapist: "Therapeut:in", nutrition: "Ernährung",
      count0: "0 Fachpersonen gefunden",
      emptyTitle: "Keine Fachpersonen gefunden",
      emptyDesc: "Passen Sie die Suche an oder setzen Sie Filter zurück, um mehr Ergebnisse zu sehen.",
      mapAria: "Kartenplatzhalter", mapBadge: "mapbox",
    },
    fr: {
      h1: "Trouver des professionnels de santé",
      sub: "Recherchez dans notre annuaire de professionnels vérifiés en Europe",
      searchPlaceholder: "Rechercher par nom, ville ou pays...",
      searchAria: "Rechercher par nom, ville ou pays",
      fitMap: "Ajuster la carte",
      selectAria: "Filtrer par catégorie",
      all: "Toutes les catégories", doctor: "Médecin", therapist: "Thérapeute", nutrition: "Nutrition",
      count0: "0 professionnels trouvés",
      emptyTitle: "Aucun professionnel trouvé",
      emptyDesc: "Essayez de modifier vos critères ou de réinitialiser les filtres pour voir plus de résultats.",
      mapAria: "Espace réservé à la carte", mapBadge: "mapbox",
    },
  };

  const t = copy[lang] ?? copy.en;

  // Load Leaflet CSS/JS from CDN and initialize the map once
  useEffect(() => {
    if (typeof window === "undefined") return;
    // If Leaflet already present, mark ready
    if ((window as any).L) {
      setLeafletReady(true);
      return;
    }

    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    css.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
    css.crossOrigin = "";
    document.head.appendChild(css);

    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.integrity = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";
    script.crossOrigin = "";
    script.onload = () => setLeafletReady(true);
    document.body.appendChild(script);

    return () => {
      // do not remove assets to allow caching across navigations
    };
  }, []);

  // Initialize the map when Leaflet is ready
  useEffect(() => {
    if (!leafletReady || !mapContainerRef.current || mapRef.current) return;
    const L = (window as any).L;
    if (!L) return;

    const map = L.map(mapContainerRef.current, {
      zoomControl: true,
      attributionControl: true,
    });
    map.setView([54.5260, 15.2551], 4); // Europe

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    mapRef.current = map;
  }, [leafletReady]);

  const handleFitMap = () => {
    const map = mapRef.current;
    if (map && typeof map.setView === "function") {
      map.setView([54.5260, 15.2551], 4);
    }
  };
  return (
    <main className={styles.wrapper}>
      <div className="container">
        {/* Heading */}
        <header className={styles.header}>
          <h1>{t.h1}</h1>
          <p>{t.sub}</p>
        </header>

        {/* Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.searchWrap}>
            <span className={styles.searchIcon} aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" stroke="currentColor" strokeWidth="2"/><path d="m21 21-4.3-4.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            </span>
            <input className={styles.search} type="text" placeholder={t.searchPlaceholder} aria-label={t.searchAria} />
          </div>
          <div className={styles.filters}>
            <button className={`btn btn-light btn-sm ${styles.fitMap}`} onClick={handleFitMap}>{t.fitMap}</button>
            <select className={`form-select form-select-sm ${styles.select}`} aria-label={t.selectAria}>
              <option value="">{t.all}</option>
              <option>{t.doctor}</option>
              <option>{t.therapist}</option>
              <option>{t.nutrition}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results + Map */}
      <section className={styles.resultsSection}>
        <div className="container-fluid">
          <div className="row g-0">
            {/* Left: results/empty state */}
            <div className="col-lg-4">
              <div className={styles.resultsPane}>
                <div className={styles.count}>{t.count0}</div>
                <div className={styles.empty}>
                  <div className={styles.pin} aria-hidden="true">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none"><path d="M12 22s7-6.4 7-12a7 7 0 1 0-14 0c0 5.6 7 12 7 12Z" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2"/></svg>
                  </div>
                  <h3>{t.emptyTitle}</h3>
                  <p>{t.emptyDesc}</p>
                </div>
              </div>
            </div>

            {/* Right: map placeholder */}
            <div className="col-lg-8">
              <div className={styles.map} role="img" aria-label={t.mapAria}>
                {/* Map container */}
                <div ref={mapContainerRef} style={{height:'100%', width:'100%'}} />
                {!leafletReady && <div className={styles.mapBadge}>{t.mapBadge}</div>}
              </div>
            </div>
          </div>
        </div>
      </section>
       <Footer/>
    </main>
   
  );
}
