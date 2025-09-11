import { Helmet } from "react-helmet-async";
import { Menu } from "./components/Menu";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Skills from "./sections/Skills";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import { content } from "./data/content";

export default function App() {
  const ldJson = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: content.name,
    url: content.siteUrl,
    image: content.avatarUrl,
    sameAs: content.sameAs,
    jobTitle: content.currentRole?.title,
    worksFor: content.currentRole?.company && {
      "@type": "Organization",
      name: content.currentRole.company,
    },
    address: content.location,
  };

  return (
    <div>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(ldJson)}</script>
      </Helmet>
      <Menu />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
    </div>
  );
}
