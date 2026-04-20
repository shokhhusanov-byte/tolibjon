/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Smartphone, 
  Battery, 
  Droplet, 
  Cpu, 
  Wrench, 
  ShieldCheck, 
  Zap, 
  Database, 
  Phone, 
  Clock, 
  MapPin,
  CheckCircle2,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

const services = [
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: "Ekran almashtirish",
    desc: "Sifatli va original displeylar. 1 soatda tayyor bo'ladi.",
    price: "150,000 so'mdan"
  },
  {
    icon: <Battery className="w-8 h-8" />,
    title: "Batareya almashtirish",
    desc: "iPhone va Android uchun uzoq muddatli akkumulyatorlar.",
    price: "80,000 so'mdan"
  },
  {
    icon: <Droplet className="w-8 h-8" />,
    title: "Suv tegishi",
    desc: "Namlikni tozalash va mikrosxemalarni tiklash.",
    price: "100,000 so'mdan"
  },
  {
    icon: <Cpu className="w-8 h-8" />,
    title: "Plata ta'mirlash",
    desc: "Murakkab mikrosxema va protsessor diagnostikasi.",
    price: "200,000 so'mdan"
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Dasturiy xizmatlar",
    desc: "Proshivka, blokdan chiqarish va Google Account tiklash.",
    price: "50,000 so'mdan"
  },
  {
    icon: <Database className="w-8 h-8" />,
    title: "Ma'lumotlarni tiklash",
    desc: "O'chib ketgan rasm va kontaktlarni qaytarib beramiz.",
    price: "120,000 so'mdan"
  },
  {
    icon: <Wrench className="w-8 h-8" />,
    title: "Korpus almashtirish",
    desc: "Telefoningizni yangidek ko'rinishga keltiramiz.",
    price: "90,000 so'mdan"
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: "Kamera ta'mirlash",
    desc: "Fokus va linzalarni almashtirish xizmati.",
    price: "110,000 so'mdan"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-accent selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Zap className="text-white fill-white" />
            </div>
            <span className="text-2xl font-bold font-display tracking-tight text-white">
              TELEFON<span className="text-primary italic">SERVIS</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-white/70">
            <a href="#services" className="hover:text-primary transition-colors">Xizmatlar</a>
            <a href="#about" className="hover:text-primary transition-colors">Biz haqimizda</a>
            <a href="#contact" className="hover:text-primary transition-colors">Kontakt</a>
            <button className="px-6 py-2 bg-primary rounded-full text-white hover:bg-primary/90 transition-all active:scale-95">
              Bog'lanish
            </button>
          </div>

          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-black border-b border-white/10 px-6 py-8 flex flex-col gap-6"
          >
            <a href="#services" className="text-lg font-medium">Xizmatlar</a>
            <a href="#about" className="text-lg font-medium">Biz haqimizda</a>
            <a href="#contact" className="text-lg font-medium">Kontakt</a>
            <button className="w-full py-4 bg-primary rounded-xl font-bold uppercase tracking-widest text-sm">
              Qo'ng'iroq qilish
            </button>
          </motion.div>
        )}
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
            <img 
              src="https://picsum.photos/seed/phone-repair/1920/1080" 
              alt="Phone Repair" 
              className="w-full h-full object-cover opacity-50 contrast-125"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-6 animate-pulse">
                <span className="w-2 h-2 bg-primary rounded-full" />
                Hozir ochiqmiz
              </div>
              <h1 className="text-6xl md:text-8xl font-bold font-display leading-[1.1] mb-8">
                Telefoningizga <br />
                <span className="text-primary italic">yangi hayot</span> <br />
                bag'ishlaymiz
              </h1>
              <p className="text-lg md:text-xl text-white/60 mb-10 leading-relaxed max-w-lg">
                Professional ustalar tomonidan istalgan turdagi telefonlarni 
                tezkor va kafolatli ta'mirlash markazi. Diagnostika bepul!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-5 bg-white text-black font-bold uppercase tracking-widest text-sm rounded-xl hover:bg-white/90 transition-all flex items-center justify-center gap-3 group">
                  Xizmatlarni ko'rish
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-5 border border-white/20 text-white font-bold uppercase tracking-widest text-sm rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                  <Phone className="w-4 h-4" />
                  +998 90 123 45 67
                </button>
              </div>
            </motion.div>
          </div>

          <div className="absolute bottom-10 right-10 hidden lg:block">
            <div className="flex flex-col gap-6">
              {[
                { label: "Ta'mirlash", value: "25k+" },
                { label: "Mijozlar", value: "10k+" },
                { label: "Kafolat", value: "1 yil" },
              ].map((stat, i) => (
                <div key={i} className="text-right border-r-2 border-primary pr-6">
                  <div className="text-2xl font-bold font-display">{stat.value}</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-32 bg-zinc-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
              <div className="max-w-xl">
                <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-4">Bizning xizmatlar</h2>
                <h3 className="text-4xl md:text-6xl font-bold font-display">Sizning muammoingizga <span className="text-primary/50">bizning yechim</span></h3>
              </div>
              <p className="text-white/40 max-w-sm text-sm leading-relaxed">
                Biz har qanday turdagi murakkablikdagi ishlarni o'z zimmamizga olamiz. 
                Faqat sifatli ehtiyot qismlardan foydalanamiz.
              </p>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {services.map((service, idx) => (
                <motion.div 
                  key={idx}
                  variants={itemVariants}
                  className="group bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-primary transition-all duration-500 cursor-default"
                >
                  <div className="mb-6 text-primary group-hover:text-white transition-colors">
                    {service.icon}
                  </div>
                  <h4 className="text-xl font-bold mb-3 group-hover:text-white">{service.title}</h4>
                  <p className="text-sm text-white/50 group-hover:text-white/80 mb-6 leading-relaxed">
                    {service.desc}
                  </p>
                  <div className="pt-6 border-t border-white/10 group-hover:border-white/20 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider group-hover:text-white/80">Narxi:</span>
                    <span className="text-sm font-bold text-white group-hover:text-white">{service.price}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Features / Why Us */}
        <section id="about" className="py-32 bg-black border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img src="https://picsum.photos/seed/tool1/600/800" className="rounded-3xl hover:scale-95 transition-transform" referrerPolicy="no-referrer" />
                  <div className="aspect-square bg-primary rounded-3xl p-8 flex flex-col justify-end">
                    <CheckCircle2 className="w-12 h-12 mb-4" />
                    <span className="text-xl font-bold leading-tight">100% Sifat nazorati</span>
                  </div>
                </div>
                <div className="space-y-4 pt-12">
                  <div className="aspect-square bg-zinc-900 rounded-3xl p-8 flex flex-col justify-end border border-white/5">
                    <Clock className="w-12 h-12 mb-4 text-primary" />
                    <span className="text-xl font-bold leading-tight">Tezkor xizmat ko'rsatish</span>
                  </div>
                  <img src="https://picsum.photos/seed/repair2/600/600" className="rounded-3xl hover:scale-95 transition-transform" referrerPolicy="no-referrer" />
                </div>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-6">Nega aynan biz?</h2>
                <h3 className="text-4xl md:text-5xl font-bold font-display mb-8 leading-tight">
                  Biz telefoningizni <br /> 
                  <span className="italic text-white/50 underline decoration-primary underline-offset-8">asl holiga</span> qaytaramiz
                </h3>
                
                <div className="space-y-8">
                  {[
                    "Original ehtiyot qismlar va aksessuarlar",
                    "Maxsus uskunalar yordamida diagnostika",
                    "Doimiy mijozlar uchun chegirmalar",
                    "Ta'mirlash jarayonini onlayn kuzatish imkoniyati"
                  ].map((text, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="mt-1 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <p className="text-lg text-white/70">{text}</p>
                    </div>
                  ))}
                </div>

                <button className="mt-12 w-full sm:w-auto px-10 py-5 bg-primary text-white font-bold uppercase tracking-widest text-sm rounded-xl hover:shadow-[0_0_30px_rgba(0,112,243,0.3)] transition-all">
                  Yana batafsil ma'lumot
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Action / Contact Section */}
        <section id="contact" className="py-32 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="w-[1000px] h-[1000px] bg-primary rounded-full blur-[200px] -translate-x-1/2 -translate-y-1/2 absolute top-0 left-0" />
            <div className="w-[800px] h-[800px] bg-accent rounded-full blur-[200px] translate-x-1/2 translate-y-1/2 absolute bottom-0 right-0" />
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="bg-white/5 border border-white/10 rounded-[3rem] p-8 md:p-20 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div>
                  <h2 className="text-4xl md:text-6xl font-bold font-display mb-10">
                    Savollaringiz bormi? <br />
                    <span className="text-white/30">Biz bilan bog'laning</span>
                  </h2>

                  <div className="space-y-8">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="text-xs uppercase tracking-widest text-white/40 mb-1">Qo'ng'iroq uchun</div>
                        <div className="text-2xl font-bold">+998 90 123 45 67</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="text-xs uppercase tracking-widest text-white/40 mb-1">Manzilimiz</div>
                        <div className="text-2xl font-bold">Toshkent sh., Navoiy ko'chasi, 24-uy</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12">
                  <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 ml-2">Ismingiz</label>
                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:border-primary transition-colors outline-none" placeholder="Ali Valiyev" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 ml-2">Telefon raqam</label>
                        <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:border-primary transition-colors outline-none" placeholder="+998" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 ml-2">Muammo tavsifi</label>
                      <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:border-primary transition-colors outline-none resize-none" placeholder="Telefonim yoqilmayapti..."></textarea>
                    </div>
                    <button className="w-full py-5 bg-white text-black font-bold uppercase tracking-widest text-sm rounded-xl hover:bg-primary hover:text-white transition-all">
                      Xabar yuborish
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 border-b border-white/5 pb-20 mb-10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <Zap className="w-4 h-4 text-white fill-white" />
              </div>
              <span className="text-xl font-bold font-display tracking-tight uppercase">
                Telefon<span className="text-primary italic">Servis</span>
              </span>
            </div>
            
            <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-white/30">
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">Telegram</a>
              <a href="#" className="hover:text-white transition-colors">Facebook</a>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] text-white/20">
            <p>© 2026 Telefon Servis. Barcha huquqlar himoyalangan.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Maxfiylik siyosati</a>
              <a href="#" className="hover:text-white transition-colors">Shartlar</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
