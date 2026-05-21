import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  Shield,
  Zap,
  Star,
  CheckCircle2,
  ThumbsUp,
  MessageCircle,
  Crown,
  ChevronRight,
  Diamond,
  Mail,
  Heart,
  Send,
  Bookmark,
  MoreHorizontal,
} from "lucide-react";
import heroImg from "@assets/01_1779399807280.png";

import img03 from "@assets/03_1779399095021.jpg";
import img04 from "@assets/04_1779399095022.jpg";
import post01 from "@assets/05_1779401448333.jpg";
import post02 from "@assets/09_1779401448334.jpg";
import post03 from "@assets/19_1779401448335.jpg";
import post04 from "@assets/28_1779401448335.jpg";
import post05 from "@assets/33_1779401448336.jpg";
import post06 from "@assets/221_1779401448337.jpg";
import page01 from "@assets/01_1779401666256.jpg";
import page02 from "@assets/09_1779401666257.jpg";
import page03 from "@assets/12_1779401666258.jpg";
import page04 from "@assets/17_1779401666258.jpg";
import page05 from "@assets/25_1779401666259.jpg";
import page06 from "@assets/30_1779401666259.jpg";
import page07 from "@assets/34_1779401666260.jpg";
import page08 from "@assets/39_1779401666260.jpg";
import page09 from "@assets/221_1779401666261.jpg";

