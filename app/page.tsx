import ScrollCanvas from "@/components/ScrollCanvas";

export default function Home() {
  return (
    <main className="bg-black text-white">
      {/* Hero — scroll animation */}
      <ScrollCanvas />

      {/* Info strip */}
      <section className="border-y border-white/10 py-5 px-10 overflow-x-auto">
        <div className="flex gap-10 text-xs text-white/40 tracking-[0.3em] uppercase whitespace-nowrap">
          <span>Marketing Digital</span>
          <span>·</span>
          <span>Produção Audiovisual</span>
          <span>·</span>
          <span>IA & Tecnologia</span>
          <span>·</span>
          <span>Design</span>
          <span>·</span>
          <span>Rio de Janeiro</span>
        </div>
      </section>

      {/* Nome + tagline */}
      <section className="min-h-screen flex items-center px-10 py-24">
        <div>
          <h1
            className="font-light leading-none tracking-tighter mb-8"
            style={{ fontSize: "clamp(3rem, 10vw, 9rem)" }}
          >
            Henrique
            <br />
            Rike
          </h1>
          <p className="text-lg text-white/50 max-w-lg leading-relaxed">
            Estratégia digital, criatividade e tecnologia — do conteúdo ao
            tráfego pago, do design à IA.
          </p>
        </div>
      </section>

      {/* Serviços */}
      <section className="px-10 py-24 border-t border-white/10">
        <p className="text-xs text-white/30 tracking-[0.3em] uppercase mb-12">
          Áreas de atuação
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/10">
          {[
            "Conteúdo",
            "Tráfego Pago",
            "Design",
            "Produção Audiovisual",
            "IA & Automação",
            "Estratégia Digital",
          ].map((s) => (
            <div key={s} className="bg-black p-8">
              <p className="text-base font-light">{s}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-10 py-32 border-t border-white/10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          <h2
            className="font-light leading-none"
            style={{ fontSize: "clamp(2rem, 6vw, 6rem)" }}
          >
            Vamos trabalhar
            <br />
            juntos?
          </h2>
          <a
            href="mailto:eu.henriquerike@gmail.com"
            className="border border-white/40 px-8 py-4 text-xs tracking-[0.25em] uppercase hover:bg-white hover:text-black transition-colors duration-300"
          >
            Entrar em contato
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-10 py-8 border-t border-white/10 flex justify-between items-center text-white/20 text-xs">
        <span>Henrique Rike © 2026</span>
        <span>Rio de Janeiro, Brasil</span>
      </footer>
    </main>
  );
}
