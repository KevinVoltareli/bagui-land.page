import { ServiceCard } from "../ui/ServiceCard";

export function Services() {
  return (
    <section
      id="servicos"
      className="py-20 mt-8 border-b border-(--border) bg-(--bg)"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold">
          <span className="text-zinc-400">O que a Bagui faz?</span>
          <br />
          <span className="text-(--glitch-3)">Processo de ponta a ponta.</span>
        </h2>

        <p className="mt-4 max-w-2xl text-zinc-400">
          Da pesquisa ao relatório: SEO, tráfego pago, automações e
          desenvolvimento web com foco em resultado, não em promessa vazia.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <ServiceCard
            label="SEO"
            title="SEO orientado a dados"
            description="Auditoria, conteúdo e arquitetura pensados para ranking e conversão."
          />
          <ServiceCard
            label="Tráfego Pago"
            title="Mídia que aprende"
            description="Campanhas em constante teste A/B, otimizadas por CPA e LTV."
          />
          <ServiceCard
            label="Automações"
            title="Fluxos que escalam"
            description="Integrações e automações para não depender de planilha e copiar/colar."
          />
          <ServiceCard
            label="Dev Web"
            title="Plataformas sob medida"
            description="Landing pages, hubs, sistemas e ferramentas pensadas para performance real."
          />
        </div>
      </div>
    </section>
  );
}
