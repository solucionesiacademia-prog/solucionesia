export type Locale = "es" | "pt";
export type Region = "AR" | "CL" | "UY" | "PY" | "BR";

export interface RegionConfig {
  locale: Locale;
  currency: string;
  symbol: string;
  rate: number; // relative to ARS
  flag: string;
  label: string;
}

export const regions: Record<Region, RegionConfig> = {
  AR: { locale: "es", currency: "ARS", symbol: "$", rate: 1, flag: "🇦🇷", label: "Argentina" },
  CL: { locale: "es", currency: "CLP", symbol: "CLP", rate: 0.62, flag: "🇨🇱", label: "Chile" },
  UY: { locale: "es", currency: "UYU", symbol: "UYU", rate: 0.028, flag: "🇺🇾", label: "Uruguay" },
  PY: { locale: "es", currency: "PYG", symbol: "PYG", rate: 4.7, flag: "🇵🇾", label: "Paraguay" },
  BR: { locale: "pt", currency: "BRL", symbol: "R$", rate: 0.004, flag: "🇧🇷", label: "Brasil" },
};

export function detectRegion(): Region {
  const lang = navigator.language || "es";
  if (lang.startsWith("pt")) return "BR";
  return "AR";
}

export function formatPrice(arsAmount: number, region: Region): string {
  const cfg = regions[region];
  const converted = Math.round(arsAmount * cfg.rate);
  const formatted = converted.toLocaleString("es-AR");
  if (region === "AR") return `$${formatted}`;
  return `${cfg.symbol} ${formatted}`;
}

// --- Translations ---

