/** Dedicated campaign landings for own products (served at /l/:slug, never linked from the public UI). */
export interface LandingCopy {
  eyebrow: string;
  headline: string;
  sub: string;
  audience: string;
  benefits: { title: string; text: string }[];
  cta: string;
  ctaNote: string;
  waLabel: string;
  waMessage: string;
}

export interface ProductLanding {
  slug: string;
  /** Index in projectMeta / translations.portfolio.projects */
  project: number;
  copy: Record<"es" | "pt", LandingCopy>;
}

export const productLandings: ProductLanding[] = [
  {
    slug: "futmatch",
    project: 4,
    copy: {
      es: {
        eyebrow: "Para quienes organizan partidos",
        headline: "Armá el partido sin perseguir a nadie por WhatsApp.",
        sub: "FutMatch junta jugadores, arma equipos parejos y ordena las reservas en un solo lugar.",
        audience: "Grupos de amigos, ligas amateur y complejos de canchas.",
        benefits: [
          { title: "Convocatoria en un toque", text: "Cada jugador confirma su lugar y sabés al instante si están todos." },
          { title: "Equipos equilibrados", text: "Los equipos se arman solos según nivel y posición." },
          { title: "Reservas ordenadas", text: "Horarios, cancha y pagos visibles para todo el grupo." },
        ],
        cta: "Crear mi cuenta gratis",
        ctaNote: "Registro libre, sin tarjeta.",
        waLabel: "Lo quiero para mi complejo",
        waMessage: "Hola! Vi FutMatch y me interesa para mi complejo de canchas.",
      },
      pt: {
        eyebrow: "Para quem organiza partidas",
        headline: "Monte a partida sem correr atrás de ninguém no WhatsApp.",
        sub: "O FutMatch reúne jogadores, monta times equilibrados e organiza as reservas em um só lugar.",
        audience: "Grupos de amigos, ligas amadoras e quadras esportivas.",
        benefits: [
          { title: "Convocação em um toque", text: "Cada jogador confirma a vaga e você sabe na hora se estão todos." },
          { title: "Times equilibrados", text: "Os times se montam sozinhos por nível e posição." },
          { title: "Reservas organizadas", text: "Horários, quadra e pagamentos visíveis para todo o grupo." },
        ],
        cta: "Criar minha conta grátis",
        ctaNote: "Cadastro livre, sem cartão.",
        waLabel: "Quero para minha quadra",
        waMessage: "Olá! Vi o FutMatch e tenho interesse para minha quadra.",
      },
    },
  },
  {
    slug: "fitcoachub",
    project: 5,
    copy: {
      es: {
        eyebrow: "Para entrenadores personales",
        headline: "Tus alumnos, rutinas y avances en un solo panel.",
        sub: "FitCoach Hub reemplaza planillas y chats sueltos por un seguimiento profesional.",
        audience: "Personal trainers, coaches online y estudios boutique.",
        benefits: [
          { title: "Rutinas en minutos", text: "Creá planes y asignalos a cada alumno sin repetir trabajo." },
          { title: "Progreso visible", text: "Medidas, cargas y asistencia en un historial claro." },
          { title: "Imagen profesional", text: "Tus alumnos ven su plan desde el celular, con tu marca." },
        ],
        cta: "Probar gratis",
        ctaNote: "Registro libre, sin tarjeta.",
        waLabel: "Quiero una versión con mi marca",
        waMessage: "Hola! Vi FitCoach Hub y quiero una versión con mi marca.",
      },
      pt: {
        eyebrow: "Para personal trainers",
        headline: "Seus alunos, treinos e evolução em um só painel.",
        sub: "O FitCoach Hub substitui planilhas e conversas soltas por um acompanhamento profissional.",
        audience: "Personal trainers, coaches online e estúdios boutique.",
        benefits: [
          { title: "Treinos em minutos", text: "Crie planos e atribua a cada aluno sem retrabalho." },
          { title: "Evolução visível", text: "Medidas, cargas e frequência em um histórico claro." },
          { title: "Imagem profissional", text: "Seus alunos veem o plano pelo celular, com a sua marca." },
        ],
        cta: "Testar grátis",
        ctaNote: "Cadastro livre, sem cartão.",
        waLabel: "Quero uma versão com minha marca",
        waMessage: "Olá! Vi o FitCoach Hub e quero uma versão com minha marca.",
      },
    },
  },
  {
    slug: "invitadigital",
    project: 7,
    copy: {
      es: {
        eyebrow: "Para eventos y celebraciones",
        headline: "Invitaciones que se abren en el celular y confirman solas.",
        sub: "Invita Digital reúne fecha, ubicación, música y confirmación de asistencia en un enlace.",
        audience: "Casamientos, cumpleaños de 15, bautismos y eventos corporativos.",
        benefits: [
          { title: "Confirmación en tiempo real", text: "Sabés quién viene sin llamar uno por uno." },
          { title: "Todo en un enlace", text: "Mapa, cronograma, código de vestimenta y regalos." },
          { title: "Diseño a tu estilo", text: "Colores, fotos y música que acompañan el evento." },
        ],
        cta: "Ver una invitación de ejemplo",
        ctaNote: "Abrila desde tu celular.",
        waLabel: "Quiero la mía",
        waMessage: "Hola! Vi Invita Digital y quiero una invitación para mi evento.",
      },
      pt: {
        eyebrow: "Para eventos e celebrações",
        headline: "Convites que abrem no celular e confirmam sozinhos.",
        sub: "O Invita Digital reúne data, local, música e confirmação de presença em um link.",
        audience: "Casamentos, festas de 15 anos, batizados e eventos corporativos.",
        benefits: [
          { title: "Confirmação em tempo real", text: "Saiba quem vem sem ligar para cada um." },
          { title: "Tudo em um link", text: "Mapa, programação, traje e lista de presentes." },
          { title: "Design do seu jeito", text: "Cores, fotos e música que combinam com o evento." },
        ],
        cta: "Ver um convite de exemplo",
        ctaNote: "Abra pelo celular.",
        waLabel: "Quero o meu",
        waMessage: "Olá! Vi o Invita Digital e quero um convite para meu evento.",
      },
    },
  },
  {
    slug: "marketingmaster",
    project: 2,
    copy: {
      es: {
        eyebrow: "Para aprender marketing jugando",
        headline: "Aprendé marketing digital como si fuera un juego.",
        sub: "MarketingMaster te lleva por módulos cortos, desafíos y un certificado al final.",
        audience: "Emprendedores, estudiantes y equipos comerciales.",
        benefits: [
          { title: "Módulos cortos", text: "Conceptos claros que se aplican el mismo día." },
          { title: "Desafíos y puntos", text: "Avanzás de nivel a medida que practicás." },
          { title: "Certificado", text: "Al terminar, obtenés tu certificado digital." },
        ],
        cta: "Empezar ahora",
        ctaNote: "Acceso inmediato desde el navegador.",
        waLabel: "Lo quiero para mi equipo",
        waMessage: "Hola! Vi MarketingMaster y me interesa para mi equipo.",
      },
      pt: {
        eyebrow: "Para aprender marketing jogando",
        headline: "Aprenda marketing digital como se fosse um jogo.",
        sub: "O MarketingMaster leva você por módulos curtos, desafios e um certificado no final.",
        audience: "Empreendedores, estudantes e equipes comerciais.",
        benefits: [
          { title: "Módulos curtos", text: "Conceitos claros para aplicar no mesmo dia." },
          { title: "Desafios e pontos", text: "Você sobe de nível conforme pratica." },
          { title: "Certificado", text: "Ao terminar, você recebe seu certificado digital." },
        ],
        cta: "Começar agora",
        ctaNote: "Acesso imediato pelo navegador.",
        waLabel: "Quero para minha equipe",
        waMessage: "Olá! Vi o MarketingMaster e tenho interesse para minha equipe.",
      },
    },
  },
];
