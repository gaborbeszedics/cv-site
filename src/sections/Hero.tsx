import { motion } from "framer-motion";
import { content } from "@/data/content";

export default function Hero() {
  return (
    <section id="fooldal" className="relative overflow-hidden">
      <div className="bg-blob" />
      <div className="mx-auto max-w-6xl px-4 pt-28 pb-20 grid md:grid-cols-2 gap-10 items-center">
        <motion.img
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          src={content.avatarUrl}
          alt={content.name}
          className="w-44 h-44 md:w-64 md:h-64 rounded-2xl object-cover ring-4 ring-brand-200 shadow-xl"
        />
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900"
          >
            {content.headline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-lg text-slate-700"
          >
            {content.subhead}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 flex flex-wrap gap-3"
          >
            <a
              href="#tapasztalat"
              className="px-5 py-3 rounded-xl bg-brand-600 text-white font-semibold shadow-lg hover:bg-brand-700"
            >
              Tapasztalat
            </a>
            <a
              href={content.linkedin}
              target="_blank"
              className="px-5 py-3 rounded-xl bg-white text-brand-700 font-semibold border border-brand-200 hover:bg-brand-50"
            >
              LinkedIn
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
