import { useEffect, useState } from "react";
import { Menu as MenuIcon } from "lucide-react";

const SECTIONS = [
  { id: "fooldal", label: "Főoldal" },
  { id: "rolam", label: "Rólam" },
  { id: "tapasztalat", label: "Tapasztalat" },
  { id: "keszsegek", label: "Készségek" },
  { id: "oktatas", label: "Oktatás" },
  { id: "kapcsolat", label: "Kapcsolat" },
];

export function Menu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("fooldal");

  useEffect(() => {
    const onScroll = () => {
      const offsets = SECTIONS.map((s) => {
        const el = document.getElementById(s.id);
        if (!el) return { id: s.id, top: Infinity };
        return { id: s.id, top: Math.abs(el.getBoundingClientRect().top) };
      });
      offsets.sort((a, b) => a.top - b.top);
      setActive(offsets[0]?.id ?? "fooldal");
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 backdrop-blur bg-white/70 border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <a href="#fooldal" className="font-bold text-xl text-brand-700">
          Gábor Beszedics
        </a>

        <nav className="hidden md:flex gap-6">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`text-sm font-medium hover:text-brand-700 transition-colors ${
                active === s.id ? "text-brand-700" : "text-slate-600"
              }`}
            >
              {s.label}
            </a>
          ))}
        </nav>

        <button
          aria-label="Menü"
          className="md:hidden p-2 rounded-lg border border-slate-200"
          onClick={() => setOpen((v) => !v)}
        >
          <MenuIcon className="w-5 h-5" />
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="px-4 py-2 grid">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className={`py-2 ${
                  active === s.id ? "text-brand-700" : "text-slate-700"
                }`}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
