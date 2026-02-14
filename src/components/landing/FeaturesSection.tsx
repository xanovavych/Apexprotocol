import { features } from "./data";

const colorClass = {
  cyan: "text-[#00f0ff]",
  lime: "text-[#ccff00]",
  violet: "text-[#bd00ff]",
  pink: "text-[#ff003c]",
};

export const FeaturesSection = () => {
  return (
    <section id="features" className="border-y border-[#1f1f2e] bg-[#0a0a0f]/40 py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div key={feature.title} className="flex flex-col gap-4">
              <Icon className={`h-8 w-8 ${colorClass[feature.color]}`} />
              <h4 className="font-display text-xl font-bold uppercase">{feature.title}</h4>
              <p className="text-sm text-[#888899]">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
