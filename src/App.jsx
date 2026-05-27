import { useState, useEffect, useRef, useCallback } from "react";

const colors = {
  gold: "#C9A84C",
  goldLight: "#F0D080",
  goldDark: "#8B6914",
  navy: "#0A1628",
  navyMid: "#132240",
  navyLight: "#1E3560",
  cream: "#FAF7F0",
  creamDark: "#EDE8DC",
  text: "#1A1208",
  textMuted: "#5A5040",
  white: "#FFFFFF",
};

const formations = [
  { nom: "Anglais", duree: "9 mois", fraisEntree: 3000, fraisMensuels: 500, icon: "🌐", desc: "Maîtrisez la langue internationale pour ouvrir les portes du monde professionnel.", categorie: "Langues" },
  { nom: "Cosmétologie Moderne", duree: "Variable", fraisEntree: 5000, fraisMensuels: 600, icon: "✨", desc: "Art et science de la beauté : soins, techniques modernes et tendances actuelles.", categorie: "Beauté" },
  { nom: "Cuisine & Pâtisserie", duree: "9 mois", fraisEntree: 5000, fraisMensuels: 600, icon: "👨‍🍳", desc: "Des techniques culinaires classiques aux créations pâtissières raffinées.", categorie: "Gastronomie" },
  { nom: "Carrelage", duree: "8 mois", fraisEntree: 3500, fraisMensuels: 450, icon: "🏗️", desc: "Maîtrisez l'art du carrelage pour des finitions parfaites et durables.", categorie: "Construction" },
  { nom: "Plombier Sanitaire", duree: "Variable", fraisEntree: 3500, fraisMensuels: 450, icon: "🔧", desc: "Installation et maintenance des systèmes sanitaires essentiels.", categorie: "Construction" },
  { nom: "Décoration Événementielle", duree: "6 mois", fraisEntree: 4000, fraisMensuels: 600, icon: "🎪", desc: "Créez des ambiances inoubliables pour tout type d'événements.", categorie: "Arts" },
  { nom: "Crochet", duree: "6 mois", fraisEntree: 3000, fraisMensuels: 350, icon: "🧶", desc: "Apprenez l'art du crochet pour créer des œuvres artisanales uniques.", categorie: "Artisanat" },
  { nom: "Auto École", duree: "3 mois", fraisEntree: 3500, fraisMensuels: null, icon: "🚗", desc: "Formation complète à la conduite automobile en toute sécurité.", categorie: "Conduite" },
  { nom: "Gestion & Création d'Entreprise", duree: "Variable", fraisEntree: 4500, fraisMensuels: null, icon: "📊", desc: "Tous les outils pour créer et gérer votre entreprise avec succès.", categorie: "Business" },
  { nom: "Entrepreneuriat", duree: "Variable", fraisEntree: 4500, fraisMensuels: null, icon: "🚀", desc: "Développez l'esprit entrepreneur pour transformer vos idées en réalité.", categorie: "Business" },
];

const valeurs = [
  { icon: "🎓", titre: "Formation Solide", desc: "Des programmes adaptés aux réalités du marché haïtien et international." },
  { icon: "🤝", titre: "Accompagnement", desc: "Un suivi personnalisé pour chaque apprenant tout au long de sa formation." },
  { icon: "💡", titre: "Innovation", desc: "Des ateliers pratiques favorisant l'expérience concrète et créative." },
  { icon: "🦅", titre: "Excellence", desc: "Une culture de discipline, d'éthique et de persévérance ancrée dans nos valeurs." },
];

// ── Placeholder images – remplacez src par vos vraies URLs ──
const gallerySlides = [
  {
    src: "photo_1.jpg",
    caption: "Nos apprenants en action",
    sub: "Chaque jour, la jeunesse haïtienne construit son avenir",
  },
  {
    src: "photo_2.jpg",
    caption: "Formations pratiques",
    sub: "Des ateliers concrets pour des compétences réelles",
  },
  {
    src: "photo_3.jpg",
    caption: "Stage",
    sub: "L'excellence à portée de main",
  },  {
    src: "photo_4.jpg",
    caption: "Nos apprenants en action",
    sub: "Chaque jour, la jeunesse haïtienne construit son avenir",
  },
  {
    src: "photo_5.jpg",
    caption: "Cosmetologie en Action",
    sub: "Des ateliers concrets pour des compétences réelles",
  },
  {
    src: "photo_6.jpg",
    caption: "Decoration",
    sub: "La beaute avant tout",
  },
  {
    src: "photo_7.jpg",
    caption: "Onglerie",
    sub: "C'est une question d'excellence",
  },
  {
    src: "photo_8.jpg",
    caption: "Formations pratiques",
    sub: "Des ateliers concrets pour des compétences réelles",
  },
  {
    src: "photo_9.jpg",
    caption: "Graduation",
    sub: "En grande pompe",
  },  {
    src: "photo_10.jpg",
    caption: "Nos apprenants en action",
    sub: "Chaque jour, la jeunesse haïtienne construit son avenir",
  },
  {
    src: "photo_11.jpg",
    caption: "Serigraphie",
    sub: "La beaute reside dans tout",
  },

];

