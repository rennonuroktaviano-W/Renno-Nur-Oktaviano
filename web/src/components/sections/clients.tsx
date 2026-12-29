import { Letters } from "@/components/motion/letters";
import { Reveal } from "@/components/motion/reveal";

const offers = [
  {
    name: "Web platforms",
    color: "bg-orchid",
    text: "Company websites, dashboards, and checkout systems, accessible from any browser.",
    proof: "View Toko Madura",
    href: "#toko-madura",
  },
  {
    name: "Mobile apps",
    color: "bg-pistachio",
    text: "Applications for customers, field teams, and employees, wherever they work.",
    proof: "View RecyTrack",
    href: "#recytrack",
  },
  {
    name: "Secure operations",
    color: "bg-periwinkle",
    text: "Everyone has the right level of access, and every department relies on the same figures.",
    proof: "View SILKA Finance",
    href: "#silka",
  },
];

export function Clients() {
  return (
    <section id="clients" className="gutter overflow-x-clip bg-teal py-[clamp(72px,10vw,130px)]">
      <h2 className="display max-w-[12em] text-[clamp(2.6rem,7.6vw,7.4rem)]">
        <Letters text="One system for your entire team." />
      </h2>
      <p className="mt-6 max-w-[46ch] text-[22px] leading-snug font-semibold">
        Customers, front-line staff, and management each have a workspace of their own, and every
        workspace stays up to date. Your team spends less time on manual records.
      </p>
      <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-5">
        {offers.map((offer, index) => (
          <Reveal key={offer.name} index={index}>
            <div className={`grid h-full content-start justify-items-start gap-3.5 rounded-[28px] p-7 ${offer.color}`}>
              <h3 className="display text-[clamp(1.9rem,2.7vw,2.4rem)]">{offer.name}</h3>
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
