import { motion } from "framer-motion";
import { content } from "@/data/content";

export default function About() {
  return (
    <section id="rolam" className="mx-auto max-w-6xl px-4 py-16">
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-2xl md:text-3xl font-bold"
      >
        Rólam
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-4 text-slate-700 leading-relaxed"
      >
        {content.about}
      </motion.p>
      {content.highlights?.length ? (
        <ul className="mt-6 grid sm:grid-cols-2 gap-4">
          {content.highlights.map((h, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-4 rounded-xl border bg-white shadow-sm"
            >
              <span className="font-semibold text-brand-700">{h.title}: </span>
              <span className="text-slate-700">{h.text}</span>
            </motion.li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
