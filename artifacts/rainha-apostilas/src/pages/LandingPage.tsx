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
} from "lucide-react";
import heroImg from "@assets/0e3ebcdd-87bf-4a0b-88c9-cccfdb37a419_1779399095018.jpg";
import img01 from "@assets/01_1779399095020.jpg";
import img02 from "@assets/02_1779399095021.jpg";
import img03 from "@assets/03_1779399095021.jpg";
import img04 from "@assets/04_1779399095022.jpg";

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
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div variants={fadeInUp} className="space-y-2">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-serif leading-tight">
                  <span className="block text-gray-300">Suas alunas enxergam</span>
                  <span className="block text-gray-300">valor no seu</span>
                  <span className="block bg-gradient-to-r from-[#ff6b9d] to-[#ff2e88] text-transparent bg-clip-text">
                    material?
                  </span>
                </h1>
              </motion.div>
              <motion.div variants={fadeInUp}>
                <p className="text-lg text-gray-300 max-w-lg leading-relaxed">
                  Transforme seus cursos com apostilas premium editáveis no Canva e
                  impressione suas clientes com um material profissional.
                </p>
              </motion.div>
              <motion.div variants={fadeInUp} className="pt-4">
                <button className="w-full sm:w-auto bg-gradient-to-r from-[#ff6b9d] via-[#ff2e88] to-[#c1005b] text-white font-bold text-lg px-8 py-4 rounded-full shadow-[0_0_20px_rgba(255,46,136,0.5)] hover:scale-105 transition-transform duration-300 animate-[pulse-glow_2s_infinite]">
                  QUERO MEU KIT
                </button>
              </motion.div>
              <motion.div
                variants={fadeInUp}
                className="flex flex-wrap gap-4 text-sm text-gray-400 pt-4"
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

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative lg:ml-auto animate-[float_6s_ease-in-out_infinite]"
            >
              <div className="absolute inset-0 bg-[#ff2e88] filter blur-[60px] opacity-30 rounded-full" />
              <img
                src={heroImg}
                alt="Kit de Apostilas"
                className="relative z-10 w-full max-w-lg mx-auto rounded-2xl shadow-2xl border border-white/10"
              />
            </motion.div>
          </div>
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
            <div className="mb-8">
              <img
                src={img01}
                alt="Horizontal Banner"
                className="w-full max-w-4xl mx-auto rounded-2xl shadow-xl"
              />
            </div>
            <div className="flex items-center justify-center gap-4 text-xl md:text-2xl font-bold mb-12">
              <span className="line-through text-gray-400">De R$ 197,00</span>
              <span className="text-[#ff2e88]">Por apenas R$ 27,90</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {[
              "Apostila Gel Moldado",
              "Apostila Fibra de Vidro",
              "Apostila Forms F1",
              "Apostila Gel na Tips",
              "Apostila Banho de Gel",
            ].map((title, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { delay: i * 0.1 },
                  },
                }}
                className="group relative bg-[#fff0f5] p-6 rounded-2xl border border-[#e8b4bc] hover:border-[#ff2e88] hover:shadow-[0_10px_30px_rgba(255,46,136,0.15)] transition-all duration-300 hover:-translate-y-2 flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm mb-4 group-hover:bg-[#ff2e88] transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-[#ff2e88] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-gray-900">{title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BENEFITS SECTION */}
      <section className="py-20 bg-[#0d0009] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#ff2e88] rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-[float_10s_ease-in-out_infinite]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#c1005b] rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-[float_8s_ease-in-out_infinite_reverse]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-bold font-serif text-center mb-16 text-white"
          >
            💎 Benefícios
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Editável no Canva",
                icon: <Star className="w-8 h-8" />,
              },
              {
                title: "Design premium",
                icon: <Diamond className="w-8 h-8" />,
              },
              {
                title: "Entrega imediata",
                icon: <Zap className="w-8 h-8" />,
              },
              {
                title: "Ideal para instrutoras",
                icon: <Crown className="w-8 h-8" />,
              },
            ].map((benefit, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: { opacity: 1, scale: 1, transition: { delay: i * 0.1 } },
                }}
                className="bg-white/5 backdrop-blur-lg border border-white/10 hover:border-[#ff2e88]/50 p-8 rounded-2xl text-center group transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#ff6b9d] to-[#ff2e88] flex items-center justify-center text-white shadow-[0_0_20px_rgba(255,46,136,0.3)] group-hover:scale-110 transition-transform">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {benefit.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="py-20 bg-[#fff5f8]">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold font-serif mb-8 bg-gradient-to-r from-[#ff2e88] to-[#c1005b] text-transparent bg-clip-text">
              Como funciona?
            </h2>
            <img
              src={img02}
              alt="Como funciona"
              className="w-full max-w-2xl mx-auto rounded-2xl shadow-xl mb-16"
            />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-[#e8b4bc] to-[#ff2e88] opacity-30" />
            
            {[
              {
                step: "1",
                title: "Receba no e-mail",
                desc: "Acesso imediato após a compra",
              },
              {
                step: "2",
                title: "Edite no Canva",
                desc: "Personalize com sua marca de forma simples e rápida",
              },
              {
                step: "3",
                title: "Use nas suas aulas",
                desc: "Material premium que encanta e valoriza seu curso",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="relative z-10 text-center"
              >
                <div className="w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center border-4 border-[#fff5f8] shadow-xl mb-6 text-3xl font-bold font-serif text-[#ff2e88]">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-4 text-sm font-semibold text-[#ff2e88]">
            <span className="bg-[#ff2e88]/10 px-4 py-2 rounded-full">
              100% Editável
            </span>
            <span className="bg-[#ff2e88]/10 px-4 py-2 rounded-full">
              Canva Grátis
            </span>
            <span className="bg-[#ff2e88]/10 px-4 py-2 rounded-full">
              Personalização Fácil
            </span>
            <span className="bg-[#ff2e88]/10 px-4 py-2 rounded-full">
              Visual Premium
            </span>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION 1 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-6 text-gray-900">
              Veja como essas instrutoras transformaram seus cursos!
            </h2>
            <div className="flex justify-center gap-1 text-[#ff2e88] mb-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-current" />
              ))}
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                name: "Juliana Martins",
                comment:
                  "Gente… minhas alunas ficaram APAIXONADAS! 😭💅 As apostilas deixaram meu curso com cara de PREMIUM! Super completas, lindas e muito fáceis de editar. Vale cada centavo! 💖",
                likes: 124,
                comments: 18,
                initial: "J",
              },
              {
                name: "Camila Souza",
                comment:
                  "Eu economizei HORAS criando material! 🕐 É só editar no Canva e fica tudo pronto, com a minha cara e super profissional! Minhas alunas amam e eu também! 🥰✨",
                likes: 89,
                comments: 12,
                initial: "C",
              },
              {
                name: "Fernanda Almeida",
                comment:
                  "Melhor investimento que fiz pro meu curso! As apostilas são lindas, completas e 100% editáveis. Minhas alunas valorizam muito mais o material e meu curso ficou OUTRO NÍVEL! 🎉💖",
                likes: 256,
                comments: 42,
                initial: "F",
              },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ff6b9d] to-[#ff2e88] flex items-center justify-center text-white font-bold">
                    {testimonial.initial}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      recomenda Nail Prime Studio
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 text-sm mb-4 flex-grow">
                  {testimonial.comment}
                </p>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-gray-500 text-sm">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <ThumbsUp className="w-4 h-4 text-[#ff2e88]" />{" "}
                      {testimonial.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" /> {testimonial.comments}
                    </span>
                  </div>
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
          {[heroImg, img01, img02, img03, img04, heroImg, img01, img02].map((src, i) => (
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
      <section className="py-20 bg-[#fff0f5]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Amanda Costa",
                comment: "Menina eu tô apaixonada nessas apostilas 😭 Parecem material de curso caro!",
                initial: "A"
              },
              {
                name: "Bianca Lima",
                comment: "Minhas clientes começaram me valorizar muito mais. 💕 Todo mundo elogiou!",
                initial: "B"
              },
              {
                name: "Larissa Santos",
                comment: "Tudo editável e muito fácil de mexer. Em 10 minutos já deixei com a minha cara! ⭐",
                initial: "L"
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="bg-white rounded-xl shadow-md p-6 border-l-4 border-[#ff2e88]"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-[#ffe0ec] flex items-center justify-center text-[#ff2e88] font-bold">
                    {testimonial.initial}
                  </div>
                  <div className="font-bold text-sm text-gray-900">{testimonial.name}</div>
                </div>
                <p className="text-gray-700 text-sm">"{testimonial.comment}"</p>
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
