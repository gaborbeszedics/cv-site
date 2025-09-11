import { motion } from "framer-motion";
import { content } from "@/data/content";

// Segédfüggvény: dátum szerinti rendezés (legfrissebb elöl)
export function sortByPeriodDesc(experiences: typeof content.experience) {
  return [...experiences].sort((a, b) => {
    const getYear = (period: string) => {
      const match = period.match(/(\d{4})/g);
      if (!match) return 0;
      return parseInt(match[match.length - 1], 10);
    };
    return getYear(b.period) - getYear(a.period);
  });
}

export default function Experience() {
  const sortedExp = sortByPeriodDesc(content.experience);
  return (
    <section
      id="tapasztalat"
      className="bg-slate-50 border-y border-slate-200 print:text-sm"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 print:py-6">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-bold"
        >
          Szakmai tapasztalat
        </motion.h2>
        <div className="mt-8 grid gap-6">
          {sortedExp.map((role, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-5 rounded-xl bg-white border shadow-sm print:p-2 print:rounded-none print:border-0 print:shadow-none"
            >
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 print:text-base">
                    {role.title} –{" "}
                    <span className="text-brand-700">{role.company}</span>
                  </h3>
                  <p className="text-sm text-slate-600 print:text-xs">
                    {role.location} • {role.period}
                  </p>
                </div>
                {role.logo && (
                  <img
                    src={role.logo}
                    alt={role.company}
                    className="h-10 w-auto print:h-6"
                  />
                )}
              </div>
              <ul className="mt-3 list-disc pl-5 text-slate-700 space-y-1 print:mt-1 print:space-y-0.5 print:pl-4">
                {role.achievements?.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
              {role.stack?.length ? (
                <div className="mt-3 flex flex-wrap gap-2 print:gap-1">
                  {role.stack.map((s, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 rounded-lg bg-brand-50 text-brand-800 border border-brand-200 print:border-0 print:bg-transparent print:px-1 print:py-0"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              ) : null}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
