/*
Direção revisada: Executivo corporativo, escuro, premium e compatível com leitura executiva/ATS.
Este arquivo usa hero com retrato integrado, linguagem objetiva, blocos de resultado, Core Skills por palavra-chave e experiências em formato corporativo.
Pergunta-guia: esta escolha reforça uma presença executiva clara, estratégica e orientada a performance?
*/

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Check,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const heroPhoto = "/jhonathan-hero-principal.png";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const metrics = [
  { label: "Experiência real", value: "15 anos", icon: TrendingUp },
];

const coreSkills = [
  "Growth Strategy",
  "Branding",
  "Performance Marketing",
  "CRM",
  "Sales Operations",
  "Business Development",
  "Lead Generation",
  "Automation",
  "AI Integration",
  "Landing Pages",
  "UX/UI",
  "Strategic Communication",
  "B2B Marketing",
  "KPI Analysis",
];

const experiences = [
  {
    role: "Head de Marketing / Marketing Strategist",
    company: "Agronavis",
    period: "Emprego atual",
    responsibilities: [
      "Desenvolvimento de estratégias de branding e posicionamento.",
      "Criação de funis de aquisição.",
      "Gestão de campanhas digitais.",
      "Estruturação de processos comerciais.",
      "Desenvolvimento de soluções internas com IA.",
      "Experiência em Account Based Marketing.",
    ],
    deliveries: ["aumento de conversão", "redução de retrabalho", "automação", "integração entre setores"],
  },
  {
    role: "Marketing Strategist",
    company: "Magnojet",
    period: "2020 até 2024",
    responsibilities: [
      "Desenvolvimento de estratégias de branding e posicionamento.",
      "Criação de funis de aquisição.",
      "Gestão de campanhas digitais.",
      "Gestão de Eventos e Feiras.",
    ],
    deliveries: ["aumento de conversão", "redução de retrabalho", "automação", "integração entre setores"],
  },
  {
    role: "Branding / Marketing Strategist",
    company: "Grupo Difere",
    period: "2019 até 2020",
    responsibilities: [
      "Desenvolvimento de estratégias de branding e posicionamento.",
      "Criação de funis de aquisição.",
      "Gestão de campanhas digitais.",
      "Desenvolvimento de PDV, embalagens, catálogos e vídeos.",
    ],
    deliveries: ["aumento de conversão", "redução de retrabalho", "automação", "integração entre setores"],
  },
];

const formation = ["Publicidade e Propaganda", "Unipar Universidade Paranaense"];

const skillBars = [
  { label: "Design", value: 94 },
  { label: "Branding", value: 96 },
  { label: "Inteligência de mercado", value: 91 },
  { label: "Criatividade", value: 93 },
  { label: "Trabalho em equipe", value: 89 },
  { label: "Análise de métricas", value: 92 },
];

const caseStudies = [
  {
    title: "Agronegócio",
    rows: [
      { label: "Desafio", value: "Aproximar marcas do agronegócio de produtores, distribuidores e tomadores de decisão com comunicação mais estratégica, acessível e alinhada à realidade do campo." },
      { label: "Solução", value: "Estratégias B2C focadas em posicionamento, aquisição e relacionamento, conectando marca, produto e público com clareza e consistência." },
      { label: "Resultado", value: "Maior proximidade entre marca e mercado, fortalecendo percepção de valor e acelerando jornadas comerciais no ambiente agro." },
    ],
  },
  {
    title: "Branding",
    rows: [
      { label: "Reposicionamento", value: "Reestruturação do discurso, diferenciais e narrativa para criar uma marca mais sólida, memorável e competitiva." },
      { label: "Identidade", value: "Construção de consistência visual e verbal para fortalecer presença comercial e reconhecimento de marca." },
      { label: "Percepção", value: "Comunicação mais clara, profissional e estratégica, aumentando autoridade e confiança perante o público-alvo." },
    ],
  },
  {
    title: "Operação",
    rows: [
      { label: "Integração", value: "Conexão entre marketing, vendas e processos internos para gerar mais alinhamento e fluidez operacional." },
      { label: "Automação", value: "Aplicação de sistemas internos e inteligência artificial para reduzir tarefas repetitivas e ampliar capacidade operacional." },
      { label: "Eficiência", value: "Processos mais rápidos, rastreáveis e orientados por indicadores, permitindo decisões mais precisas e escaláveis." },
    ],
  },
];

function SectionHeader({ label, title, description }: { label: string; title: ReactNode; description?: string }) {
  return (
    <motion.div
      className="section-header"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.52 }}
    >
      <span className="eyebrow">{label}</span>
      <div>
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
    </motion.div>
  );
}

function CoreSkill({ title, index }: { title: string; index: number }) {
  return (
    <motion.article
      className="core-skill-card"
      tabIndex={0}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.42, delay: index * 0.025 }}
    >
      <motion.div
        className="toggle-switch"
        aria-hidden="true"
        initial={{ backgroundColor: "rgba(15, 23, 42, 0.88)", borderColor: "rgba(147, 197, 253, 0.14)" }}
        whileInView={{ backgroundColor: "rgba(34, 197, 94, 0.9)", borderColor: "rgba(134, 239, 172, 0.55)" }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.45, delay: 0.14 + index * 0.025 }}
      >
        <motion.span
          initial={{ x: 0, backgroundColor: "rgba(191, 219, 254, 0.58)" }}
          whileInView={{ x: 18, backgroundColor: "#f0fdf4", boxShadow: "0 0 16px rgba(34, 197, 94, 0.66)" }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.45, delay: 0.14 + index * 0.025 }}
        />
      </motion.div>
      <h3>{title}</h3>
    </motion.article>
  );
}

