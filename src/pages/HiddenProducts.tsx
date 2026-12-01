import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useI18n } from "@/i18n/I18nContext";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import ProjectCard from "@/components/landing/ProjectCard";
import { projectMeta, internalProjects, categoryLabels, openAccessLabel } from "@/data/projects";
import { productLandings } from "@/data/landings";

const HiddenProducts = () => {
  const { t, locale } = useI18n();
  const p = t.portfolio;
  const labels = categoryLabels[locale];

  // Internal-only page: keep it out of search engines
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  return (
    <main className="overflow-x-hidden">
      <Header />

      <section className="pt-28 pb-24 lg:pt-36 lg:pb-32 gradient-hero">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-foreground text-primary-foreground mb-6">
              Uso interno
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-6">
              Productos propios
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Reservados para campañas de publicidad y landing pages dedicadas por vertical.
              No se muestran en el portfolio público.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-12 max-w-6xl mx-auto">
            {internalProjects.map((i, k) => {
              const project = p.projects[i];
              const meta = projectMeta[i];
              return (
                <ProjectCard
                  key={i}
                  index={k}
                  title={project.title}
                  description={project.description}
                  image={meta.image}
                  url={meta.url}
                  cta={p.viewProject}
                  tag={labels[meta.category]}
                  badge={meta.openAccess ? openAccessLabel[locale] : undefined}
                />
              );
            })}
          </div>

          <div className="max-w-3xl mx-auto mt-12 bg-card border border-border rounded-2xl p-6">
            <h2 className="font-bold text-foreground mb-3">Landings de campaña</h2>
            <ul className="space-y-2 text-sm">
              {productLandings.map((l) => (
                <li key={l.slug}>
                  <Link to={`/l/${l.slug}`} className="text-primary hover:underline">
                    {p.projects[l.project].title}: /l/{l.slug}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center mt-16">
            <Link to="/" className="text-primary font-semibold hover:underline">
              {p.backHome}
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default HiddenProducts;
