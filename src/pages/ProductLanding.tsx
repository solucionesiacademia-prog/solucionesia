import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/I18nContext";
import { projectMeta } from "@/data/projects";
import { productLandings } from "@/data/landings";
import NotFound from "./NotFound";

const ProductLanding = () => {
  const { slug } = useParams();
  const { t, locale } = useI18n();
  const landing = productLandings.find((l) => l.slug === slug);

  useEffect(() => {
    if (landing) document.title = `${t.portfolio.projects[landing.project].title} | Solutions IA`;
  }, [landing, t]);

  if (!landing) return <NotFound />;
  const c = landing.copy[locale];
  const meta = projectMeta[landing.project];
  const name = t.portfolio.projects[landing.project].title;
  const tone = `var(${meta.ambient ?? "--primary"})`;
  const wa = `https://wa.me/5493794735500?text=${encodeURIComponent(c.waMessage)}`;

  return (
    <main className="min-h-screen overflow-x-hidden bg-background">
      <section
        className="relative pt-16 pb-20 lg:pt-24 lg:pb-28"
        style={{ background: `radial-gradient(70% 60% at 50% 0%, hsl(${tone} / 0.22), transparent 70%)` }}
      >
        <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-sm font-semibold text-primary mb-3">{name} · {c.eyebrow}</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground leading-tight mb-5">{c.headline}</h1>
            <p className="text-lg text-muted-foreground mb-8">{c.sub}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={meta.url} target="_blank" rel="noopener noreferrer">
                <Button variant="hero" size="lg" className="rounded-xl h-12 px-8 w-full sm:w-auto">{c.cta}</Button>
              </a>
              <a href={wa} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="lg" className="rounded-xl h-12 px-8 w-full sm:w-auto">{c.waLabel}</Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground mt-3">{c.ctaNote}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-2xl overflow-hidden border border-border bg-card aspect-video"
            style={{ boxShadow: `0 30px 60px -20px hsl(${tone} / 0.5)` }}
          >
            <img src={meta.image} alt={`Captura de ${name}`} className="w-full h-full object-cover object-top" />
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4 lg:px-8">
          <p className="text-center text-muted-foreground mb-10">{c.audience}</p>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {c.benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card rounded-2xl border border-border p-6 card-hover"
              >
                <Check className="w-6 h-6 text-accent mb-3" />
                <h3 className="font-bold text-foreground mb-1">{b.title}</h3>
                <p className="text-sm text-muted-foreground">{b.text}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href={meta.url} target="_blank" rel="noopener noreferrer">
              <Button variant="hero" size="lg" className="rounded-xl h-12 px-10">{c.cta}</Button>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductLanding;
