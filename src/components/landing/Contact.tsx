import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/i18n/I18nContext";

const EMAIL = "solucionesiacademia@gmail.com";
const WA = "5493794735500";

const copy = {
  es: {
    step: "Paso",
    of: "de",
    q1: "¿Qué tipo de negocio tenés?",
    business: ["Gastronomía", "Tienda / comercio", "Gimnasio o centro", "Profesional / turnos", "Otro"],
    q2: "¿Qué necesitás resolver?",
    needs: ["Presencia digital", "Contenido comercial", "Atención y automatización", "No estoy seguro, quiero un diagnóstico"],
    q3: "¿Cómo te contactamos?",
    name: "Nombre",
    email: "Email",
    business_name: "Nombre del negocio (opcional)",
    message: "Contanos brevemente tu situación (opcional)",
    back: "Atrás",
    next: "Siguiente",
    send: "Enviar por WhatsApp",
    mail: "Prefiero enviarlo por correo",
    subject: "Nueva consulta desde la web",
    labels: { name: "Nombre", email: "Email", bname: "Negocio", type: "Rubro", need: "Necesidad", msg: "Mensaje" },
    hello: "Hola! Quiero hacer una consulta:",
  },
  pt: {
    step: "Etapa",
    of: "de",
    q1: "Que tipo de negócio você tem?",
    business: ["Gastronomia", "Loja / comércio", "Academia ou centro", "Profissional / agendamentos", "Outro"],
    q2: "O que você precisa resolver?",
    needs: ["Presença digital", "Conteúdo comercial", "Atendimento e automação", "Não tenho certeza, quero um diagnóstico"],
    q3: "Como entramos em contato?",
    name: "Nome",
    email: "Email",
    business_name: "Nome do negócio (opcional)",
    message: "Conte brevemente sua situação (opcional)",
    back: "Voltar",
    next: "Próximo",
    send: "Enviar pelo WhatsApp",
    mail: "Prefiro enviar por email",
    subject: "Nova consulta pelo site",
    labels: { name: "Nome", email: "Email", bname: "Negócio", type: "Segmento", need: "Necessidade", msg: "Mensagem" },
    hello: "Olá! Quero fazer uma consulta:",
  },
};

const Contact = () => {
  const { t, locale } = useI18n();
  const c = t.contact;
  const k = copy[locale];
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ type: "", need: "", name: "", email: "", bname: "", msg: "" });

  const summary = () =>
    [
      `${k.labels.name}: ${data.name}`,
      `${k.labels.email}: ${data.email}`,
      data.bname && `${k.labels.bname}: ${data.bname}`,
      `${k.labels.type}: ${data.type}`,
      `${k.labels.need}: ${data.need}`,
      data.msg && `${k.labels.msg}: ${data.msg}`,
    ]
      .filter(Boolean)
      .join("\n");

  const contactValid = data.name.trim() && /\S+@\S+\.\S+/.test(data.email);

  const sendWa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactValid) return;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(`${k.hello}\n\n${summary()}`)}`, "_blank");
  };

  const mailHref = `mailto:${EMAIL}?subject=${encodeURIComponent(`${k.subject} - ${data.name}`)}&body=${encodeURIComponent(summary())}`;

  const Choice = ({ options, field }: { options: string[]; field: "type" | "need" }) => (
    <div className="grid gap-3">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => {
            setData({ ...data, [field]: o });
            setStep(step + 1);
          }}
          className={`text-left px-5 py-4 rounded-xl border bg-card font-medium transition-all hover:border-primary hover:text-primary ${
            data[field] === o ? "border-primary text-primary" : "border-border text-foreground"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );

  return (
    <section id="contacto" className="py-24 lg:py-32 bg-secondary/50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-6">
            {c.heading1}<span className="text-primary">{c.headingHighlight}</span>
          </h2>
          <p className="text-muted-foreground mb-12">{c.subtitle}</p>
        </motion.div>

        <form onSubmit={sendWa} className="max-w-lg mx-auto">
          <div className="flex items-center justify-between mb-3 text-xs font-semibold text-muted-foreground">
            <span>{k.step} {step + 1} {k.of} 3</span>
          </div>
          <div className="h-1.5 rounded-full bg-border mb-8 overflow-hidden">
            <motion.div className="h-full bg-primary" animate={{ width: `${((step + 1) / 3) * 100}%` }} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.25 }}
            >
              {step === 0 && (
                <>
                  <h3 className="text-lg font-bold text-foreground mb-4">{k.q1}</h3>
                  <Choice options={k.business} field="type" />
                </>
              )}
              {step === 1 && (
                <>
                  <h3 className="text-lg font-bold text-foreground mb-4">{k.q2}</h3>
                  <Choice options={k.needs} field="need" />
                </>
              )}
              {step === 2 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-foreground">{k.q3}</h3>
                  <Input aria-label={k.name} placeholder={k.name} required value={data.name}
                    onChange={(e) => setData({ ...data, name: e.target.value })} className="h-12 rounded-xl bg-card" />
                  <Input aria-label={k.email} type="email" placeholder={k.email} required value={data.email}
                    onChange={(e) => setData({ ...data, email: e.target.value })} className="h-12 rounded-xl bg-card" />
                  <Input aria-label={k.business_name} placeholder={k.business_name} value={data.bname}
                    onChange={(e) => setData({ ...data, bname: e.target.value })} className="h-12 rounded-xl bg-card" />
                  <Textarea aria-label={k.message} placeholder={k.message} rows={3} value={data.msg}
                    onChange={(e) => setData({ ...data, msg: e.target.value })} className="rounded-xl bg-card resize-none" />
                  <Button type="submit" variant="whatsapp" size="lg" className="w-full rounded-xl h-12" disabled={!contactValid}>
                    {k.send}
                  </Button>
                  {contactValid && (
                    <a href={mailHref} className="block text-center text-sm text-primary font-semibold hover:underline">
                      {k.mail}
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {step > 0 && (
            <button type="button" onClick={() => setStep(step - 1)} className="mt-6 text-sm text-muted-foreground hover:text-primary">
              ← {k.back}
            </button>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
