// Zemljevid vozil čez cel zaslon. Sam zemljevid je v public/zemljevid.html in deluje ločeno od ostalih zavihkov.
import { useEffect, useRef } from "react";

export default function ZemljevidTab({ onNazaj, skrit }) {
  const okno = useRef(null);
  const bilSkrit = useRef(false);
  useEffect(() => {
    if (skrit) { bilSkrit.current = true; return; }
    // po zaprtju naloga zemljevid prebere morebitne spremembe
    if (bilSkrit.current) { bilSkrit.current = false; okno.current?.contentWindow?.postMessage({ vrsta: "osvezi" }, window.location.origin); }
    const prej = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prej; };
  }, [skrit]);

  return (
    <div style={{ ...st.okvir, visibility: skrit ? "hidden" : "visible" }}>
      <div style={st.pas}>
        <button style={st.gumb} onClick={onNazaj}>← Nazaj v TransApp</button>
        <a style={st.povezava} href="/zemljevid.html" target="_blank" rel="noopener">Odpri v novem oknu</a>
      </div>
      <iframe ref={okno} title="Zemljevid vozil" src="/zemljevid.html" style={st.karta} allow="clipboard-write" />
    </div>
  );
}

const st = {
  okvir: { position: "fixed", inset: 0, zIndex: 900, display: "flex", flexDirection: "column", background: "#fff" },
  pas: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "6px 12px", background: "#0f2744", flexShrink: 0 },
  gumb: { background: "#fff", color: "#0f2744", border: "none", borderRadius: 8, padding: "8px 14px", fontSize: 14, fontWeight: 700, cursor: "pointer" },
  povezava: { color: "#fff", fontSize: 14, padding: "8px 4px" },
  karta: { flex: 1, width: "100%", border: 0, minHeight: 0 },
};