export const translations = {
  es: {
    nav: {
      inicio: "Inicio",
      servicios: "Servicios",
      portfolio: "Portfolio",
      contacto: "Contacto",
    },
    hero: {
      title1: "¿Querés una presencia digital que realmente ",
      titleHighlight: "impulse tu negocio",
      title2: "?",
      subtitle: "Desarrollamos landings, tiendas virtuales y herramientas a medida que generan ventas reales para negocios serios.",
      cta: "Hablemos por WhatsApp",
    },
    value: {
      heading1: "Por qué una web propia es ",
      headingHighlight: "tu mejor inversión hoy",
      blocks: [
        {
          title: "Control total vs redes prestadas",
          text: "Imaginá que mañana cambia el algoritmo y tus clientes dejan de verte. Pasa todo el tiempo. Con tu propia web, vos controlás el mensaje, el diseño y la estrategia. No dependés de ninguna plataforma que puede limitarte o desaparecer tus publicaciones de un día para el otro. Tu sitio es tu terreno, y nadie te lo puede sacar.",
        },
        {
          title: "Profesionalismo y confianza instantánea",
          text: "¿Sabías que el 75% de las personas juzgan la credibilidad de un negocio por su sitio web? Un negocio con una landing profesional transmite seriedad desde el primer segundo. No es lo mismo mandar un link de Instagram que uno con tu propio dominio. La primera impresión define si ese prospecto se queda o se va.",
        },
        {
          title: "Ventas y leads 24/7 automáticos",
          text: "Tu web trabaja mientras dormís. Un formulario bien puesto, un botón de WhatsApp estratégico, una página de ventas con copy que convierte: todo eso genera consultas y ventas sin que estés ahí. Es como tener un vendedor que nunca se cansa, nunca se enferma y nunca pide vacaciones.",
        },
        {
          title: "Escalabilidad sin límites ni costos ocultos",
          text: "Empezás con una landing simple y mañana la convertís en tienda virtual, le sumás un sistema de reservas o un dashboard de gestión. Todo crece con vos, sin tener que arrancar de cero. Y lo mejor: sin costos sorpresa. Sabés exactamente cuánto invertís y qué obtenés a cambio.",
        },
      ],
    },
    services: {
      heading: "Nuestros servicios",
      intro: "Ayudamos a negocios con actividad real a resolver los puntos donde se corta el recorrido de un cliente: desde que te descubren hasta que te compran.",
      items: [
        { title: "Presencia digital", description: "Webs, landing pages, cartas digitales y catálogos que presentan tu negocio con claridad y facilitan el contacto." },
        { title: "Contenido comercial", description: "Videos, fotos y piezas gráficas para mostrar tus productos y servicios como corresponden." },
        { title: "Atención y automatización", description: "WhatsApp ordenado: respuestas automáticas, clasificación de consultas y derivación al área indicada sin demoras." },
      ],
      cta: "Pedir diagnóstico sin cargo",
      ctaDetail: "Conocé el enfoque completo →",
    },
    portfolio: {
      heading1: "Proyectos que ",
      headingHighlight: "hablan por sí solos",
      viewProject: "Ver proyecto →",
      viewAll: "Ver todos los proyectos",
      pageHeading: "Nuestro portfolio completo",
      pageIntro: "Cada proyecto resuelve un problema real de un negocio real. Mirá lo que podemos hacer con el tuyo.",
      backHome: "← Volver al inicio",
      projects: [
        { title: "Grosso", description: "Tienda online de moda urbana con catálogo dinámico y carrito integrado." },
        { title: "SocioGym Pro", description: "Plataforma SaaS de gestión integral para gimnasios y centros deportivos." },
        { title: "MarketingMaster", description: "App educativa gamificada de marketing digital con módulos y certificados." },
        { title: "Ventix", description: "Herramienta de ventas por WhatsApp con leads automáticos y seguimiento." },
        { title: "FutMatch", description: "Plataforma para organizar partidos de fútbol, armar equipos y gestionar reservas." },
        { title: "FitCoach Hub", description: "Panel para entrenadores personales con rutinas, seguimiento y clientes." },
        { title: "Picca", description: "Sitio de pedidos online con menú digital y checkout directo por WhatsApp." },
        { title: "Invita Digital", description: "Invitaciones digitales interactivas con confirmación de asistencia en tiempo real." },
      ],
    },

    contact: {
      heading1: "¿Tenés una idea? ",
      headingHighlight: "Hablemos ya",
      subtitle: "Contanos qué necesitás y te respondemos en menos de 24 horas.",
      namePlaceholder: "Tu nombre",
      emailPlaceholder: "Tu email",
      messagePlaceholder: "Contanos tu idea...",
      send: "Enviar",
      altText: "O si preferís, hablá directo:",
      altCta: "Hablame ahora",
      waPrefix: "Hola! Soy",
    },
    footer: {
      priceNote: "Cotización a medida para cada proyecto – respondemos por WhatsApp.",
    },
    servicios: {
      heading: "Soluciones digitales para problemas digitales.",
      intro: "No vendemos herramientas sueltas. Primero entendemos cómo trabaja tu negocio y después proponemos la solución que resuelve el problema real.",
      journeyHeading: "El recorrido de un cliente",
      journeyIntro: "Todo negocio con actividad real tiene este recorrido. Intervenimos justo donde se corta, no en todos lados.",
      journey: [
        { title: "Descubre", text: "Te encuentra por una publicación, un anuncio o una recomendación." },
        { title: "Busca información", text: "Quiere conocer precios, productos, horarios o servicios." },
        { title: "Intenta comunicarse", text: "Escribe por WhatsApp o Instagram." },
        { title: "Evalúa la compra", text: "Necesita información clara, confianza y una respuesta." },
        { title: "Compra o reserva", text: "La oportunidad se concreta." },
      ],
      areasHeading: "Nuestras tres áreas de trabajo",
      areas: [
        {
          title: "Presencia digital",
          tagline: "Webs, landing pages, cartas digitales, catálogos y páginas comerciales.",
          points: [
            "Landing pages comerciales",
            "Cartas digitales y catálogos",
            "Páginas de servicios",
            "Integración con WhatsApp",
            "Formularios y botones de contacto",
          ],
        },
        {
          title: "Contenido comercial",
          tagline: "Producción audiovisual y gráfica para presentar productos, servicios y propuestas.",
          points: [
            "Videos de presentación de productos y servicios",
            "Reels de demostración",
            "Fotografías comerciales",
            "Carruseles informativos",
            "Piezas para promociones y campañas",
          ],
        },
        {
          title: "Atención y automatización",
          tagline: "WhatsApp, respuestas, formularios, seguimiento e integraciones.",
          points: [
            "Respuestas automáticas y mensajes de bienvenida",
            "Menús de opciones y clasificación de consultas",
            "Captura de datos y derivación al área indicada",
            "Seguimiento de interesados",
            "Integraciones con formularios, agendas y otras herramientas",
          ],
        },
      ],
      processHeading: "Cómo trabajamos",
      process: [
        { title: "Diagnóstico sin cargo", text: "Contanos qué pasa en tu negocio y detectamos dónde se corta el recorrido del cliente." },
        { title: "Propuesta con alcance claro", text: "Definimos qué se hace, en qué plazo y qué necesitás de tu lado. Sin letra chica." },
        { title: "Entrega y seguimiento", text: "Entregamos, probamos con vos y ajustamos lo que haga falta." },
      ],
      cta: "Pedir diagnóstico sin cargo",
      waMessage: "Hola, quiero pedir un diagnóstico para mi negocio",
      note: "Cada proyecto se cotiza según su alcance. Sin costos sorpresa.",
      backHome: "← Volver al inicio",
    },
  },
  pt: {
    nav: {
      inicio: "Início",
      servicios: "Serviços",
      portfolio: "Portfólio",
      contacto: "Contato",
    },
    hero: {
      title1: "Quer uma presença digital que realmente ",
      titleHighlight: "impulsione seu negócio",
      title2: "?",
      subtitle: "Desenvolvemos landings, lojas virtuais e ferramentas sob medida que geram vendas reais para negócios sérios.",
      cta: "Fale pelo WhatsApp",
    },
    value: {
      heading1: "Por que um site próprio é ",
      headingHighlight: "seu melhor investimento hoje",
      blocks: [
        {
          title: "Controle total vs redes emprestadas",
          text: "Imagine que amanhã o Instagram muda o algoritmo e seus clientes param de te ver. Acontece o tempo todo. Com seu próprio site, você controla a mensagem, o design e a estratégia. Não depende de nenhuma plataforma que pode te limitar ou sumir com suas publicações de um dia para o outro.",
        },
        {
          title: "Profissionalismo e confiança instantânea",
          text: "Você sabia que 75% das pessoas julgam a credibilidade de um negócio pelo site? Um negócio com uma landing profissional transmite seriedade desde o primeiro segundo. Não é o mesmo mandar um link do Instagram e um com seu próprio domínio. A primeira impressão define se o prospect fica ou vai.",
        },
        {
          title: "Vendas e leads 24/7 automáticos",
          text: "Seu site trabalha enquanto você dorme. Um formulário bem posicionado, um botão de WhatsApp estratégico, uma página de vendas com copy que converte: tudo isso gera consultas e vendas sem que você esteja ali. É como ter um vendedor que nunca cansa.",
        },
        {
          title: "Escalabilidade sem limites nem custos ocultos",
          text: "Comece com uma landing simples e amanhã transforme em loja virtual, adicione um sistema de reservas ou um dashboard de gestão. Tudo cresce com você, sem começar do zero. E o melhor: sem custos surpresa. Você sabe exatamente quanto investe e o que obtém.",
        },
      ],
    },
    services: {
      heading: "Nossos serviços",
      intro: "Ajudamos negócios com atividade real a resolver os pontos onde o percurso de um cliente se interrompe: de quando descobrem você até quando compram.",
      items: [
        { title: "Presença digital", description: "Sites, landing pages, cardápios digitais e catálogos que apresentam seu negócio com clareza e facilitam o contato." },
        { title: "Conteúdo comercial", description: "Vídeos, fotos e peças gráficas para mostrar seus produtos e serviços como eles merecem." },
        { title: "Atendimento e automação", description: "WhatsApp organizado: respostas automáticas, classificação de consultas e encaminhamento para a área indicada sem demoras." },
      ],
      cta: "Solicitar diagnóstico sem custo",
      ctaDetail: "Conheça o enfoque completo →",
    },
    portfolio: {
      heading1: "Projetos que ",
      headingHighlight: "falam por si mesmos",
      viewProject: "Ver projeto →",
      viewAll: "Ver todos os projetos",
      pageHeading: "Nosso portfólio completo",
      pageIntro: "Cada projeto resolve um problema real de um negócio real. Veja o que podemos fazer com o seu.",
      backHome: "← Voltar ao início",
      projects: [
        { title: "Grosso", description: "Loja online de moda urbana com catálogo dinâmico e carrinho integrado." },
        { title: "SocioGym Pro", description: "Plataforma SaaS de gestão integral para academias e centros esportivos." },
        { title: "MarketingMaster", description: "App educativa gamificada de marketing digital com módulos e certificados." },
        { title: "Ventix", description: "Ferramenta de vendas por WhatsApp com leads automáticos e acompanhamento." },
        { title: "FutMatch", description: "Plataforma para organizar partidas de futebol, montar times e gerenciar reservas." },
        { title: "FitCoach Hub", description: "Painel para personal trainers com treinos, acompanhamento e clientes." },
        { title: "Picca", description: "Site de pedidos online com cardápio digital e checkout direto pelo WhatsApp." },
        { title: "Invita Digital", description: "Convites digitais interativos com confirmação de presença em tempo real." },
      ],
    },

    contact: {
      heading1: "Tem uma ideia? ",
      headingHighlight: "Vamos conversar",
      subtitle: "Conte o que precisa e respondemos em menos de 24 horas.",
      namePlaceholder: "Seu nome",
      emailPlaceholder: "Seu email",
      messagePlaceholder: "Conte sua ideia...",
      send: "Enviar",
      altText: "Ou se preferir, fale direto:",
      altCta: "Fale agora",
      waPrefix: "Olá! Sou",
    },
    footer: {
      priceNote: "Cotação sob medida para cada projeto – respondemos pelo WhatsApp.",
    },
    servicios: {
      heading: "Soluções digitais para problemas digitais.",
      intro: "Não vendemos ferramentas soltas. Primeiro entendemos como seu negócio trabalha e depois propomos a solução que resolve o problema real.",
      journeyHeading: "O percurso de um cliente",
      journeyIntro: "Todo negócio com atividade real tem este percurso. Atuamos exatamente onde ele se interrompe, não em todos os pontos.",
      journey: [
        { title: "Descobre", text: "Encontra você por uma publicação, um anúncio ou uma indicação." },
        { title: "Busca informação", text: "Quer saber preços, produtos, horários ou serviços." },
        { title: "Tenta se comunicar", text: "Escreve pelo WhatsApp ou Instagram." },
        { title: "Avalia a compra", text: "Precisa de informação clara, confiança e uma resposta." },
        { title: "Compra ou reserva", text: "A oportunidade se concretiza." },
      ],
      areasHeading: "Nossas três áreas de trabalho",
      areas: [
        {
          title: "Presença digital",
          tagline: "Sites, landing pages, cardápios digitais, catálogos e páginas comerciais.",
          points: [
            "Landing pages comerciais",
            "Cardápios digitais e catálogos",
            "Páginas de serviços",
            "Integração com WhatsApp",
            "Formulários e botões de contato",
          ],
        },
        {
          title: "Conteúdo comercial",
          tagline: "Produção audiovisual e gráfica para apresentar produtos, serviços e propostas.",
          points: [
            "Vídeos de apresentação de produtos e serviços",
            "Reels de demonstração",
            "Fotografias comerciais",
            "Carrusséis informativos",
            "Peças para promoções e campanhas",
          ],
        },
        {
          title: "Atendimento e automação",
          tagline: "WhatsApp, respostas, formulários, acompanhamento e integrações.",
          points: [
            "Respostas automáticas e mensagens de boas-vindas",
            "Menús de opções e classificação de consultas",
            "Captura de dados e encaminhamento para a área indicada",
            "Acompanhamento de interessados",
            "Integrações com formulários, agendas e outras ferramentas",
          ],
        },
      ],
      processHeading: "Como trabalhamos",
      process: [
        { title: "Diagnóstico sem custo", text: "Conte o que acontece no seu negócio e detectamos onde o percurso do cliente se interrompe." },
        { title: "Proposta com escopo claro", text: "Definimos o que será feito, em qual prazo e o que você precisa do seu lado. Sem letras miúdas." },
        { title: "Entrega e acompanhamento", text: "Entregamos, testamos com você e ajustamos o que for necessário." },
      ],
      cta: "Solicitar diagnóstico sem custo",
      waMessage: "Olá, quero solicitar um diagnóstico para meu negócio",
      note: "Cada projeto é cotado conforme seu escopo. Sem custos surpresa.",
      backHome: "← Voltar ao início",
    },
  },
} as const;