function SkillBar({ label, value, index }: { label: string; value: number; index: number }) {
  return (
    <motion.article
      className="skill-bar-card"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
    >
      <div className="skill-bar-topline">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="skill-track" aria-label={`${label}: ${value} de 100`}>
        <motion.div
          className="skill-fill"
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.05, delay: 0.12 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.article>
  );
}

export default function Home() {
  return (
    <main className="site-shell">
      <section className="hero-section">
        <div className="executive-shell hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">Currículo executivo</span>
            <h1>Jhonathan Kern</h1>
            <p className="hero-specialties">Branding • Growth • Marketing</p>
            <p className="hero-lead">
              Especialista em posicionamento, aquisição de clientes e estruturação de operações de marketing orientadas a performance.
            </p>
            <div className="hero-meta">
              <span><MapPin size={16} /> Cascavel PR</span>
              <span><BriefcaseBusiness size={16} /> Head de Marketing</span>
            </div>
          </motion.div>

          <motion.aside
            className="hero-portrait-blend"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.78, delay: 0.08 }}
          >
            <img src={heroPhoto} alt="Jhonathan Kern em retrato preto e branco" />
          </motion.aside>
        </div>
      </section>

      <section className="executive-shell value-section" id="valor">
        <motion.div
          className="value-card glass-card"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <ShieldCheck size={24} />
          <div>
            <span>Executive summary</span>
            <h2>Marketing com <em>visão estratégica</em> e execução.</h2>
            <p>
              Profissional com experiência em branding, growth marketing e estruturação operacional, atuando no desenvolvimento de estratégias orientadas a performance, aquisição de clientes e otimização de processos internos. Experiência em posicionamento B2B e B2C para agro e indústrias, automação com IA e construção de presença estratégica para empresas.
            </p>
          </div>
        </motion.div>
        <div className="metric-grid">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.article
                className="metric-card glass-card"
                key={metric.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <Icon size={21} />
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </motion.article>
            );
          })}
        </div>
      </section>


      <section className="executive-shell content-section" id="skills">
        <SectionHeader
          label="Core skills"
          title={<>Competências <span>estratégicas.</span></>}
        />
        <div className="core-skills-grid">
          {coreSkills.map((skill, index) => (
            <CoreSkill key={skill} title={skill} index={index} />
          ))}
        </div>
        <motion.div
          className="skill-bars-panel glass-card"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.52, delay: 0.08 }}
        >
          <div className="skill-bars-heading compact-heading">
            <span>Proficiência aplicada</span>
          </div>
          <div className="skill-bars-grid">
            {skillBars.map((skill, index) => (
              <SkillBar key={skill.label} {...skill} index={index} />
            ))}
          </div>
        </motion.div>
      </section>


      <section className="executive-shell content-section" id="experiencia">
        <SectionHeader
          label="Experiência profissional"
          title={<>Formato <span>corporativo.</span></>}
          description="Histórico organizado por cargo, empresa, responsabilidades e principais entregas."
        />
        <div className="corporate-experience-list">
          {experiences.map((item, index) => (
            <motion.article
              className="corporate-experience-card glass-card"
              key={`${item.company}-${item.period}`}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <div className="experience-titleline">
                <div>
                  <span>{item.role}</span>
                  <h3>{item.company}</h3>
                </div>
                <strong>{item.period}</strong>
              </div>
              <div className="experience-content-grid">
                <div>
                  <h4>Responsabilidades</h4>
                  <ul>
                    {item.responsibilities.map((responsibility) => (
                      <li key={responsibility}><Check size={15} /> {responsibility}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Principais entregas</h4>
                  <div className="delivery-pill-grid">
                    {item.deliveries.map((delivery) => <span key={delivery}>{delivery}</span>)}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="executive-shell content-section" id="cases">
        <div className="case-grid">
          {caseStudies.map((study, index) => (
            <motion.article
              className="case-card glass-card"
              key={study.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.48, delay: index * 0.05 }}
            >
              <Sparkles size={22} />
              <h3>{study.title}</h3>
              <div className="case-rows">
                {study.rows.map((row) => (
                  <p key={row.label}><strong>{row.label}</strong>{row.value}</p>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="executive-shell final-grid">
        <motion.div
          className="formation-card glass-card"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <GraduationCap size={24} />
          <h2>Formação <span>acadêmica.</span></h2>
          <div className="pill-row">
            {formation.map((item) => <span key={item}>{item}</span>)}
          </div>
        </motion.div>

        <motion.div
          className="formation-card glass-card contact-card"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.06 }}
        >
          <Mail size={24} />
          <h2>Dados de <span>contato.</span></h2>
          <div className="contact-list">
            <a href="mailto:jhonathankern@gmail.com"><Mail size={16} /> jhonathankern@gmail.com</a>
            <a href="tel:+5545991052418"><Phone size={16} /> 45 99105-2418</a>
            <a href="https://www.linkedin.com/in/jhonathan-kern/" target="_blank" rel="noreferrer"><Linkedin size={16} /> linkedin.com/in/jhonathan-kern</a>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
