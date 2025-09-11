import { motion } from "framer-motion";
import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <section id="keszsegek" className="mx-auto max-w-6xl px-4 py-16">
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-2xl md:text-3xl font-bold"
      >
        Készségek
      </motion.h2>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-4 rounded-xl border bg-white shadow-sm"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-slate-900">{s.name}</span>
              <span className="text-sm text-slate-600">{s.level}%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-500"
                style={{ width: `${s.level}%` }}
              />
            </div>
            {s.tags?.length ? (
              <div className="mt-2 flex flex-wrap gap-2">
                {s.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-1 rounded-lg bg-brand-50 text-brand-800 border border-brand-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            ) : null}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