export default function LandingPage() {
  const [timeLeft, setTimeLeft] = useState(15 * 60);
  const [activePopup, setActivePopup] = useState(0);

  const popups = [
    "✨ Amanda de São Paulo acabou de comprar",
    "💖 Juliana de Belo Horizonte garantiu o kit",
    "🔥 Camila do Rio de Janeiro entrou agora",
    "✨ Fernanda de Curitiba acabou de comprar",
    "💎 Isabela de Brasília garantiu o completo",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const popupTimer = setInterval(() => {
      setActivePopup((prev) => (prev + 1) % popups.length);
    }, 4000);
    return () => clearInterval(popupTimer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeString = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* 1. URGENCY TOP BAR */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-[#ff6b9d] via-[#ff2e88] to-[#c1005b] text-white py-2 px-4 shadow-[0_4px_20px_rgba(255,46,136,0.4)] bg-[length:200%_auto] animate-[shimmer_2s_linear_infinite]">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-4 text-sm sm:text-base font-semibold">
          <span className="flex items-center gap-2">
            <span>⏰ Oferta acaba em</span>
            <span className="bg-white/20 px-2 py-0.5 rounded font-mono">
              {timeString}
            </span>
          </span>
          <span className="hidden sm:inline">•</span>
          <span>Compre antes que acabe</span>
        </div>
      </div>

      {/* 2. HERO SECTION */}
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-[#1a0011] text-white">
        {/* Glow Blobs */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#ff2e88] rounded-full mix-blend-screen filter blur-[100px] opacity-30 animate-[float_6s_ease-in-out_infinite]" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#c1005b] rounded-full mix-blend-screen filter blur-[120px] opacity-40 animate-[float_8s_ease-in-out_infinite_reverse]" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="flex flex-col items-center space-y-8 text-center"
          >
            <motion.div variants={fadeInUp} className="space-y-2">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-serif leading-tight text-center">
                <span className="block text-gray-300">Suas alunas enxergam</span>
                <span className="block text-gray-300">valor no seu</span>
                <span className="block bg-gradient-to-r from-[#ff6b9d] to-[#ff2e88] text-transparent bg-clip-text">
                  material?
                </span>
              </h1>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="relative w-full max-w-lg animate-[float_6s_ease-in-out_infinite]"
            >
              <div className="absolute inset-0 bg-[#ff2e88] filter blur-[60px] opacity-30 rounded-full" />
              <img
                src={heroImg}
                alt="Kit de Apostilas Premium"
                className="relative z-10 w-full mx-auto rounded-2xl shadow-2xl border border-white/10"
              />
            </motion.div>

            <motion.div variants={fadeInUp}>
              <p className="text-lg text-gray-300 max-w-lg leading-relaxed">
                Transforme seus cursos com apostilas premium editáveis no Canva e
                impressione suas clientes com um material profissional.
              </p>
            </motion.div>
            <motion.div variants={fadeInUp} className="pt-2">
              <button className="w-full sm:w-auto bg-gradient-to-r from-[#ff6b9d] via-[#ff2e88] to-[#c1005b] text-white font-bold text-lg px-8 py-4 rounded-full shadow-[0_0_20px_rgba(255,46,136,0.5)] hover:scale-105 transition-transform duration-300 animate-[pulse-glow_2s_infinite]">
                QUERO MEU KIT
              </button>
            </motion.div>
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap justify-center gap-4 text-sm text-gray-400"
            >
              <div className="flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-[#ff6b9d]" /> Acesso imediato
              </div>
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-[#ff6b9d]" /> Editável no Canva
              </div>
              <div className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-[#ff6b9d]" /> Pagamento seguro
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. PRODUCT SHOWCASE */}
      <section className="py-20 bg-white relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-6 text-gray-900">
              ✨ O que vai no kit
            </h2>

          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[
              { title: "Gel Moldado", sub: "Técnicas profissionais passo a passo", num: "01" },
              { title: "Fibra de Vidro", sub: "Técnicas profissionais passo a passo", num: "02" },
              { title: "Forms F1", sub: "Técnicas profissionais passo a passo", num: "03" },
              { title: "Gel na Tips", sub: "Técnicas profissionais passo a passo", num: "04" },
              { title: "Banho de Gel", sub: "Técnicas profissionais passo a passo", num: "05" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } },
                }}
                className="group relative overflow-hidden rounded-2xl cursor-default"
              >
                {/* Card gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-white via-[#fff0f7] to-[#ffe0ef] group-hover:from-[#fff0f7] group-hover:to-[#ffd0e8] transition-all duration-500" />
                {/* Glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_top_right,rgba(255,46,136,0.15),transparent_70%)]" />
                {/* Pink accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ff6b9d] via-[#ff2e88] to-[#c1005b] rounded-t-2xl" />

                <div className="relative p-6 flex items-center gap-5 border border-[#f0c0d8] group-hover:border-[#ff2e88]/40 rounded-2xl transition-colors duration-300 shadow-[0_4px_24px_rgba(255,46,136,0.06)] group-hover:shadow-[0_8px_40px_rgba(255,46,136,0.18)]">
                  {/* Number badge */}
                  <div className="flex-none w-14 h-14 rounded-xl bg-gradient-to-br from-[#ff6b9d] to-[#ff2e88] flex items-center justify-center shadow-[0_4px_16px_rgba(255,46,136,0.4)] group-hover:shadow-[0_6px_24px_rgba(255,46,136,0.6)] transition-shadow duration-300">
                    <span className="text-white font-black text-lg leading-none">{item.num}</span>
                  </div>
                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#ff2e88]/70 mb-0.5">Apostila</p>
                    <h3 className="font-black text-gray-900 text-lg leading-tight group-hover:text-[#c1005b] transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1 leading-snug">{item.sub}</p>
                  </div>
                  {/* Check icon */}
                  <div className="flex-none w-8 h-8 rounded-full bg-white border-2 border-[#ff2e88]/20 group-hover:border-[#ff2e88] group-hover:bg-[#ff2e88] flex items-center justify-center transition-all duration-300 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#ff2e88] group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BENEFITS SECTION */}
      <section className="py-24 bg-[#0d0009] relative overflow-hidden">
        {/* Background atmosphere */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#ff2e88] rounded-full mix-blend-screen filter blur-[160px] opacity-10" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#c1005b] rounded-full mix-blend-screen filter blur-[120px] opacity-15 animate-[float_10s_ease-in-out_infinite]" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#ff6b9d] rounded-full mix-blend-screen filter blur-[120px] opacity-10 animate-[float_8s_ease-in-out_infinite_reverse]" />
          {/* Subtle grid */}
          <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage:"linear-gradient(rgba(255,46,136,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,46,136,1) 1px,transparent 1px)", backgroundSize:"60px 60px"}} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Section header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-20"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.3em] text-[#ff6b9d] mb-4 px-4 py-1.5 rounded-full border border-[#ff2e88]/30 bg-[#ff2e88]/10">
              Por que escolher
            </span>
            <h2 className="text-4xl md:text-5xl font-black font-serif text-white leading-tight">
              Tudo que você precisa,<br />
              <span className="bg-gradient-to-r from-[#ff6b9d] via-[#ff2e88] to-[#ff6b9d] text-transparent bg-clip-text">
                em um só kit
              </span>
            </h2>
          </motion.div>

          {/* Bento-style grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {[
              {
                title: "Editável no Canva",
                desc: "Personalize textos, cores e imagens com sua marca em minutos. Sem precisar de designer.",
                icon: <Star className="w-6 h-6" />,
                tag: "100% editável",
                accent: "from-[#ff6b9d] to-[#ff2e88]",
              },
              {
                title: "Design Premium",
                desc: "Visual sofisticado que impressiona suas alunas e eleva o nível do seu curso instantaneamente.",
                icon: <Diamond className="w-6 h-6" />,
                tag: "Nível agência",
                accent: "from-[#ff2e88] to-[#c1005b]",
              },
              {
                title: "Entrega Imediata",
                desc: "Acesso direto no seu e-mail logo após a confirmação do pagamento. Sem espera.",
                icon: <Zap className="w-6 h-6" />,
                tag: "Acesso instantâneo",
                accent: "from-[#c1005b] to-[#ff2e88]",
              },
              {
                title: "Para Nail Designers",
                desc: "Material criado especialmente para instrutoras. Cada detalhe pensado para o seu público.",
                icon: <Crown className="w-6 h-6" />,
                tag: "Feito pra você",
                accent: "from-[#ff6b9d] to-[#c1005b]",
              },
            ].map((benefit, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: { opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" } },
                }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group relative rounded-2xl overflow-hidden cursor-default"
              >
                {/* Glass card */}
                <div className="absolute inset-0 bg-white/[0.04] backdrop-blur-sm border border-white/10 rounded-2xl group-hover:border-[#ff2e88]/40 transition-colors duration-400" />
                {/* Hover glow sweep */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(ellipse_at_top_left,rgba(255,46,136,0.12),transparent_65%)] rounded-2xl" />

                <div className="relative p-7 flex flex-col h-full min-h-[220px]">
                  {/* Top row: icon + tag */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${benefit.accent} flex items-center justify-center text-white shadow-[0_4px_20px_rgba(255,46,136,0.35)] group-hover:shadow-[0_6px_30px_rgba(255,46,136,0.55)] transition-shadow duration-300`}>
                      {benefit.icon}
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-widest bg-gradient-to-r ${benefit.accent} text-transparent bg-clip-text border border-[#ff2e88]/25 px-2.5 py-1 rounded-full`}>
                      {benefit.tag}
                    </span>
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <h3 className="text-xl font-black text-white mb-2 leading-tight group-hover:text-[#ff9dc4] transition-colors duration-300">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-white/45 leading-relaxed group-hover:text-white/65 transition-colors duration-300">
                      {benefit.desc}
                    </p>
                  </div>

                  {/* Bottom line accent */}
                  <div className={`mt-6 h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${benefit.accent} rounded-full transition-all duration-500`} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="py-14 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-10"
          >
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#ff2e88]/70">Simples assim</span>
            <h2 className="text-2xl md:text-3xl font-black font-serif mt-1 text-gray-900">
              Como funciona?
            </h2>
          </motion.div>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-0 md:gap-0 max-w-3xl mx-auto">
            {[
              { step: "01", title: "Receba no e-mail", desc: "Acesso imediato após a compra", icon: <Mail className="w-5 h-5" /> },
              { step: "02", title: "Edite no Canva", desc: "Personalize com sua marca", icon: <Star className="w-5 h-5" /> },
              { step: "03", title: "Use nas suas aulas", desc: "Imprima ou envie digital — material que impressiona", icon: <Crown className="w-5 h-5" /> },
            ].map((item, i) => (
              <div key={i} className="flex md:flex-col items-center md:items-center flex-1 w-full">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="flex md:flex-col items-center gap-4 md:gap-0 md:text-center w-full md:w-auto px-4 py-4 md:py-0"
                >
                  {/* Step bubble */}
                  <div className="relative flex-none">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#ff6b9d] to-[#ff2e88] flex items-center justify-center text-white shadow-[0_4px_18px_rgba(255,46,136,0.35)]">
                      {item.icon}
                    </div>
                    <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-white border-2 border-[#ff2e88] text-[10px] font-black text-[#ff2e88] flex items-center justify-center leading-none">
                      {i + 1}
                    </span>
                  </div>
                  {/* Text */}
                  <div className="md:mt-4 text-left md:text-center">
                    <p className="font-black text-gray-900 text-base leading-tight">{item.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
                  </div>
                </motion.div>

                {/* Connector — hidden on last */}
                {i < 2 && (
                  <div className="hidden md:flex flex-1 items-center justify-center px-2 self-start mt-7">
                    <div className="w-full h-px bg-gradient-to-r from-[#ff6b9d] to-[#ff2e88] opacity-30 relative">
                      <ChevronRight className="w-4 h-4 text-[#ff2e88] absolute -right-2 -top-2" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5.5 APOSTILA PAGES CAROUSEL */}
      <section className="py-20 bg-[#0d0009] relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#ff2e88] rounded-full mix-blend-screen filter blur-[180px] opacity-8" />
        </div>

        <div className="container mx-auto px-4 relative z-10 mb-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.3em] text-[#ff6b9d] mb-4 px-4 py-1.5 rounded-full border border-[#ff2e88]/30 bg-[#ff2e88]/10">
              Conteúdo real
            </span>
            <h2 className="text-3xl md:text-5xl font-black font-serif text-white leading-tight mb-4">
              Um pouquinho das páginas
              <br />
              <span className="bg-gradient-to-r from-[#ff6b9d] via-[#ff2e88] to-[#ff6b9d] text-transparent bg-clip-text">
                das apostilas
              </span>
            </h2>
            <p className="text-white/50 text-base md:text-lg max-w-xl mx-auto">
              Material 100% profissional — visual de agência, conteúdo completo e totalmente editável no Canva.
            </p>
          </motion.div>
        </div>

        {/* Carousel track 1 — left to right */}
        <div className="relative overflow-hidden mb-4">
          <div className="flex gap-4 animate-[marquee_35s_linear_infinite]" style={{ width: "max-content" }}>
            {[page01, page02, page03, page04, page05, page06, page07, page08, page09,
              page01, page02, page03, page04, page05, page06, page07, page08, page09].map((img, i) => (
              <div
                key={i}
                className="relative flex-none w-52 h-72 rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.5)] border border-white/10 hover:border-[#ff2e88]/50 transition-all duration-300 hover:scale-105 hover:shadow-[0_12px_40px_rgba(255,46,136,0.25)]"
              >
                <img src={img} alt={`Página da apostila ${(i % 9) + 1}`} className="w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            ))}
          </div>
        </div>

        {/* Carousel track 2 — right to left (offset) */}
        <div className="relative overflow-hidden">
          <div className="flex gap-4 animate-[marquee-reverse_40s_linear_infinite]" style={{ width: "max-content" }}>
            {[page05, page06, page07, page08, page09, page01, page02, page03, page04,
              page05, page06, page07, page08, page09, page01, page02, page03, page04].map((img, i) => (
              <div
                key={i}
                className="relative flex-none w-52 h-72 rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.5)] border border-white/10 hover:border-[#ff2e88]/50 transition-all duration-300 hover:scale-105 hover:shadow-[0_12px_40px_rgba(255,46,136,0.25)]"
              >
                <img src={img} alt={`Página da apostila ${(i % 9) + 1}`} className="w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            ))}
          </div>
        </div>

        {/* Edge fade overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0d0009] to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0d0009] to-transparent pointer-events-none z-10" />
      </section>

      {/* 6. TESTIMONIALS SECTION 1 */}
      <section className="py-20 bg-[#fafafa]">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#ff2e88]/70">Avaliações reais</span>
            <h2 className="text-3xl md:text-4xl font-black font-serif mt-1 text-gray-900">
              Veja como essas instrutoras <span className="text-[#ff2e88]">transformaram</span> seus cursos!
            </h2>
            <div className="flex justify-center gap-0.5 mt-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4 mb-12">
            {[
              {
                handle: "juliana.naildesigner",
                name: "Juliana Martins",
                avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&crop=face",
                location: "São Paulo, SP",
                postImg: post01,
                comment: "Gente… minhas alunas ficaram APAIXONADAS! 😭💅 As apostilas deixaram meu curso com cara de PREMIUM! Super completas, lindas e muito fáceis de editar. Vale cada centavo! 💖",
                likes: 1247,
                comments: 83,
                time: "2 horas",
              },
              {
                handle: "camila.nails_studio",
                name: "Camila Souza",
                avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=80&h=80&fit=crop&crop=face",
                location: "Belo Horizonte, MG",
                postImg: post02,
                comment: "Eu economizei HORAS criando material! 🕐 É só editar no Canva e fica tudo pronto, com a minha cara e super profissional! Minhas alunas amam e eu também! 🥰✨",
                likes: 892,
                comments: 61,
                time: "5 horas",
              },
              {
                handle: "fernanda_nail_art",
                name: "Fernanda Almeida",
                avatar: "https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?w=80&h=80&fit=crop&crop=face",
                location: "Rio de Janeiro, RJ",
                postImg: post03,
                comment: "Melhor investimento que fiz pro meu curso! As apostilas são lindas, completas e 100% editáveis. Minhas alunas valorizam muito mais o material e meu curso ficou OUTRO NÍVEL! 🎉💖",
                likes: 2561,
                comments: 142,
                time: "1 dia",
              },
            ].map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
                style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
              >
                {/* IG Header */}
                <div className="flex items-center justify-between px-3 py-2.5">
                  <div className="flex items-center gap-2.5">
                    {/* Avatar with IG gradient ring */}
                    <div className="p-[2px] rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]">
                      <div className="p-[2px] rounded-full bg-white">
                        <img src={p.avatar} alt={p.name} className="w-8 h-8 rounded-full object-cover" />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900 leading-tight">{p.handle}</p>
                      <p className="text-[10px] text-gray-500 leading-tight">{p.location}</p>
                    </div>
                  </div>
                  <MoreHorizontal className="w-5 h-5 text-gray-700" />
                </div>

                {/* Post Image */}
                <div className="relative w-full aspect-square bg-gray-100 overflow-hidden">
                  <img src={p.postImg} alt="post" className="w-full h-full object-cover" />
                </div>

                {/* Action bar */}
                <div className="px-3 pt-2.5 pb-1">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-3.5">
                      <Heart className="w-6 h-6 text-[#ff2e88] fill-[#ff2e88]" />
                      <MessageCircle className="w-6 h-6 text-gray-800" />
                      <Send className="w-6 h-6 text-gray-800" />
                    </div>
                    <Bookmark className="w-6 h-6 text-gray-800" />
                  </div>

                  {/* Likes */}
                  <p className="text-xs font-bold text-gray-900 mb-1">
                    {p.likes.toLocaleString("pt-BR")} curtidas
                  </p>

                  {/* Caption */}
                  <p className="text-xs text-gray-900 leading-snug">
                    <span className="font-bold mr-1">{p.handle}</span>
                    {p.comment}
                  </p>

                  {/* Comments link */}
                  <p className="text-xs text-gray-400 mt-1 cursor-pointer hover:text-gray-600">
                    Ver todos os {p.comments} comentários
                  </p>

                  {/* Time */}
                  <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wide">
                    há {p.time}
                  </p>
                </div>

                {/* Comment input */}
                <div className="flex items-center gap-2 px-3 py-2 border-t border-gray-100">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#ff6b9d] to-[#ff2e88] flex-none" />
                  <p className="text-xs text-gray-400 flex-1">Adicionar um comentário...</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <button className="w-full sm:w-auto bg-gradient-to-r from-[#ff6b9d] via-[#ff2e88] to-[#c1005b] text-white font-bold text-lg px-10 py-5 rounded-full shadow-[0_0_20px_rgba(255,46,136,0.4)] hover:scale-105 transition-transform duration-300 animate-[pulse-glow_2s_infinite]">
              QUERO MEU KIT PREMIUM AGORA!
            </button>
          </div>
        </div>
      </section>

      {/* 7. IMAGE CAROUSEL */}
      <section className="py-16 bg-[#1a0011] overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#1a0011] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#1a0011] to-transparent z-10 pointer-events-none" />
        
        <div className="flex w-[200%] sm:w-[150%] md:w-[120%] lg:w-[100%] gap-6 animate-[scroll-x_30s_linear_infinite]">
          {[heroImg, img03, img04, heroImg, img03, img04].map((src, i) => (
            <div key={i} className="flex-none w-[280px] sm:w-[350px] md:w-[400px]">
              <img
                src={src}
                alt={`Gallery ${i}`}
                className="w-full rounded-xl shadow-2xl border border-white/10 object-cover aspect-[4/3]"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 8. TESTIMONIALS SECTION 2 */}
      <section className="py-20 bg-[#fafafa]">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#ff2e88]/70">Mais resultados</span>
            <h2 className="text-2xl md:text-3xl font-black font-serif mt-1 text-gray-900">
              Elas já estão usando 💖
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                handle: "amanda.nails_br",
                name: "Amanda Costa",
                avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
                location: "Curitiba, PR",
                postImg: post04,
                comment: "Menina eu tô apaixonada nessas apostilas 😭 Parecem material de curso caro demais! Compra sem medo gente, vale cada centavo! 💅",
                likes: 743,
                comments: 38,
                time: "3 horas",
              },
              {
                handle: "bianca_nail_art",
                name: "Bianca Lima",
                avatar: "https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?w=80&h=80&fit=crop&crop=face",
                location: "Fortaleza, CE",
                postImg: post05,
                comment: "Minhas clientes começaram me valorizar muito mais. 💕 Todo mundo elogiou o material! Recomendo demais pra quem é instrutora! ⭐",
                likes: 512,
                comments: 29,
                time: "6 horas",
              },
              {
                handle: "larissa.designer.nail",
                name: "Larissa Santos",
                avatar: "https://images.unsplash.com/photo-1558203728-00f45181dd84?w=80&h=80&fit=crop&crop=face",
                location: "Porto Alegre, RS",
                postImg: post06,
                comment: "Tudo editável e muito fácil de mexer. Em 10 minutos já deixei com a minha cara! 🎨✨ Amei demais esse kit!",
                likes: 631,
                comments: 45,
                time: "12 horas",
              },
            ].map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
                style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
              >
                {/* IG Header */}
                <div className="flex items-center justify-between px-3 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="p-[2px] rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]">
                      <div className="p-[2px] rounded-full bg-white">
                        <img src={p.avatar} alt={p.name} className="w-8 h-8 rounded-full object-cover" />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900 leading-tight">{p.handle}</p>
                      <p className="text-[10px] text-gray-500 leading-tight">{p.location}</p>
                    </div>
                  </div>
                  <MoreHorizontal className="w-5 h-5 text-gray-700" />
                </div>

                {/* Post Image */}
                <div className="relative w-full aspect-square bg-gray-100 overflow-hidden">
                  <img src={p.postImg} alt="post" className="w-full h-full object-cover" />
                </div>

                {/* Action bar */}
                <div className="px-3 pt-2.5 pb-1">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-3.5">
                      <Heart className="w-6 h-6 text-[#ff2e88] fill-[#ff2e88]" />
                      <MessageCircle className="w-6 h-6 text-gray-800" />
                      <Send className="w-6 h-6 text-gray-800" />
                    </div>
                    <Bookmark className="w-6 h-6 text-gray-800" />
                  </div>
                  <p className="text-xs font-bold text-gray-900 mb-1">
                    {p.likes.toLocaleString("pt-BR")} curtidas
                  </p>
                  <p className="text-xs text-gray-900 leading-snug">
                    <span className="font-bold mr-1">{p.handle}</span>
                    {p.comment}
                  </p>
                  <p className="text-xs text-gray-400 mt-1 cursor-pointer hover:text-gray-600">
                    Ver todos os {p.comments} comentários
                  </p>
                  <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wide">
                    há {p.time}
                  </p>
                </div>

                <div className="flex items-center gap-2 px-3 py-2 border-t border-gray-100">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#ff6b9d] to-[#ff2e88] flex-none" />
                  <p className="text-xs text-gray-400 flex-1">Adicionar um comentário...</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TRUST / SECURITY */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-12"
          >
            <Crown className="w-12 h-12 text-[#ff2e88] mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-gray-900">
              Sua compra 100% segura!
            </h2>
          </motion.div>
          
          <img src={img04} alt="Trust Banner" className="max-w-2xl w-full mx-auto rounded-2xl shadow-lg mb-16" />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Garantia de 7 dias",
                desc: "Se não amar, devolvemos 100% do seu dinheiro",
                icon: <Shield className="w-8 h-8 text-[#ff2e88]" />
              },
              {
                title: "Acesso Imediato",
                desc: "Seu acesso é enviado na hora, direto no seu e-mail",
                icon: <Zap className="w-8 h-8 text-[#ff2e88]" />
              },
              {
                title: "Editáveis no Canva",
                desc: "Edite pelo celular ou computador no Canva grátis",
                icon: <Star className="w-8 h-8 text-[#ff2e88]" />
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-[#fff0f5] rounded-full flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-lg mb-2 text-gray-900">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. PRICING SECTION */}
      <section className="py-24 bg-[#1a0011] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#ff2e88]/10 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10 max-w-6xl">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold font-serif text-center mb-16 text-white"
          >
            Escolha sua versão
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Basic Card */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-xl order-2 md:order-1 relative z-10"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Kit Básico</h3>
              <div className="text-gray-400 line-through mb-1">De R$ 197</div>
              <div className="text-4xl font-bold text-[#ff2e88] mb-6">R$ 27,00</div>
              <p className="text-gray-600 mb-8 border-b border-gray-100 pb-8">
                Apenas as apostilas do kit básico
              </p>
              <button className="w-full border-2 border-[#ff2e88] text-[#ff2e88] font-bold py-4 rounded-full hover:bg-[#ff2e88] hover:text-white transition-colors duration-300">
                QUERO MEU KIT
              </button>
            </motion.div>

            {/* Premium Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-b from-[#2d0020] to-[#1a0011] rounded-3xl p-10 shadow-[0_0_40px_rgba(255,46,136,0.3)] border border-[#ff2e88] relative order-1 md:order-2 z-20 md:-ml-4 transform md:scale-105 animate-[pulse-glow_3s_infinite]"
            >
              <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#ff6b9d] to-[#ff2e88] text-white font-bold px-6 py-2 rounded-full shadow-lg whitespace-nowrap">
                🔥 MAIS VENDIDO
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">Kit Completo</h3>
              <div className="text-gray-400 line-through mb-1">De R$ 297</div>
              <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b9d] to-[#ff2e88] mb-8">
                R$ 47,00
              </div>
              
              <ul className="space-y-4 mb-10 text-gray-300">
                <li className="flex items-center gap-3"><CheckCircle2 className="w-6 h-6 text-[#ff2e88] flex-shrink-0" /> <span className="font-semibold text-white">Todas as apostilas</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-6 h-6 text-[#ff2e88] flex-shrink-0" /> <span>Pack Instagram (+300 posts editáveis)</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-6 h-6 text-[#ff2e88] flex-shrink-0" /> <span>Certificado</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-6 h-6 text-[#ff2e88] flex-shrink-0" /> <span>Formulários profissionais</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-6 h-6 text-[#ff2e88] flex-shrink-0" /> <span>Contratos editáveis</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-6 h-6 text-[#ff2e88] flex-shrink-0" /> <span className="text-[#ff6b9d] font-bold">+3 bônus extras exclusivos</span></li>
              </ul>

              <button className="w-full bg-gradient-to-r from-[#ff6b9d] via-[#ff2e88] to-[#c1005b] text-white font-black text-lg py-5 rounded-full shadow-[0_0_20px_rgba(255,46,136,0.6)] hover:scale-105 transition-transform duration-300 flex items-center justify-center gap-2">
                QUERO ACESSO COMPLETO <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 11. GUARANTEE */}
      <section className="py-20 bg-gradient-to-r from-[#ff6b9d] via-[#ff2e88] to-[#c1005b] text-white text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <Shield className="w-20 h-20 mx-auto mb-8 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
            <h2 className="text-3xl md:text-5xl font-bold font-serif mb-6">
              🛡️ Garantia de 30 dias
            </h2>
            <p className="text-lg md:text-xl font-medium leading-relaxed opacity-90">
              Confiamos tanto nessas apostilas que garantimos: ou você ama o material ou devolvemos seu dinheiro. Sem perguntas, sem burocracia. Compre com total tranquilidade.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 12. FINAL CTA */}
      <section className="py-24 bg-[#0d0009] text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,46,136,0.15)_0%,transparent_70%)]" />
        <div className="container mx-auto px-4 relative z-10 max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-4xl md:text-6xl font-black font-serif text-white mb-6">
              Não deixe para depois
            </h2>
            <p className="text-xl text-gray-400 mb-12">
              Sua próxima aluna vai perceber a diferença no material que você entrega.
            </p>
            <button className="w-full sm:w-auto bg-gradient-to-r from-[#ff6b9d] via-[#ff2e88] to-[#c1005b] text-white font-black text-xl px-12 py-6 rounded-full shadow-[0_0_30px_rgba(255,46,136,0.5)] hover:scale-105 transition-transform duration-300 animate-[pulse-glow_2s_infinite]">
              QUERO MEU KIT AGORA →
            </button>
          </motion.div>
        </div>
      </section>

      {/* 13. FOOTER */}
      <footer className="bg-black text-gray-500 py-8 text-center text-sm border-t border-white/5">
        <div className="container mx-auto px-4">
          <p className="mb-2">@rainhadasapostilas2026</p>
          <p className="text-xs opacity-50 max-w-2xl mx-auto">
            Este site não é afiliado ao Facebook ou a qualquer entidade do Facebook. 
            Depois que você sair do Facebook, a responsabilidade não é deles e sim do nosso site.
          </p>
        </div>
      </footer>

      {/* FLOATING ELEMENTS */}
      
      {/* Purchase Popup */}
      <div className="fixed bottom-6 left-6 z-50 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePopup}
            initial={{ opacity: 0, x: -50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.4 }}
            className="bg-white/90 backdrop-blur-md border-l-4 border-[#ff2e88] p-4 rounded-r-lg shadow-xl text-sm font-medium text-gray-900 max-w-xs"
          >
            {popups[activePopup]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 group flex items-center"
      >
        <div className="mr-3 bg-white px-3 py-1.5 rounded-lg shadow-lg text-sm font-semibold text-gray-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-4 group-hover:translate-x-0">
          Precisa de ajuda?
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75" />
          <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-xl relative z-10 hover:bg-green-600 transition-colors">
            <MessageCircle className="w-7 h-7" />
          </div>
        </div>
      </a>
    </div>
  );
}
