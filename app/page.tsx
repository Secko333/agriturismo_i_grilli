"use client";

import { Playfair_Display, Inter } from "next/font/google";
import { motion, Variants } from "framer-motion";
import { Leaf, Wind, Volume2 } from "lucide-react";
import Image from "next/image";
import { apartments } from "@/data/apartments";
import { getGreeting } from "@/lib/greetings";

// Font config (ensure mapped in tailwind.config.ts)
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-serif",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fadeInProps = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] as const },
};

export default function Home() {
  return (
    <div
      className={`min-h-screen w-full bg-[#F5F2ED] font-sans text-[#1A1A1A] antialiased ${inter.variable} ${playfair.variable}`}
    >
      {/* NAVBAR */}
      <nav className="fixed z-20 top-0 left-0 w-full flex items-center justify-between px-10 py-7 bg-transparent backdrop-blur-sm">
        <span className="text-xl font-serif tracking-tight" style={{ color: "#2D3A27" }}>
          Agriturismo <span className="font-light">I Grilli</span>
        </span>
        <div className="flex gap-8 text-base">
          <a href="#story" className="hover:underline opacity-70">La storia</a>
          <a href="#apartments" className="hover:underline opacity-70">Appartamenti</a>
          <a href="#services" className="hover:underline opacity-70">Servizi</a>
          <a href="#contact" className="hover:underline opacity-70">Contatti</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative flex flex-col justify-center min-h-[100svh] px-6 sm:px-24 pt-36 pb-12 overflow-hidden">
        {/* Hero background image with gradient overlay (z positivi, sotto il contenuto) */}
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full aspect-video">
            <Image
              src="/images/foto_ecocountry/foto_ecomare/esterno/foto_casa_ecomare_esterno_26.JPEG"
              alt="Foto di casa agriturismo i Grilli"
              fill
              className="object-cover"
              priority
              quality={75}
              sizes="100vw"
            />
          </div>
          <div
            className="absolute inset-0 z-[1] bg-gradient-to-b from-black/60 via-black/40 to-transparent"
            aria-hidden
          />
        </div>
        <motion.div
          className="flex flex-col gap-y-4 max-w-4xl mx-auto text-left relative z-10"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1
            className="font-serif text-5xl sm:text-7xl font-bold tracking-tight leading-tight"
            style={{ color: "#F5F2ED", letterSpacing: "-0.03em" }}
          >
            {"L'essenza del tempo sospeso."}
          </h1>
          <div className="h-[2px] mt-8 w-24 bg-[#F5F2ED]/30" />
          <span className="font-sans text-lg sm:text-xl text-[#F5F2ED]/70">
          Dove la terra finisce e inizia il respiro del mare. Uno spazio sottratto al rumore, plasmato dal legno e dal silenzio.
          </span>
        </motion.div>
      </section>

      {/* STORY */}
      <motion.section
        id="stora dei grilli"
        className="relative py-28 md:py-32"
        style={{
          backgroundImage: "url('')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        {...fadeInProps}
      >
        {/* Riduci l'opacità dello sfondo chiaro per rendere più visibile la foto */}
        <div className="absolute inset-0 bg-[#F5F2ED]/50 z-0" aria-hidden />
        <div className="relative max-w-6xl mx-auto px-6 sm:px-12 grid grid-cols-1 md:grid-cols-5 gap-14 z-10">
          <div className="col-span-3 space-y-8">
            <h2 className="font-serif text-3xl sm:text-4.5xl font-bold mb-7" style={{ color: "#2D3A27" }}>
              La storia di famiglia
            </h2>
            <p className="font-sans text-xl text-justify leading-loose text-[#1A1A1A]">
              {`Dal 2022, coltiviamo la lentezza. La nostra azienda agricola non produce solo ospitalità, ma bava di lumaca per cosmetici organici. È un ciclo chiuso, dove la natura lavora secondo i suoi ritmi, senza fretta. Svegliarsi qui significa respirare il rosmarino e ascoltare il suono delle cicale, sospesi tra la campagna e il mare.`}
            </p>
            <p className="font-sans leading-relaxed text-[#2D3A27] text-lg">
              {`Accogliamo chi cerca quiete, luce, e il gusto genuino della campagna. Nelle sere d'estate, il frinire dei grilli accompagna i nostri ospiti tra filari e boschi.`}
            </p>
          </div>
          <div className="hidden md:flex flex-col gap-8 col-span-2 justify-end">
            <div className="relative w-full aspect-[4/3]">
              <Image
                src="/images/foto_ecocountry/foto_ecomare/interno/foto_insegna.JPG"
                alt="foto lumaca agriturismo Grilli"
                fill
                className="rounded-lg shadow-lg object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
              />
            </div>
            <cite className="font-sans text-sm italic text-[#2D3A27]/70 mt-4">Le nostre lumache</cite>
          </div>
        </div>
      </motion.section>

      {/* APARTMENTS (Full-Screen Immersive Gallery) */}
      <section
        id="apartments"
        className="relative bg-[#F5F2ED] flex flex-col"
      >
        <h2
          className="font-serif text-4xl sm:text-6xl font-bold text-center mb-10 pt-10"
          style={{ color: "#2D3A27", fontFamily: "'Playfair Display', serif" }}
        >
          Appartamenti
        </h2>
        <div className="flex flex-col gap-20">
          {apartments.map((apt: typeof apartments[number], i: number) => {
            const isEven = i % 2 === 0;

            // Motion variants for animations
            const imgVariants = {
              hidden: { scale: 1.05, opacity: 0 },
              show: {
                scale: 1,
                opacity: 1,
                transition: { duration: 1, ease: [0.33, 1, 0.68, 1] }
              }
            };
            const textVariants = {
              hidden: { y: 60, opacity: 0 },
              show: (idx: number) => ({
                y: 0,
                opacity: 1,
                transition: {
                  duration: 0.7,
                  delay: 0.25 + idx * 0.1,
                  ease: [0.33, 1, 0.68, 1]
                }
              })
            };

            // Alternating arrangement
            const flexDirection =
              "flex flex-col-reverse md:flex-row" +
              (isEven ? "" : " md:flex-row-reverse");

            // Personalizzazione richiesta: "Eco country" il nome sia più centrale
            const isEcoCountry =
              apt.title.trim().toLowerCase().includes("eco country");

            return (
              <div
                key={apt.id}
                className={`w-full min-h-[620px] h-[85vh] flex ${flexDirection} items-center justify-center gap-12 md:gap-16 relative`}
              >
                {/* IMAGE SECTION */}
                <motion.div
                  className="relative w-full md:w-[60%] h-[340px] md:h-[70vh] flex-shrink-0"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.5 }}
                  variants={imgVariants as unknown as Variants}
                >
                  <Image
                    src={apt.image}
                    alt={apt.title}
                    fill
                    className="object-cover rounded-xl"
                    style={{ background: "#F5F2ED" }}
                    sizes="(max-width: 768px) 100vw, 60vw"
                    priority={i === 0}
                  />
                </motion.div>
                {/* TEXT SECTION */}
                <motion.div
                  className={
                    [
                      "w-full md:w-[40%]",
                      "flex flex-col",
                      isEcoCountry ? "items-center" : "items-center md:items-start",
                      "justify-center",
                      "gap-5 md:gap-8",
                      "px-6 md:px-12 xl:px-20",
                      "h-full"
                    ].join(" ")
                  }
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.5 }}
                  custom={i}
                  variants={textVariants as unknown as Variants}
                  style={{ minHeight: 0 }}
                >
                  {/* Subtle Numbering */}
                  <span className={`text-zinc-300 font-bold text-lg mb-1 select-none tracking-widest ${isEcoCountry ? "text-center w-full" : ""}`} style={{ letterSpacing: '0.06em' }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className={`mb-2 font-serif text-4xl md:text-5xl font-bold text-[#2D3A27] leading-snug ${isEcoCountry ? "text-center w-full" : ""}`}
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {apt.title}
                  </h3>
                  <span
                    className={
                      [
                        "block font-sans text-[#1A1A1A] text-lg md:text-xl leading-relaxed",
                        "max-w-md",
                        isEcoCountry ? "text-center w-full" : ""
                      ].join(" ")
                    }
                    style={{ fontFamily: "'Inter',sans-serif" }}
                  >
                    {apt.description}
                  </span>
                  <span className={`text-zinc-500 text-base md:text-lg mt-3 font-light ${isEcoCountry ? "text-center w-full" : ""}`}>
                    {apt.price}
                  </span>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SERVICES */}
      <motion.section
        id="services"
        className="py-20 md:py-28 bg-[#F5F2ED] border-t border-[#2D3A27]/10"
        {...fadeInProps}
      >
        <div className="max-w-4xl mx-auto px-6 sm:px-12 flex flex-col gap-14">
          <h2 className="font-serif text-3xl font-bold mb-5" style={{ color: "#2D3A27" }}>
            I dettagli che ricorderai
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            <motion.div
              className="flex flex-col items-center gap-4"
              {...fadeInProps}
              transition={{ duration: 1.1, delay: 0.1 }}
            >
              <Leaf size={46} className="text-[#2D3A27] mb-2" strokeWidth={1.4} />
              <span className="font-serif text-lg text-[#2D3A27]">Rosmarino e Lavanda</span>
              <span className="font-sans text-base opacity-70 text-center">Profumi selvatici che accolgono al risveglio.</span>
            </motion.div>
            <motion.div
              className="flex flex-col items-center gap-4"
              {...fadeInProps}
              transition={{ duration: 1.2, delay: 0.2 }}
            >
              <Wind size={46} className="text-[#2D3A27] mb-2" strokeWidth={1.4} />
              <span className="font-serif text-lg text-[#2D3A27]">Vento e Luce</span>
              <span className="font-sans text-base opacity-70 text-center">Le colline, il sole caldo e una brezza costante.</span>
            </motion.div>
            <motion.div
              className="flex flex-col items-center gap-4"
              {...fadeInProps}
              transition={{ duration: 1.2, delay: 0.3 }}
            >
              <Volume2 size={46} className="text-[#2D3A27] mb-2" strokeWidth={1.4} />
              <span className="font-serif text-lg text-[#2D3A27]">Silenzio</span>
              <span className="font-sans text-base opacity-70 text-center">Notti senza rumore, solo il canto dei grilli.</span>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* CONTACT */}
      <motion.section
        id="contact"
        className="py-24 bg-[#F5F2ED] border-t border-[#2D3A27]/10"
        {...fadeInProps}
      >
        <div className="max-w-lg mx-auto px-6">
          <h2 className="font-serif text-3xl font-bold mb-12 text-[#2D3A27]">
            Contattaci
          </h2>
          <form
            className="space-y-10"
            aria-label="Modulo di contatto"
            autoComplete="off"
          >
            {/* Name */}
            <div className="relative">
              <input
                type="text"
                id="name"
                name="name"
                required
                className="peer block w-full border border-[#2D3A27]/20 bg-white rounded-md px-4 pt-7 pb-2 font-sans text-base text-[#1A1A1A] focus:outline-none focus:border-[#2D3A27] transition"
                placeholder=" "
              />
              <label
                htmlFor="name"
                className="absolute left-4 top-3 text-sm text-[#2D3A27]/60 duration-200 transform -translate-y-2 scale-90 origin-left pointer-events-none peer-placeholder-shown:translate-y-3.5 peer-placeholder-shown:scale-100 peer-placeholder-shown:text-[#2D3A27]/25 peer-focus:-translate-y-2 peer-focus:scale-90 peer-focus:text-[#2D3A27]"
              >
                Nome
              </label>
            </div>
            {/* Email */}
            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                required
                className="peer block w-full border border-[#2D3A27]/20 bg-white rounded-md px-4 pt-7 pb-2 font-sans text-base text-[#1A1A1A] focus:outline-none focus:border-[#2D3A27] transition"
                placeholder=" "
              />
              <label
                htmlFor="email"
                className="absolute left-4 top-3 text-sm text-[#2D3A27]/60 duration-200 transform -translate-y-2 scale-90 origin-left pointer-events-none peer-placeholder-shown:translate-y-3.5 peer-placeholder-shown:scale-100 peer-placeholder-shown:text-[#2D3A27]/25 peer-focus:-translate-y-2 peer-focus:scale-90 peer-focus:text-[#2D3A27]"
              >
                Email
              </label>
            </div>
            {/* Message */}
            <div className="relative">
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="peer block w-full border border-[#2D3A27]/20 bg-white rounded-md px-4 pt-7 pb-2 font-sans text-base text-[#1A1A1A] focus:outline-none focus:border-[#2D3A27] transition resize-none"
                placeholder=" "
              />
              <label
                htmlFor="message"
                className="absolute left-4 top-3 text-sm text-[#2D3A27]/60 duration-200 transform -translate-y-2 scale-90 origin-left pointer-events-none peer-placeholder-shown:translate-y-3.5 peer-placeholder-shown:scale-100 peer-placeholder-shown:text-[#2D3A27]/25 peer-focus:-translate-y-2 peer-focus:scale-90 peer-focus:text-[#2D3A27]"
              >
                Messaggio
              </label>
            </div>
            {/* Button (shadcn/ui style) */}
            <button
              type="submit"
              className="w-full mt-6 inline-flex items-center justify-center rounded-full bg-[#2D3A27] px-8 py-3 font-semibold font-sans text-white shadow hover:bg-[#1A1A1A] transition-colors"
            >
              Invia richiesta
            </button>
          </form>
        </div>
      </motion.section>

      {/* FOOTER */}
      <footer
        className="py-16 px-10 text-xs text-[#1A1A1A]/60 font-sans text-center bg-[#F5F2ED] border-t border-[#2D3A27]/10"
      >
        <span>
          &copy; {new Date().getFullYear()} Agriturismo I Grilli — Piombino (LV), Toscana &middot; Cod. CIR 005086-AGR-00009
        </span>
        {/* Minimalist closing note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          viewport={{ once: true, amount: 0.7 }}
          className="mt-8 font-serif italic text-zinc-400 text-sm text-center"
        >
          {getGreeting()}
        </motion.div>
      </footer>
    </div>
  );
}
