export default function SocialProof() {
  return (
    <section className="bg-bg-secondary py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-center gap-6 text-center sm:flex-row sm:gap-0 sm:divide-x sm:divide-border-gold/30">
          
          <div className="flex items-center justify-center gap-3 px-6 sm:px-10">
            <span className="text-accent-gold text-lg">⬦</span>
            <span className="font-mono text-xs uppercase tracking-wider text-text-secondary">
              <span className="text-accent-gold font-medium">50+</span> Clienti Soddisfatti
            </span>
          </div>

          <div className="flex items-center justify-center gap-3 px-6 sm:px-10">
            <span className="text-accent-gold text-lg">⬦</span>
            <span className="font-mono text-xs uppercase tracking-wider text-text-secondary">
              Consegna Puntuale Garantita
            </span>
          </div>

          <div className="flex items-center justify-center gap-3 px-6 sm:px-10">
            <span className="text-accent-gold text-lg">⬦</span>
            <span className="font-mono text-xs uppercase tracking-wider text-text-secondary">
              Supporto Post-lancio Incluso
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
