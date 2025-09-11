import { motion } from "framer-motion";
import { content } from "@/data/content";

export default function Education() {
  return (
    <section id="oktatas" className="bg-slate-50 border-y border-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-bold"
        >
          Oktatás & Tanúsítványok
        </motion.h2>
        <div className="mt-8 grid gap-6">
          {content.education.map((e, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-5 rounded-xl bg-white border shadow-sm"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {e.degree} – <span className="text-brand-700">{e.school}</span>
              </h3>
              <p className="text-sm text-slate-600">{e.period}</p>
              {e.details && <p className="mt-2 text-slate-700">{e.details}</p>}
            </motion.div>
          ))}
          {content.certifications?.length ? (
            <div className="grid gap-4">
              {content.certifications.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="p-4 rounded-xl border bg-white"
                >
                  <p className="font-medium">
                    {c.name} –{" "}
                    <span className="text-brand-700">{c.issuer}</span>{" "}
                    <span className="text-slate-600 text-sm">({c.year})</span>
                  </p>
                </motion.div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
