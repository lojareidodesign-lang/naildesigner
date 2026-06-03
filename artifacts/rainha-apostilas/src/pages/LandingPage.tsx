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
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-serif leading-tight text-center">
                <span className="block bg-gradient-to-r from-[#ff6b9d] via-[#ff2e88] to-[#ff6b9d] text-transparent bg-clip-text">
                  KIT COMPLETO DE
                </span>
                <span className="block text-white">
                  APOSTILAS EDITÁVEIS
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

      {/* PRICING CTA BUTTONS */}
      <section className="py-16 bg-[#120009] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,46,136,0.12),transparent_70%)] pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10 max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            {/* Kit Básico */}
            <a
              href="https://pay.cakto.com.br/iu7f66t_894607"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-full sm:w-auto flex flex-col items-center justify-center px-8 py-5 rounded-2xl border-2 border-[#ff2e88]/60 bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all duration-300 hover:border-[#ff2e88] hover:shadow-[0_0_24px_rgba(255,46,136,0.3)]"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-[#ff9dc4] mb-1">Kit Básico</span>
              <span className="text-gray-400 line-through text-sm">De R$ 197</span>
              <span className="text-3xl font-black text-white leading-tight">R$ 27<span className="text-lg">,00</span></span>
              <span className="mt-3 text-sm font-bold text-[#ff2e88] group-hover:text-white transition-colors">QUERO ESSE KIT →</span>
            </a>

            <div className="hidden sm:flex flex-col items-center gap-1 text-gray-600">
              <div className="w-px h-10 bg-[#ff2e88]/20" />
              <span className="text-xs text-gray-500">ou</span>
              <div className="w-px h-10 bg-[#ff2e88]/20" />
            </div>
            <span className="sm:hidden text-xs text-gray-500">ou</span>

            {/* Kit Completo */}
            <a
              href="https://pay.cakto.com.br/nh6qf6n_894610"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-full sm:w-auto flex flex-col items-center justify-center px-8 py-5 rounded-2xl bg-gradient-to-b from-[#2d0020] to-[#1a0011] border-2 border-[#ff2e88] shadow-[0_0_32px_rgba(255,46,136,0.35)] hover:shadow-[0_0_48px_rgba(255,46,136,0.55)] hover:scale-105 transition-all duration-300 animate-[pulse-glow_3s_infinite]"
            >
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#ff6b9d] to-[#ff2e88] text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full whitespace-nowrap shadow-lg">
                🔥 MAIS VENDIDO
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-[#ff9dc4] mb-1 mt-1">Kit Completo</span>
              <span className="text-gray-400 line-through text-sm">De R$ 297</span>
              <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b9d] to-[#ff2e88] leading-tight">R$ 47<span className="text-lg">,00</span></span>
              <span className="mt-3 text-sm font-black text-white">QUERO O KIT COMPLETO →</span>
            </a>
          </motion.div>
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
                postImg: page01,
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
                postImg: page02,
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
                postImg: page03,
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
                        <img src={p.avatar} alt={p.name} loading="lazy" className="w-8 h-8 rounded-full object-cover" />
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
                  <img src={p.postImg} alt="post" loading="lazy" className="w-full h-full object-cover" />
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

      {/* PRICING SECTION — moved here */}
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
                postImg: page04,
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
                postImg: page05,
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
                postImg: page06,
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
                        <img src={p.avatar} alt={p.name} loading="lazy" className="w-8 h-8 rounded-full object-cover" />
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
                  <img src={p.postImg} alt="post" loading="lazy" className="w-full h-full object-cover" />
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