// Use a widened type so both locales are assignable
export type Translations = {
  nav: { inicio: string; servicios: string; portfolio: string; contacto: string };
  hero: { title1: string; titleHighlight: string; title2: string; subtitle: string; cta: string };
  value: {
    heading1: string;
    headingHighlight: string;
    blocks: readonly { title: string; text: string }[];
  };
  services: {
    heading: string;
    intro: string;
    items: readonly { title: string; description: string }[];
    cta: string;
    ctaDetail: string;
  };
  portfolio: {
    heading1: string;
    headingHighlight: string;
    viewProject: string;
    viewAll: string;
    pageHeading: string;
    pageIntro: string;
    backHome: string;
    projects: readonly { title: string; description: string }[];

  };
  contact: {
    heading1: string;
    headingHighlight: string;
    subtitle: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    send: string;
    altText: string;
    altCta: string;
    waPrefix: string;
  };
  footer: { priceNote: string };
  servicios: {
    heading: string;
    intro: string;
    journeyHeading: string;
    journeyIntro: string;
    journey: readonly { title: string; text: string }[];
    areasHeading: string;
    areas: readonly {
      title: string;
      tagline: string;
      points: readonly string[];
    }[];
    processHeading: string;
    process: readonly { title: string; text: string }[];
    cta: string;
    waMessage: string;
    note: string;
    backHome: string;
  };
};
