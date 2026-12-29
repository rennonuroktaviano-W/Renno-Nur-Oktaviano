import { Letters } from "@/components/motion/letters";
import { Reveal } from "@/components/motion/reveal";

const offers = [
  {
    name: "On the web",
    color: "bg-orchid",
    text: "Websites, dashboards, and checkouts your team can open in any browser.",
    proof: "See Toko Madura",
    href: "#toko-madura",
  },
  {
    name: "On your phone",
    color: "bg-pistachio",
    text: "Apps for customers at home, crews in the field, and employees on the go.",
    proof: "See RecyTrack",
    href: "#recytrack",
  },
  {
    name: "Behind the scenes",
    color: "bg-periwinkle",
    text: "The part nobody sees: everyone gets the right access and works from the same numbers.",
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
      <p className="mt-6 max-w-[46ch] text-[22px] leading-snug font-semibold">
        Customers, cashiers, field staff, and admins each get their own screen, and it
        all stays in sync. Nobody copies numbers by hand.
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
