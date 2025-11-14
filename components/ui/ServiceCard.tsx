type ServiceCardProps = {
  label: string;
  title: string;
  description: string;
};

export function ServiceCard({ label, title, description }: ServiceCardProps) {
  return (
    <div className="relative rounded-2xl border border-(--border) bg-(--card) p-6 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            background:
              "radial-gradient(circle at 0 0, #00E5FF 0, transparent 60%), radial-gradient(circle at 100% 100%, #FF00C8 0, transparent 60%)",
          }}
        />
      </div>

      <span className="relative inline-flex items-center rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-(--glitch)">
        {label}
      </span>

      <h3 className="relative mt-4 text-xl font-semibold text-zinc-50">
        {title}
      </h3>
      <p className="relative mt-2 text-sm text-zinc-400">{description}</p>
    </div>
  );
}
