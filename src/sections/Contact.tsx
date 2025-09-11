import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin } from "lucide-react";
import { content } from "@/data/content";

export default function Contact() {
  return (
    <section id="kapcsolat" className="mx-auto max-w-6xl px-4 py-16">
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-2xl md:text-3xl font-bold"
      >
        Kapcsolat
      </motion.h2>
      <div className="mt-6 grid sm:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-5 rounded-xl border bg-white shadow-sm"
        >
          <p className="text-slate-700">
            Jelenleg nem vagyok nyitott új lehetőségekre!
          </p>
          <ul className="mt-4 grid gap-2 text-slate-800">
            {content.email && (
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-600" />
                <a
                  className="hover:text-brand-700"
                  href={`mailto:${content.email}`}
                >
                  {content.email}
                </a>
              </li>
            )}
            {content.phone && (
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-600" />
                <a
                  className="hover:text-brand-700"
                  href={`tel:${content.phone}`}
                >
                  {content.phone}
                </a>
              </li>
            )}
            {content.github && (
              <li className="flex items-center gap-2">
                <Github className="w-4 h-4 text-brand-600" />
                <a
                  className="hover:text-brand-700"
                  href={content.github}
                  target="_blank"
                >
                  GitHub
                </a>
              </li>
            )}
            {content.linkedin && (
              <li className="flex items-center gap-2">
                <Linkedin className="w-4 h-4 text-brand-600" />
                <a
                  className="hover:text-brand-700"
                  href={content.linkedin}
                  target="_blank"
                >
                  LinkedIn
                </a>
              </li>
            )}
          </ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-5 rounded-xl border bg-white shadow-sm"
        >
          <p className="font-medium">Gyors PDF export</p>
          <p className="text-slate-700 mt-1">
            A teljes oldalt nyomtatásra optimalizáltam. Kattints az alábbi
            gombra és mentsd PDF-be.
          </p>
          <button
            onClick={() => window.print()}
            className="mt-4 px-4 py-2 rounded-lg bg-brand-600 text-white font-semibold hover:bg-brand-700"
          >
            PDF letöltése
          </button>
        </motion.div>
      </div>
      <footer className="mt-10 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {content.name}. Minden jog fenntartva.
      </footer>
    </section>
  );
}
