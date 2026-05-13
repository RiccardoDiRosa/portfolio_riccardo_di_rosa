import { motion } from 'motion/react';

export default function Testimonials() {
  const testimonials = [
    {
      text: "Non mi aspettavo un risultato così professionale. Il sito rispecchia perfettamente la nostra pizzeria e i clienti ci dicono sempre che sembra il sito di un grande ristorante. [NOME] è stato disponibile, puntuale e preciso. Consigliatissimo.",
      author: "[Nome Cliente]",
      role: "Titolare Pizzeria [Nome]",
      location: "[Città, Regione]"
    },
    {
      text: "Avevo paura che creare un sito fosse complicato e costoso. Con [NOME] è stato tutto semplice e chiaro fin dall'inizio. Il mio sito adesso mi porta nuovi clienti ogni settimana e trasmette esattamente la professionalità che volevo mostrare.",
      author: "[Nome Cliente]",
      role: "Massaggiatrice & Estetista",
      location: "[Città, Regione]"
    }
  ];

  return (
    <section className="bg-bg-primary py-24 sm:py-32 border-y border-border-gold/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        <div className="mx-auto max-w-2xl text-center mb-20">
          <span className="font-mono text-sm tracking-widest text-accent-gold uppercase">
            Cosa Dicono
          </span>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl leading-tight italic">
            "Le parole dei miei clienti."
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 pl-4 lg:pl-0">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8 }}
              className="relative p-8 sm:p-10 border border-border-gold bg-bg-secondary rounded-xl overflow-hidden"
            >
              <div className="absolute -top-10 -left-6 font-display text-[150px] leading-none text-accent-gold opacity-10 select-none">
                "
              </div>
              
              <div className="relative z-10">
                <div className="text-accent-gold tracking-widest mb-6 text-sm">
                  ★★★★★
                </div>
                <p className="text-lg sm:text-xl text-text-primary leading-relaxed italic mb-8">
                  {t.text}
                </p>
                
                <div>
                  <div className="font-medium text-text-primary uppercase tracking-wider text-sm mb-1">— {t.author}</div>
                  <div className="text-text-secondary text-sm">{t.role}</div>
                  <div className="text-text-muted text-xs font-mono mt-1">{t.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
