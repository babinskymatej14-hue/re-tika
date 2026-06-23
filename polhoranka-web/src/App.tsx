import { Phone, MapPin, Clock, Star, Quote, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const weeklyMenu = [
  {
    day: 'Pondelok',
    soup: 'Hrachová',
    options: [
      { name: 'Bravčové soté na šampiňónoch, dusená ryža, šalát', price: '6,50 €' },
      { name: 'Kurací plátok s volským okom, opekané zemiaky, šalát', price: '6,50 €' }
    ]
  },
  {
    day: 'Utorok',
    soup: 'Frankfurtská',
    options: [
      { name: 'Bratislavské plece na cibuľovo-paprikovej omáčke, tarhoňa', price: '6,50 €' },
      { name: 'Kung Pao, dusená ryža', price: '6,50 €' }
    ]
  },
  {
    day: 'Streda',
    soup: 'Hovädzí vývar s haluškami a rezancami',
    options: [
      { name: 'Bravčový rezeň, pečené zemiaky, kyslá uhorka', price: '6,50 €' },
      { name: 'Kuracie stehno pečené na cesnaku, ryža, kompót', price: '6,50 €' }
    ]
  },
  {
    day: 'Štvrtok',
    soup: 'Staročeská kulajda',
    options: [
      { name: 'Pomaly pečená krkovička, dusená kyslá kapusta, domáca parená knedľa', price: '6,50 €' },
      { name: 'Tortilla s trhaným kuracím mäsom, zeleninou a dresingom', price: '6,50 €' }
    ]
  },
  {
    day: 'Piatok',
    soup: 'Krémová brokolicová s krutónmi',
    options: [
      { name: 'Grilované kuracie prsia na bylinkách, ryža', price: '6,50 €' },
      { name: 'Bryndzové halušky s opraženou slaninou', price: '6,50 €' },
      { name: 'Tvarohovo-jablková žemľovka', price: '6,50 €' }
    ]
  }
];

const reviews = [
  {
    text: "Dal som si bryndzové halušky a normálne som sa na chvíľu preniesol do detstva. 11/10. Ak toto varí kuchárka Sonička každý deň, tak sa sem musím presťahovať.",
    author: "Ruso",
    rating: 5
  },
  {
    text: "Skvelá obsluha. Dostali sme plnú misu polievky, z ktorej by sa najedli štyria ľudia. Hlavné jedlo aj polievku nám priniesla milá čašníčka s úžasným úsmevom.",
    author: "Peter",
    rating: 5
  }
];

const App = () => {
  return (
    <div className="min-h-screen font-sans selection:bg-brand-honey selection:text-brand-charcoal">
      {/* Hero Section */}
      <header className="relative h-[90vh] flex items-center justify-center overflow-hidden border-b border-brand-honey/10">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_var(--color-brand-honey)_0%,_transparent_100%)] opacity-5" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
              Reštaurácia <span className="text-brand-honey">Polhoranka</span>
            </h1>
            <p className="text-xl md:text-2xl text-brand-offwhite/80 mb-12 max-w-2xl mx-auto font-light">
              Poctivá domáca kuchyňa a denné menu v Oravskej Polhore.
            </p>

            <div className="bg-brand-offwhite/5 backdrop-blur-sm border border-brand-honey/20 p-6 md:p-8 rounded-2xl max-w-3xl mx-auto mb-10">
              <p className="text-lg md:text-xl text-brand-offwhite leading-relaxed">
                Rozvoz do obcí <span className="font-semibold">Oravská Polhora, Rabča a Rabčice</span>.
                <br />
                <span className="text-brand-honey">Objednávky do 9:00 na 0918 099 810.</span>
              </p>
            </div>

            <a
              href="tel:0918099810"
              className="inline-flex items-center gap-3 bg-brand-honey hover:bg-brand-honey/90 text-brand-charcoal px-8 py-4 rounded-full text-xl font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-brand-honey/20"
            >
              <Phone size={24} />
              Zavolať & Objednať
            </a>
          </motion.div>
        </div>
      </header>

      {/* Weekly Menu Section */}
      <section className="py-24 bg-brand-charcoal">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Týždenné Menu</h2>
            <div className="h-1 w-20 bg-brand-honey mx-auto rounded-full" />
            <p className="mt-4 text-brand-offwhite/60">Cena: 6,50 € / Rozvoz 6,90 €</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {weeklyMenu.map((day, index) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white/5 border border-white/10 p-8 rounded-2xl hover:border-brand-honey/30 transition-colors"
              >
                <h3 className="text-2xl font-bold mb-6 text-brand-honey border-b border-brand-honey/10 pb-2 flex justify-between items-center">
                  {day.day}
                  <ChevronRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                
                <div className="mb-6">
                  <p className="text-xs uppercase tracking-widest text-brand-offwhite/40 mb-1">Polievka</p>
                  <p className="text-lg font-medium">{day.soup}</p>
                </div>

                <div className="space-y-4">
                  {day.options.map((option, idx) => (
                    <div key={idx}>
                      <p className="text-xs uppercase tracking-widest text-brand-offwhite/40 mb-1">Menu {idx + 1}</p>
                      <p className="text-brand-offwhite/90 leading-relaxed">{option.name}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-brand-offwhite/5 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Čo hovoria naši hostia</h2>
            <div className="h-1 w-20 bg-brand-honey mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative bg-brand-charcoal p-10 rounded-3xl border border-brand-honey/10 shadow-xl"
              >
                <Quote className="absolute top-6 left-6 text-brand-honey/10 w-16 h-16" />
                <div className="flex gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-brand-honey text-brand-honey" />
                  ))}
                </div>
                <p className="text-xl italic mb-8 leading-relaxed text-brand-offwhite/90">
                  "{review.text}"
                </p>
                <p className="font-bold text-brand-honey">— {review.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="py-20 border-t border-brand-honey/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div>
              <h4 className="text-xl font-bold mb-6 text-brand-honey">Kde nás nájdete</h4>
              <div className="flex items-start justify-center md:justify-start gap-4 text-brand-offwhite/80">
                <MapPin className="text-brand-honey shrink-0" />
                <p>
                  Hlavná 449/396<br />
                  029 56 Oravská Polhora<br />
                  <span className="text-sm opacity-60">(Budova COOP Jednota)</span>
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-6 text-brand-honey">Kontakt</h4>
              <div className="flex items-center justify-center md:justify-start gap-4 text-brand-offwhite/80">
                <Phone className="text-brand-honey shrink-0" />
                <p className="text-lg">0918 099 810</p>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-6 text-brand-honey">Otváracie hodiny</h4>
              <div className="flex items-start justify-center md:justify-start gap-4 text-brand-offwhite/80">
                <Clock className="text-brand-honey shrink-0" />
                <p>Každý pracovný deň<br />od 10:00</p>
              </div>
            </div>
          </div>
          
          <div className="mt-20 pt-8 border-t border-white/5 text-center text-brand-offwhite/40 text-sm">
            © {new Date().getFullYear()} Reštaurácia Polhoranka. Všetky práva vyhradené.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