/* ─────────────────────────────────────────
   IMAGE CAROUSEL COMPONENT
───────────────────────────────────────── */
function ImageCarousel() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [dragStart, setDragStart] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);
  const total = gallerySlides.length;

  const goTo = useCallback((index) => {
    if (animating) return;
    setAnimating(true);
    setCurrent((index + total) % total);
    setTimeout(() => setAnimating(false), 600);
  }, [animating, total]);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(next, 4500);
    }
    return () => clearInterval(intervalRef.current);
  }, [next, isPaused]);

  const handleDragStart = (e) => setDragStart(e.clientX ?? e.touches?.[0]?.clientX);
  const handleDragEnd = (e) => {
    if (dragStart === null) return;
    const end = e.clientX ?? e.changedTouches?.[0]?.clientX ?? dragStart;
    const diff = dragStart - end;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
    setDragStart(null);
  };

  return (
    <section
      style={{
        background: colors.navyMid,
        padding: "5rem 0",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Decorative top border */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "4px", background: `linear-gradient(90deg, ${colors.gold}, ${colors.goldLight}, ${colors.gold})` }} />

      {/* Section header */}
      <div style={{ textAlign: "center", marginBottom: "2.5rem", padding: "0 2rem" }}>
        <div style={{
          display: "inline-block",
          background: "rgba(201,168,76,0.12)",
          border: `1px solid rgba(201,168,76,0.35)`,
          borderRadius: "20px",
          padding: "0.3rem 1.1rem",
          color: colors.gold,
          fontSize: "0.75rem",
          fontWeight: "bold",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          marginBottom: "1rem",
        }}>
          Notre Centre en Images
        </div>
        <h2 style={{
          fontFamily: "'Georgia', serif",
          fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
          color: colors.white,
          margin: "0 0 0.5rem",
        }}>
          La vie au <span style={{ color: colors.gold }}>CPFC</span>
        </h2>
        <div style={{ width: "60px", height: "3px", background: colors.gold, margin: "0.75rem auto 0", borderRadius: "2px" }} />
      </div>

      {/* Carousel track */}
      <div
        style={{
          position: "relative",
          maxWidth: "960px",
          margin: "0 auto",
          padding: "0 4rem",
          userSelect: "none",
        }}
      >
        {/* Main image frame */}
        <div
          style={{
            position: "relative",
            borderRadius: "12px",
            overflow: "hidden",
            border: `2px solid rgba(201,168,76,0.35)`,
            boxShadow: `0 20px 60px rgba(0,0,0,0.5)`,
            cursor: "grab",
            aspectRatio: "16/9",
          }}
          onMouseDown={handleDragStart}
          onMouseUp={handleDragEnd}
          onTouchStart={handleDragStart}
          onTouchEnd={handleDragEnd}
        >
          {gallerySlides.map((slide, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                inset: 0,
                opacity: i === current ? 1 : 0,
                transition: "opacity 0.6s cubic-bezier(0.4,0,0.2,1)",
                pointerEvents: i === current ? "auto" : "none",
              }}
            >
              <img
                src={slide.src}
                alt={slide.caption}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  transform: i === current ? "scale(1)" : "scale(1.04)",
                  transition: "transform 4.5s ease-out",
                }}
                draggable={false}
              />
              {/* Gradient overlay */}
              <div style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(10,22,40,0.82) 0%, rgba(10,22,40,0.15) 55%, transparent 100%)",
              }} />
              {/* Caption */}
              <div style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "1.5rem 2rem",
                transform: i === current ? "translateY(0)" : "translateY(12px)",
                opacity: i === current ? 1 : 0,
                transition: "all 0.5s ease 0.2s",
              }}>
                <div style={{
                  display: "inline-block",
                  background: colors.gold,
                  color: colors.navy,
                  fontSize: "0.68rem",
                  fontWeight: "bold",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  padding: "0.2rem 0.7rem",
                  borderRadius: "3px",
                  marginBottom: "0.5rem",
                }}>
                  {i + 1} / {total}
                </div>
                <div style={{
                  color: colors.white,
                  fontFamily: "'Georgia', serif",
                  fontSize: "clamp(1rem, 2.5vw, 1.35rem)",
                  fontWeight: "bold",
                  lineHeight: 1.3,
                  textShadow: "0 2px 8px rgba(0,0,0,0.4)",
                }}>
                  {slide.caption}
                </div>
                <div style={{
                  color: "rgba(240,208,128,0.85)",
                  fontSize: "0.82rem",
                  marginTop: "0.25rem",
                }}>
                  {slide.sub}
                </div>
              </div>
            </div>
          ))}

          {/* Upload hint overlay – visible uniquement si on garde les placeholders */}
          <div style={{
            position: "absolute",
            top: "1rem",
            right: "1rem",
            background: "rgba(10,22,40,0.7)",
            border: `1px solid rgba(201,168,76,0.4)`,
            borderRadius: "6px",
            padding: "0.4rem 0.75rem",
            color: colors.goldLight,
            fontSize: "0.7rem",
            backdropFilter: "blur(4px)",
          }}>
       
          </div>
        </div>

        {/* Prev / Next arrows */}
        {[
          { dir: "prev", label: "‹", action: prev, side: { left: 0 } },
          { dir: "next", label: "›", action: next, side: { right: 0 } },
        ].map(({ dir, label, action, side }) => (
          <button
            key={dir}
            onClick={action}
            style={{
              position: "absolute",
              top: "50%",
              transform: "translateY(-50%)",
              ...side,
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              background: colors.gold,
              color: colors.navy,
              border: "none",
              fontSize: "1.5rem",
              fontWeight: "bold",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
              transition: "all 0.2s",
              lineHeight: 1,
            }}
            onMouseEnter={e => { e.currentTarget.style.background = colors.goldLight; e.currentTarget.style.transform = "translateY(-50%) scale(1.1)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = colors.gold; e.currentTarget.style.transform = "translateY(-50%) scale(1)"; }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Dot indicators */}
      <div style={{ display: "flex", justifyContent: "center", gap: "0.6rem", marginTop: "1.75rem" }}>
        {gallerySlides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            style={{
              width: i === current ? "28px" : "8px",
              height: "8px",
              borderRadius: "4px",
              background: i === current ? colors.gold : "rgba(201,168,76,0.3)",
              border: "none",
              cursor: "pointer",
              transition: "all 0.35s ease",
              padding: 0,
            }}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div style={{
        maxWidth: "960px",
        margin: "1.25rem auto 0",
        padding: "0 4rem",
      }}>
        <div style={{
          height: "2px",
          background: "rgba(201,168,76,0.15)",
          borderRadius: "2px",
          overflow: "hidden",
        }}>
          <div
            key={current}
            style={{
              height: "100%",
              background: colors.gold,
              borderRadius: "2px",
              animation: isPaused ? "none" : "progress 4.5s linear forwards",
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes progress {
          from { width: 0% }
          to { width: 100% }
        }
      `}</style>

      {/* Bottom decoration */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "4px", background: `linear-gradient(90deg, ${colors.gold}, ${colors.goldLight}, ${colors.gold})` }} />
    </section>
  );
}

/* ─────────────────────────────────────────
   MAIN APP
───────────────────────────────────────── */
export default function App() {
  const [activeTab, setActiveTab] = useState("accueil");
  const [selectedFormation, setSelectedFormation] = useState(null);
  const [filterCat, setFilterCat] = useState("Toutes");
  const [hoveredCard, setHoveredCard] = useState(null);

  const categories = ["Toutes", ...new Set(formations.map(f => f.categorie))];
  const filtered = filterCat === "Toutes" ? formations : formations.filter(f => f.categorie === filterCat);

  const styles = {
    app: { fontFamily: "'Georgia', 'Times New Roman', serif", background: colors.cream, minHeight: "100vh", color: colors.text },
    nav: { background: colors.navy, borderBottom: `3px solid ${colors.gold}`, padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, flexWrap: "wrap", gap: "0.5rem" },
    logo: { display: "flex", alignItems: "center", gap: "0.75rem", padding: "1rem 0" },
    logoText: { color: colors.gold, fontFamily: "'Georgia', serif", fontWeight: "bold", fontSize: "1.1rem", lineHeight: 1.2 },
    navLinks: { display: "flex", gap: "0.25rem", flexWrap: "wrap" },
    navBtn: (active) => ({ background: active ? colors.gold : "transparent", color: active ? colors.navy : colors.goldLight, border: `1px solid ${active ? colors.gold : "transparent"}`, padding: "0.5rem 1rem", cursor: "pointer", fontFamily: "'Georgia', serif", fontSize: "0.85rem", borderRadius: "4px", transition: "all 0.2s", fontWeight: active ? "bold" : "normal" }),
    hero: { background: `linear-gradient(135deg, ${colors.navy} 0%, ${colors.navyLight} 60%, ${colors.navyMid} 100%)`, minHeight: "85vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "4rem 2rem", textAlign: "center", position: "relative", overflow: "hidden" },
    heroBadge: { background: colors.gold, color: colors.navy, padding: "0.35rem 1.25rem", borderRadius: "20px", fontSize: "0.8rem", fontWeight: "bold", letterSpacing: "0.1em", marginBottom: "1.5rem", textTransform: "uppercase" },
    heroTitle: { color: colors.white, fontSize: "clamp(2rem, 5vw, 3.5rem)", fontFamily: "'Georgia', serif", fontWeight: "bold", lineHeight: 1.15, marginBottom: "0.5rem", maxWidth: "700px" },
    heroAccent: { color: colors.gold },
    heroSub: { color: "#A8B8D0", fontSize: "1.05rem", maxWidth: "580px", lineHeight: 1.7, marginBottom: "2.5rem" },
    heroBtns: { display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" },
    btnPrimary: { background: colors.gold, color: colors.navy, border: "none", padding: "0.85rem 2rem", fontFamily: "'Georgia', serif", fontWeight: "bold", fontSize: "0.95rem", cursor: "pointer", borderRadius: "4px", transition: "all 0.2s" },
    btnSecondary: { background: "transparent", color: colors.goldLight, border: `2px solid ${colors.gold}`, padding: "0.85rem 2rem", fontFamily: "'Georgia', serif", fontSize: "0.95rem", cursor: "pointer", borderRadius: "4px", transition: "all 0.2s" },
    statsBar: { background: colors.gold, padding: "1.5rem 2rem", display: "flex", justifyContent: "center", gap: "4rem", flexWrap: "wrap" },
    statItem: { textAlign: "center", color: colors.navy },
    statNum: { fontSize: "2rem", fontWeight: "bold", fontFamily: "'Georgia', serif" },
    statLabel: { fontSize: "0.8rem", fontWeight: "bold", letterSpacing: "0.05em", textTransform: "uppercase" },
    section: { padding: "5rem 2rem", maxWidth: "1100px", margin: "0 auto" },
    sectionTitle: { fontFamily: "'Georgia', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: colors.navy, marginBottom: "0.5rem", textAlign: "center" },
    sectionLine: { width: "60px", height: "3px", background: colors.gold, margin: "0.75rem auto 1rem", borderRadius: "2px" },
    sectionSub: { textAlign: "center", color: colors.textMuted, marginBottom: "3rem", maxWidth: "600px", margin: "0 auto 3rem", lineHeight: 1.7, fontSize: "0.95rem" },
    filterBar: { display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "2rem" },
    filterBtn: (active) => ({ background: active ? colors.navy : "transparent", color: active ? colors.gold : colors.textMuted, border: `1.5px solid ${active ? colors.navy : colors.creamDark}`, padding: "0.4rem 1rem", cursor: "pointer", fontFamily: "'Georgia', serif", fontSize: "0.82rem", borderRadius: "20px", transition: "all 0.2s", fontWeight: active ? "bold" : "normal" }),
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" },
    card: (hover) => ({ background: colors.white, border: `1.5px solid ${hover ? colors.gold : colors.creamDark}`, borderRadius: "8px", padding: "1.75rem", cursor: "pointer", transition: "all 0.25s", transform: hover ? "translateY(-4px)" : "none", boxShadow: hover ? `0 8px 24px rgba(201,168,76,0.18)` : "none", position: "relative", overflow: "hidden" }),
    cardAccentBar: { position: "absolute", top: 0, left: 0, right: 0, height: "4px", background: colors.gold },
    cardIcon: { fontSize: "2.2rem", marginBottom: "0.75rem" },
    cardTitle: { fontFamily: "'Georgia', serif", fontSize: "1.15rem", fontWeight: "bold", color: colors.navy, marginBottom: "0.5rem" },
    cardCat: { display: "inline-block", background: colors.cream, color: colors.goldDark, fontSize: "0.73rem", padding: "0.2rem 0.65rem", borderRadius: "10px", fontWeight: "bold", marginBottom: "0.75rem", border: `1px solid ${colors.creamDark}`, letterSpacing: "0.04em" },
    cardDesc: { fontSize: "0.88rem", color: colors.textMuted, lineHeight: 1.65, marginBottom: "1.25rem" },
    cardMeta: { borderTop: `1px solid ${colors.creamDark}`, paddingTop: "1rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" },
    metaItem: { textAlign: "center" },
    metaLabel: { fontSize: "0.7rem", color: colors.textMuted, textTransform: "uppercase", letterSpacing: "0.05em", display: "block" },
    metaValue: { fontSize: "1rem", fontWeight: "bold", color: colors.navy, fontFamily: "'Georgia', serif" },
    missionSection: { background: colors.navy, padding: "5rem 2rem" },
    missionInner: { maxWidth: "1000px", margin: "0 auto" },
    missionTitleBlock: { textAlign: "center", marginBottom: "3rem" },
    missionTitle: { color: colors.gold, fontFamily: "'Georgia', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", marginBottom: "0.5rem" },
    missionLine: { width: "60px", height: "3px", background: colors.gold, margin: "0.75rem auto" },
    missionText: { color: "#C8D4E4", lineHeight: 1.9, fontSize: "0.97rem", textAlign: "center", maxWidth: "800px", margin: "0 auto" },
    valeursGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1.5rem", marginTop: "3rem" },
    valeurCard: { background: colors.navyMid, border: `1px solid rgba(201,168,76,0.25)`, borderRadius: "8px", padding: "1.75rem 1.5rem", textAlign: "center" },
    valeurIcon: { fontSize: "2rem", marginBottom: "0.75rem" },
    valeurTitre: { color: colors.gold, fontFamily: "'Georgia', serif", fontSize: "1rem", fontWeight: "bold", marginBottom: "0.5rem" },
    valeurDesc: { color: "#8A9BBC", fontSize: "0.85rem", lineHeight: 1.6 },
    contactSection: { background: colors.creamDark, padding: "5rem 2rem" },
    contactInner: { maxWidth: "700px", margin: "0 auto", textAlign: "center" },
    contactCard: { background: colors.white, border: `2px solid ${colors.gold}`, borderRadius: "12px", padding: "2.5rem 2rem", marginTop: "2rem" },
    contactRow: { display: "flex", alignItems: "flex-start", gap: "1rem", padding: "1rem 0", borderBottom: `1px solid ${colors.creamDark}`, textAlign: "left" },
    contactIcon: { fontSize: "1.4rem", flexShrink: 0, marginTop: "2px" },
    contactLabel: { fontSize: "0.72rem", color: colors.textMuted, textTransform: "uppercase", letterSpacing: "0.07em", fontWeight: "bold" },
    contactValue: { fontSize: "0.95rem", color: colors.navy, lineHeight: 1.5 },
    callout: { background: colors.gold, color: colors.navy, borderRadius: "8px", padding: "1.5rem", marginTop: "2rem", fontFamily: "'Georgia', serif", fontWeight: "bold", fontSize: "1.05rem", lineHeight: 1.6 },
    modal: { position: "fixed", inset: 0, background: "rgba(10,22,40,0.75)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: "1rem" },
    modalBox: { background: colors.white, borderRadius: "12px", maxWidth: "520px", width: "100%", padding: "2.5rem", position: "relative", border: `3px solid ${colors.gold}` },
    modalClose: { position: "absolute", top: "1rem", right: "1rem", background: colors.cream, border: "none", width: "32px", height: "32px", borderRadius: "50%", cursor: "pointer", fontSize: "1rem", display: "flex", alignItems: "center", justifyContent: "center", color: colors.navy },
    modalIcon: { fontSize: "3rem", marginBottom: "0.5rem" },
    modalTitle: { fontFamily: "'Georgia', serif", fontSize: "1.4rem", color: colors.navy, marginBottom: "0.25rem" },
    modalCat: { display: "inline-block", background: colors.cream, color: colors.goldDark, fontSize: "0.75rem", padding: "0.25rem 0.75rem", borderRadius: "12px", fontWeight: "bold", marginBottom: "1rem", border: `1px solid ${colors.creamDark}` },
    modalDesc: { color: colors.textMuted, lineHeight: 1.8, fontSize: "0.95rem", marginBottom: "1.5rem" },
    modalPricing: { background: colors.cream, borderRadius: "8px", padding: "1.25rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" },
    modalPriceBlock: { textAlign: "center" },
    modalPriceLabel: { fontSize: "0.72rem", color: colors.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", display: "block", marginBottom: "0.25rem" },
    modalPriceValue: { fontSize: "1.6rem", fontWeight: "bold", fontFamily: "'Georgia', serif", color: colors.navy },
    modalPriceCurrency: { fontSize: "0.9rem", color: colors.textMuted },
    footer: { background: colors.navy, borderTop: `3px solid ${colors.gold}`, padding: "2rem", textAlign: "center", color: "#4A6080", fontSize: "0.85rem" },
    footerGold: { color: colors.gold },
  };

  const renderAccueil = () => (
    <>
      <div style={styles.hero}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(45deg, rgba(201,168,76,0.03) 0px, rgba(201,168,76,0.03) 1px, transparent 1px, transparent 40px)", pointerEvents: "none" }} />
        <div style={styles.heroBadge}>Cap-Haïtien • Petite-Anse</div>
        <h1 style={styles.heroTitle}>Centre Professionnel<br /><span style={styles.heroAccent}>Fidèle Castro</span></h1>
        <p style={styles.heroSub}>Former, encadrer et libérer le potentiel de la jeunesse haïtienne afin de bâtir une société plus forte, plus juste et résolument tournée vers l'avenir.</p>
        <div style={styles.heroBtns}>
          <button style={styles.btnPrimary} onClick={() => setActiveTab("formations")}>Nos Formations →</button>
          <button style={styles.btnSecondary} onClick={() => setActiveTab("contact")}>Nous Contacter</button>
        </div>
      </div>

      <div style={styles.statsBar}>
        {[{ num: "10+", label: "Formations" }, { num: "6–9", label: "Mois de durée" }, { num: "100%", label: "Pratique" }, { num: "HTI", label: "Fierté nationale" }].map((s, i) => (
          <div key={i} style={styles.statItem}><div style={styles.statNum}>{s.num}</div><div style={styles.statLabel}>{s.label}</div></div>
        ))}
      </div>

      {/* ── CARROUSEL D'IMAGES ── */}
      <ImageCarousel />

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Pourquoi choisir le CPFC ?</h2>
        <div style={styles.sectionLine} />
        <p style={styles.sectionSub}>Nous croyons que l'apprentissage d'un métier constitue un levier essentiel pour bâtir un avenir digne, autonome et prospère.</p>
        <div style={styles.valeursGrid}>
          {valeurs.map((v, i) => (
            <div key={i} style={{ ...styles.valeurCard, background: colors.white, border: `1.5px solid ${colors.creamDark}` }}>
              <div style={styles.valeurIcon}>{v.icon}</div>
              <div style={{ ...styles.valeurTitre, color: colors.navy }}>{v.titre}</div>
              <div style={{ ...styles.valeurDesc, color: colors.textMuted }}>{v.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.missionSection}>
        <div style={styles.missionInner}>
          <div style={styles.missionTitleBlock}><h2 style={styles.missionTitle}>Notre Mission</h2><div style={styles.missionLine} /></div>
          <p style={styles.missionText}>Inspirés par l'esprit de détermination et de transformation, nous œuvrons à faire de chaque apprenant un acteur du changement. Nous valorisons particulièrement les métiers manuels, véritables piliers du développement économique, en les rehaussant au rang de choix d'excellence et de fierté nationale.</p>
          <div style={styles.valeursGrid}>
            {valeurs.map((v, i) => (<div key={i} style={styles.valeurCard}><div style={styles.valeurIcon}>{v.icon}</div><div style={styles.valeurTitre}>{v.titre}</div><div style={styles.valeurDesc}>{v.desc}</div></div>))}
          </div>
        </div>
      </div>

      <div style={{ padding: "5rem 2rem", textAlign: "center", background: colors.cream }}>
        <h2 style={styles.sectionTitle}>Jeunes d'Haïti, rejoignez-nous !</h2>
        <div style={styles.sectionLine} />
        <p style={{ ...styles.sectionSub, display: "block" }}>Choisir le CPFC, c'est choisir la compétence, la dignité et l'avenir. Apprenez un métier, construisez votre destin… et ensemble, transformons Haïti.</p>
        <button style={{ ...styles.btnPrimary, fontSize: "1rem", padding: "1rem 2.5rem" }} onClick={() => setActiveTab("formations")}>Découvrir nos formations →</button>
      </div>
    </>
  );

  const renderFormations = () => (
    <div style={styles.section}>
      <h2 style={styles.sectionTitle}>Nos Formations</h2>
      <div style={styles.sectionLine} />
      <p style={styles.sectionSub}>Des formations professionnelles adaptées aux réalités du marché, avec un accompagnement personnalisé pour chaque apprenant.</p>
      <div style={styles.filterBar}>
        {categories.map(cat => (<button key={cat} style={styles.filterBtn(filterCat === cat)} onClick={() => setFilterCat(cat)}>{cat}</button>))}
      </div>
      <div style={styles.grid}>
        {filtered.map((f, i) => (
          <div key={i} style={styles.card(hoveredCard === i)} onMouseEnter={() => setHoveredCard(i)} onMouseLeave={() => setHoveredCard(null)} onClick={() => setSelectedFormation(f)}>
            <div style={styles.cardAccentBar} />
            <div style={styles.cardIcon}>{f.icon}</div>
            <div style={styles.cardCat}>{f.categorie}</div>
            <div style={styles.cardTitle}>{f.nom}</div>
            <p style={styles.cardDesc}>{f.desc}</p>
            <div style={styles.cardMeta}>
              <div style={styles.metaItem}><span style={styles.metaLabel}>Durée</span><span style={styles.metaValue}>{f.duree}</span></div>
              <div style={styles.metaItem}><span style={styles.metaLabel}>Frais d'entrée</span><span style={styles.metaValue}>${f.fraisEntree.toLocaleString()}</span></div>
              {f.fraisMensuels && (<div style={{ ...styles.metaItem, gridColumn: "1/-1", marginTop: "0.5rem" }}><span style={styles.metaLabel}>Frais mensuels</span><span style={{ ...styles.metaValue, color: colors.goldDark }}>${f.fraisMensuels}/mois</span></div>)}
            </div>
            <div style={{ marginTop: "1rem", fontSize: "0.8rem", color: colors.gold, fontWeight: "bold" }}>Voir les détails →</div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMission = () => (
    <div style={styles.missionSection}>
      <div style={{ ...styles.missionInner, textAlign: "left" }}>
        <div style={{ ...styles.missionTitleBlock, textAlign: "center" }}><h2 style={styles.missionTitle}>Notre Mission & Vision</h2><div style={styles.missionLine} /></div>
        {[
          { titre: "Notre Mission", icon: "🎯", contenu: "Le Centre Professionnel Fidèle Castro du Cap-Haïtien (CPFC) se donne pour mission d'offrir à la jeunesse haïtienne bien plus qu'un simple diplôme : une formation solide, concrète et transformatrice. Nous croyons fermement que l'apprentissage d'un métier constitue un levier essentiel pour bâtir un avenir digne, autonome et prospère." },
          { titre: "Notre Engagement", icon: "🤝", contenu: "Au CPFC, chaque formation est conçue pour allier rigueur technique, discipline professionnelle et développement personnel. Notre ambition est de former une génération de jeunes compétents, responsables et engagés, capables de répondre aux exigences du marché du travail tout en contribuant activement à la reconstruction d'Haïti." },
          { titre: "Notre Vision", icon: "🌟", contenu: "Faire du CPFC une référence nationale et internationale en matière de formation professionnelle, en contribuant à l'émergence d'une jeunesse qualifiée, innovante et entreprenante." },
          { titre: "Notre Appel", icon: "🦅", contenu: "Jeunes d'Haïti, si vous aspirez à transformer votre vie et à participer activement au renouveau de notre nation, le CPFC est votre voie. Choisir le CPFC, c'est choisir la compétence, la dignité et l'avenir. Rejoignez-nous, apprenez un métier, construisez votre destin… et ensemble, transformons Haïti." },
        ].map((bloc, i) => (
          <div key={i} style={{ background: colors.navyMid, border: `1px solid rgba(201,168,76,0.2)`, borderLeft: `4px solid ${colors.gold}`, borderRadius: "8px", padding: "2rem", marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
              <span style={{ fontSize: "1.5rem" }}>{bloc.icon}</span>
              <h3 style={{ color: colors.gold, fontFamily: "'Georgia', serif", fontSize: "1.15rem", margin: 0 }}>{bloc.titre}</h3>
            </div>
            <p style={styles.missionText}>{bloc.contenu}</p>
          </div>
        ))}
        <div style={{ marginTop: "3rem" }}>
          <h3 style={{ color: colors.gold, fontFamily: "'Georgia', serif", textAlign: "center", marginBottom: "1.5rem" }}>Ce que nous proposons</h3>
          <div style={styles.valeursGrid}>
            {[{ icon: "📚", t: "Formations adaptées", d: "Des programmes professionnels adaptés aux réalités du marché haïtien." }, { icon: "🤝", t: "Suivi personnalisé", d: "Un accompagnement sur mesure pour chaque apprenant." }, { icon: "🔨", t: "Ateliers pratiques", d: "Des ateliers favorisant l'expérience concrète et réelle." }, { icon: "⚖️", t: "Culture d'excellence", d: "Discipline, éthique et persévérance comme piliers de formation." }].map((v, i) => (
              <div key={i} style={styles.valeurCard}><div style={styles.valeurIcon}>{v.icon}</div><div style={styles.valeurTitre}>{v.t}</div><div style={styles.valeurDesc}>{v.d}</div></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderContact = () => (
    <div style={styles.contactSection}>
      <div style={styles.contactInner}>
        <h2 style={styles.sectionTitle}>Contactez-nous</h2>
        <div style={styles.sectionLine} />
        <p style={{ ...styles.sectionSub, display: "block" }}>Nous sommes là pour répondre à toutes vos questions sur nos formations et notre processus d'inscription.</p>
        <div style={styles.contactCard}>
          <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
            <div style={{ width: "70px", height: "70px", background: colors.navy, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", margin: "0 auto 0.75rem", border: `3px solid ${colors.gold}` }}>🏫</div>
            <h3 style={{ fontFamily: "'Georgia', serif", color: colors.navy, fontSize: "1.2rem", marginBottom: "0.25rem" }}>Centre Professionnel Fidèle Castro</h3>
            <div style={{ color: colors.textMuted, fontSize: "0.85rem" }}>CPFC — Cap-Haïtien</div>
          </div>
          {[{ icon: "📍", label: "Adresse", value: "Collège Raymond Thermidor\nCap-Haïtien, Petite-Anse\nCarrefour La Chaux" }, { icon: "📞", label: "Téléphone", value: "4240 4641 / 4095 6781" }, { icon: "✉️", label: "Email", value: "centreprofessionnelfidelecastr@gmail.com" }].map((c, i) => (
            <div key={i} style={{ ...styles.contactRow, borderBottom: i < 2 ? `1px solid ${colors.creamDark}` : "none" }}>
              <span style={styles.contactIcon}>{c.icon}</span>
              <div><div style={styles.contactLabel}>{c.label}</div><div style={styles.contactValue}>{c.value}</div></div>
            </div>
          ))}
        </div>
        <div style={styles.callout}>"Choisir le CPFC, c'est choisir la compétence, la dignité et l'avenir. Rejoignez-nous et construisez votre destin."</div>
        <button style={{ ...styles.btnPrimary, marginTop: "2rem", width: "100%", fontSize: "1rem", padding: "1rem" }} onClick={() => setActiveTab("formations")}>Voir nos formations →</button>
      </div>
    </div>
  );

  return (
    <div style={styles.app}>
      <nav style={styles.nav}>
        <div style={styles.logo}>
          <div style={{ width: "36px", height: "36px" , background: colors.gold, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem" }}>
            <img style={{display:'flex', width:'50px', borderRadius:'20px'}} src="photo.jpg" alt="" />
          </div>
          <div style={styles.logoText}><div>CPFC</div><div style={{ fontSize: "0.7rem", color: "#7A90A8", fontWeight: "normal" }}>Cap-Haïtien</div></div>
        </div>
        <div style={styles.navLinks}>
          {[{ id: "accueil", label: "Accueil" }, { id: "formations", label: "Formations" }, { id: "mission", label: "Mission" }, { id: "contact", label: "Contact" }].map(tab => (
            <button key={tab.id} style={styles.navBtn(activeTab === tab.id)} onClick={() => setActiveTab(tab.id)}>{tab.label}</button>
          ))}
        </div>
      </nav>

      {activeTab === "accueil" && renderAccueil()}
      {activeTab === "formations" && renderFormations()}
      {activeTab === "mission" && renderMission()}
      {activeTab === "contact" && renderContact()}

      <footer style={styles.footer}>
        <div style={{ marginBottom: "0.5rem" }}><span style={styles.footerGold}>Centre Professionnel Fidèle Castro</span> — Cap-Haïtien, Haïti</div>
        <div>📞 4240 4641 / 4095 6781 &nbsp;•&nbsp; ✉️ centreprofessionnelfidelecastr@gmail.com</div>
        <div style={{ marginTop: "0.75rem", fontSize: "0.75rem" }}>© 2025 CPFC — Tous droits réservés. Transformer Haïti, un métier à la fois.</div>
      </footer>

      {selectedFormation && (
        <div style={styles.modal} onClick={() => setSelectedFormation(null)}>
          <div style={styles.modalBox} onClick={e => e.stopPropagation()}>
            <button style={styles.modalClose} onClick={() => setSelectedFormation(null)}>✕</button>
            <div style={styles.modalIcon}>{selectedFormation.icon}</div>
            <h2 style={styles.modalTitle}>{selectedFormation.nom}</h2>
            <div style={styles.modalCat}>{selectedFormation.categorie}</div>
            <p style={styles.modalDesc}>{selectedFormation.desc}</p>
            <div style={styles.modalPricing}>
              <div style={styles.modalPriceBlock}><span style={styles.modalPriceLabel}>Durée</span><div style={{ ...styles.modalPriceValue, fontSize: "1.3rem" }}>{selectedFormation.duree}</div></div>
              <div style={styles.modalPriceBlock}><span style={styles.modalPriceLabel}>Frais d'entrée</span><div style={styles.modalPriceValue}><span style={styles.modalPriceCurrency}>$</span>{selectedFormation.fraisEntree.toLocaleString()}<span style={styles.modalPriceCurrency}> HT</span></div></div>
              {selectedFormation.fraisMensuels && (<div style={{ ...styles.modalPriceBlock, gridColumn: "1/-1" }}><span style={styles.modalPriceLabel}>Frais mensuels</span><div style={{ ...styles.modalPriceValue, color: colors.goldDark }}><span style={styles.modalPriceCurrency}>$</span>{selectedFormation.fraisMensuels}<span style={styles.modalPriceCurrency}> HT / mois</span></div></div>)}
              {!selectedFormation.fraisMensuels && (<div style={{ ...styles.modalPriceBlock, gridColumn: "1/-1" }}><span style={{ ...styles.modalPriceLabel, color: colors.goldDark }}>✅ Aucuns frais mensuels supplémentaires</span></div>)}
            </div>
            <button style={{ ...styles.btnPrimary, width: "100%", fontSize: "0.95rem" }} onClick={() => { setSelectedFormation(null); setActiveTab("contact"); }}>S'inscrire à cette formation →</button>
          </div>
        </div>
      )}
    </div>
  );
}