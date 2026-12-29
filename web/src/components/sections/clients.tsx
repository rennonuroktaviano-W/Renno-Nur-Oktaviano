import { Letters } from "@/components/motion/letters";
import { Reveal } from "@/components/motion/reveal";

const offers = [
  {
    name: "Web",
    color: "bg-orchid",
    text: "Websites, admin dashboards, and point of sale systems that run in the browser.",
    proof: "See Toko Madura",
    href: "#toko-madura",
  },
  {
    name: "Mobile",
    color: "bg-pistachio",
    text: "Apps for customers, field officers, and employees.",
    proof: "See RecyTrack",
    href: "#recytrack",
  },
  {
    name: "Backend",
    color: "bg-periwinkle",
    text: "APIs, access rights, and the database that keeps every screen in step.",
    proof: "See SILKA Finance",
    href: "#silka",
  },
];

export function Clients() {
  return (
    <section id="clients" className="gutter overflow-x-clip bg-teal py-[clamp(72px,10vw,130px)]">
      <h2 className="display max-w-[12em] text-[clamp(2.6rem,7.6vw,7.4rem)]">
        <Letters text="One system. Your whole crew on it." />
      </h2>
      <p className="mt-6 max-w-[48ch] text-[22px] leading-snug font-semibold">
        Customers, cashiers, field staff, and admins each get their own screen, all fed by the same
        data. Nobody copies numbers by hand.
      </p>
      <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-5">
        {offers.map((offer, index) => (
          <Reveal key={offer.name} index={index}>
            <div className={`grid h-full content-start justify-items-start gap-3.5 rounded-[28px] p-7 ${offer.color}`}>
              <h3 className="display text-[40px]">{offer.name}</h3>
              <p className="text-lg font-semibold">{offer.text}</p>
              <a href={offer.href} className="link">
                {offer.proof}
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
