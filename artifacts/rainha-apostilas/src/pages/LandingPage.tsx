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
import VSLPlayer from "@/components/VSLPlayer";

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
              <h1 className="leading-tight text-center" style={{ fontFamily: "'Nunito', sans-serif" }}>
                <span className="block text-3xl md:text-4xl lg:text-5xl font-extrabold text-white/80 tracking-wide">
                  KIT COMPLETO · APOSTILAS
                </span>
                <span
                  className="block text-5xl md:text-6xl lg:text-7xl font-black tracking-tight"
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    background: "linear-gradient(135deg, #ff9dc4 0%, #ff2e88 45%, #ff6b9d 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    filter: "drop-shadow(0 0 24px rgba(255,46,136,0.55))",
                  }}
                >
                  NAIL DESIGNER
                </span>
              </h1>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="relative w-full max-w-2xl"
            >
              <div className="absolute -inset-4 bg-[#ff2e88] filter blur-[80px] opacity-20 rounded-3xl pointer-events-none" />
              <div className="relative z-10">
                <VSLPlayer />
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <p className="text-lg text-gray-300 max-w-lg leading-relaxed">
                Transforme seus cursos com apostilas premium editáveis no Canva e
                impressione suas clientes com um material profissional.
              </p>
            </motion.div>
            <motion.div variants={fadeInUp} className="pt-2">
              <a href="#precos" className="inline-block w-full sm:w-auto bg-gradient-to-r from-[#ff6b9d] via-[#ff2e88] to-[#c1005b] text-white font-bold text-lg px-8 py-4 rounded-full shadow-[0_0_20px_rgba(255,46,136,0.5)] hover:scale-105 transition-transform duration-300 animate-[pulse-glow_2s_infinite] text-center">
                QUERO MEU KIT
              </a>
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

      {/* PRICING SECTION */}
      <section id="precos" className="py-24 bg-[#1a0011] relative overflow-hidden">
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
              <a href="https://pay.cakto.com.br/iu7f66t_894607" target="_blank" rel="noopener noreferrer" className="block w-full border-2 border-[#ff2e88] text-[#ff2e88] font-bold py-4 rounded-full hover:bg-[#ff2e88] hover:text-white transition-colors duration-300 text-center">
                QUERO MEU KIT
              </a>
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

              <a href="https://pay.cakto.com.br/nh6qf6n_894610" target="_blank" rel="noopener noreferrer" className="block w-full bg-gradient-to-r from-[#ff6b9d] via-[#ff2e88] to-[#c1005b] text-white font-black text-lg py-5 rounded-full shadow-[0_0_20px_rgba(255,46,136,0.6)] hover:scale-105 transition-transform duration-300 text-center">
                QUERO MEU KIT COMPLETO →
              </a>
            </motion.div>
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

      {/* 6. WHATSAPP TESTIMONIALS */}
      <section className="py-20 bg-[#f0f2f5]">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#ff2e88]/70">O que dizem as clientes</span>
            <h2 className="text-3xl md:text-4xl font-black font-serif mt-1 text-gray-900">
              Conversas <span className="text-[#ff2e88]">reais</span> no WhatsApp
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5 mb-12">
            {([
              {
                name: "Juliana M.",
                avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&crop=face",
                online: "visto por último às 14h",
                messages: [
                  { from: "me",     text: "Oi, conseguiu acessar? 😊",        time: "14:02" },
                  { from: "client", text: "Simmm 😍",                          time: "14:04" },
                  { from: "client", text: "Abriu tudo certinho aqui",           time: "14:04" },
                  { from: "client", text: "Já tô editando no Canva ❤️",        time: "14:05" },
                ],
              },
              {
                name: "Camila S.",
                avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=80&h=80&fit=crop&crop=face",
                online: "visto por último às 09h",
                messages: [
                  { from: "me",     text: "Deu certo o acesso?",               time: "09:11" },
                  { from: "client", text: "Deu sim",                           time: "09:13" },
                  { from: "client", text: "Achei que ia ser complicado mexer", time: "09:13" },
                  { from: "client", text: "Mas é super fácil 😍",              time: "09:14" },
                ],
              },
              {
                name: "Fernanda A.",
                avatar: "https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?w=80&h=80&fit=crop&crop=face",
                online: "visto por último às 18h",
                messages: [
                  { from: "me",     text: "O que achou das apostilas?",                   time: "18:22" },
                  { from: "client", text: "Nossa eu amei ❤️",                             time: "18:25" },
                  { from: "client", text: "Ficaram muito mais bonitas que as que eu fazia", time: "18:25" },
                  { from: "client", text: "Valeu muito a pena",                           time: "18:26" },
                ],
              },
            ] as { name: string; avatar: string; online: string; messages: { from: string; text: string; time: string }[] }[]).map((chat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="rounded-2xl overflow-hidden shadow-lg"
                style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
              >
                {/* WA Header */}
                <div className="flex items-center gap-3 px-4 py-3" style={{ background: "#075e54" }}>
                  <img
                    src={chat.avatar}
                    alt={chat.name}
                    loading="lazy"
                    className="w-9 h-9 rounded-full object-cover border-2 border-white/20"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-semibold leading-tight">{chat.name}</p>
                    <p className="text-white/60 text-[10px] leading-tight truncate">{chat.online}</p>
                  </div>
                  {/* dots */}
                  <div className="flex flex-col gap-[3px] opacity-70">
                    {[0,1,2].map(d => <div key={d} className="w-1 h-1 rounded-full bg-white" />)}
                  </div>
                </div>

                {/* WA Chat background */}
                <div
                  className="px-3 py-4 flex flex-col gap-1.5 min-h-[200px]"
                  style={{
                    background: "#e5ddd5",
                    backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='300' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='300' height='300' fill='%23e5ddd5' opacity='0.95'/%3E%3C/svg%3E\")",
                  }}
                >
                  {chat.messages.map((msg, j) => (
                    <div key={j} className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}>
                      <div
                        className="relative max-w-[80%] px-3 py-1.5 rounded-lg text-[13px] leading-snug shadow-sm"
                        style={{
                          background: msg.from === "me" ? "#dcf8c6" : "#ffffff",
                          borderRadius: msg.from === "me"
                            ? "12px 2px 12px 12px"
                            : "2px 12px 12px 12px",
                        }}
                      >
                        <span className="text-gray-800">{msg.text}</span>
                        <span className="inline-flex items-center gap-0.5 ml-2 float-right mt-1">
                          <span className="text-[10px] text-gray-400">{msg.time}</span>
                          {msg.from === "me" && (
                            <svg width="14" height="9" viewBox="0 0 16 11" fill="none" className="ml-0.5">
                              <path d="M1 5.5L5 9.5L11 1" stroke="#53bdeb" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M5 5.5L9 9.5L15 1" stroke="#53bdeb" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          )}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* WA Input bar */}
                <div className="flex items-center gap-2 px-3 py-2 bg-[#f0f0f0] border-t border-gray-200">
                  <div className="flex-1 bg-white rounded-full px-4 py-1.5 text-[12px] text-gray-400">
                    Mensagem
                  </div>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#075e54" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                      <path d="M2 21l21-9L2 3v7l15 2-15 2z"/>
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <a href="#precos" className="inline-block w-full sm:w-auto bg-gradient-to-r from-[#ff6b9d] via-[#ff2e88] to-[#c1005b] text-white font-bold text-lg px-10 py-5 rounded-full shadow-[0_0_20px_rgba(255,46,136,0.4)] hover:scale-105 transition-transform duration-300 animate-[pulse-glow_2s_infinite] text-center">
              QUERO MEU KIT PREMIUM AGORA!
            </a>
          </div>
        </div>
      </section>

      {/* 7. APOSTILA PAGES CAROUSEL */}
      <section className="py-20 bg-[#0d0009] relative overflow-hidden">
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

        <div className="relative overflow-hidden mb-4">
          <div className="flex gap-4 animate-[marquee_35s_linear_infinite]" style={{ width: "max-content" }}>
            {[page01, page02, page03, page04, page05, page06, page07, page08, page09,
              page01, page02, page03, page04, page05, page06, page07, page08, page09].map((img, i) => (
              <div key={i} className="relative flex-none w-52 h-72 rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.5)] border border-white/10 hover:border-[#ff2e88]/50 transition-all duration-300 hover:scale-105 hover:shadow-[0_12px_40px_rgba(255,46,136,0.25)]">
                <img src={img} alt={`Página da apostila ${(i % 9) + 1}`} loading="lazy" decoding="async" className="w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div className="flex gap-4 animate-[marquee-reverse_40s_linear_infinite]" style={{ width: "max-content" }}>
            {[page05, page06, page07, page08, page09, page01, page02, page03, page04,
              page05, page06, page07, page08, page09, page01, page02, page03, page04].map((img, i) => (
              <div key={i} className="relative flex-none w-52 h-72 rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.5)] border border-white/10 hover:border-[#ff2e88]/50 transition-all duration-300 hover:scale-105 hover:shadow-[0_12px_40px_rgba(255,46,136,0.25)]">
                <img src={img} alt={`Página da apostila ${(i % 9) + 1}`} loading="lazy" decoding="async" className="w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            ))}
          </div>
        </div>

        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0d0009] to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0d0009] to-transparent pointer-events-none z-10" />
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
          

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Garantia de 30 dias",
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

      {/* PRICE HIGHLIGHT */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex flex-col items-center text-center"
          >
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#ff2e88]/70 mb-3">Kit Completo</span>
            <div className="text-gray-400 line-through text-lg mb-1">De R$ 297,00</div>
            <div className="text-7xl md:text-8xl font-black text-[#ff2e88] leading-none mb-2" style={{ fontFamily: "'Nunito', sans-serif" }}>
              R$ 47
              <span className="text-4xl md:text-5xl">,00</span>
            </div>
            <p className="text-gray-400 text-sm mb-8">Acesso imediato · Editável no Canva · Garantia de 30 dias</p>
            <a
              href="https://pay.cakto.com.br/nh6qf6n_894610"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-gradient-to-r from-[#ff6b9d] via-[#ff2e88] to-[#c1005b] text-white font-black text-lg px-12 py-5 rounded-full shadow-[0_0_24px_rgba(255,46,136,0.4)] hover:scale-105 transition-transform duration-300 animate-[pulse-glow_2s_infinite] text-center inline-block"
            >
              QUERO MEU KIT COMPLETO →
            </a>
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
            <a href="#precos" className="inline-block w-full sm:w-auto bg-gradient-to-r from-[#ff6b9d] via-[#ff2e88] to-[#c1005b] text-white font-black text-xl px-12 py-6 rounded-full shadow-[0_0_30px_rgba(255,46,136,0.5)] hover:scale-105 transition-transform duration-300 animate-[pulse-glow_2s_infinite] text-center">
              QUERO MEU KIT AGORA →
            </a>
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
      <div className="fixed bottom-6 left-4 z-50 pointer-events-none max-w-[280px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePopup}
            initial={{ opacity: 0, x: -60, scale: 0.85 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -40, scale: 0.9 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative overflow-hidden rounded-2xl shadow-[0_8px_32px_rgba(255,46,136,0.25)]"
          >
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#1a0011] to-[#2d0020] border border-[#ff2e88]/40 rounded-2xl" />
            {/* Pink shimmer line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#ff6b9d] via-[#ff2e88] to-[#c1005b]" />

            <div className="relative px-4 py-3 flex items-center gap-3">
              {/* Animated avatar dot */}
              <div className="relative flex-none">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#ff6b9d] to-[#ff2e88] flex items-center justify-center shadow-[0_0_12px_rgba(255,46,136,0.6)]">
                  <span className="text-base">💅</span>
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-[#1a0011]" />
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-[#ff9dc4] font-bold uppercase tracking-wider mb-0.5">Nova compra!</p>
                <p className="text-xs text-white font-semibold leading-snug">{popups[activePopup]}</p>
                <p className="text-[10px] text-white/40 mt-0.5">agora mesmo 🔥</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

    </div>
  );
}
