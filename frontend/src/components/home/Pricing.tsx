import Link from 'next/link';
import Button from '@/components/ui/Button';
import { display } from '@/lib/fonts';

const plans = [
  {
    name: 'Free',
    price: '₹0',
    period: 'forever',
    description: 'Everything you need to get online.',
    features: [
      'Your own link (landings.in/you)',
      'Services & pricing section',
      'Contact & location',
      'Up to 6 photos',
      'WhatsApp button',
    ],
    cta: 'Get started free',
    href: '/register',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '₹199',
    period: 'a month',
    description: 'For businesses that want to stand out.',
    features: [
      'Everything in Free',
      'Custom domain support',
      'Unlimited photos',
      'Analytics & visitor count',
      'Remove "Powered by Landings"',
      'Priority support',
    ],
    cta: 'Start free trial',
    href: '/register?plan=pro',
    highlight: true,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="border-t-2 border-[#1C1A17] px-4 py-20 sm:px-7 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E5432D]">Pricing · No funny business</p>
            <h2 className={`${display.className} mt-3 text-[clamp(2.5rem,5vw,5.5rem)] leading-[0.98] tracking-[-0.045em]`}>
              Simple, honest <span className="text-[#2A4BD7]">pricing.</span>
            </h2>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-[#49443C]">
            Start free. Upgrade only when you need more.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:mt-14 md:grid-cols-2">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col border-2 border-[#1C1A17] p-6 shadow-[6px_6px_0_#1C1A17] transition-all duration-200 hover:-rotate-1 hover:shadow-[10px_10px_0_#1C1A17] sm:p-8 ${
                plan.highlight ? 'bg-[#E5432D] text-[#FAF5E9]' : 'bg-[#FAF5E9] text-[#1C1A17]'
              }`}
            >
              {plan.highlight && (
                <span className="absolute -right-2 -top-3 rotate-3 border-2 border-[#1C1A17] bg-[#F2B632] px-3 py-1 font-mono text-[0.62rem] font-medium uppercase tracking-wider text-[#1C1A17] shadow-[3px_3px_0_#1C1A17]">
                  Most popular
                </span>
              )}

              <div className="flex items-center justify-between">
                <p className="font-mono text-xs uppercase tracking-[0.18em]">{plan.name}</p>
                <span className="font-mono text-xs">{plan.highlight ? '02 / 02' : '01 / 02'}</span>
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-mono text-4xl leading-none tracking-[-0.06em] sm:text-5xl">{plan.price}</span>
                <span className="font-mono text-xs uppercase">/{plan.period}</span>
              </div>
              <p className="mt-3 text-base">{plan.description}</p>

              <ul className={`mt-7 flex-1 space-y-3 border-t-2 pt-6 ${plan.highlight ? 'border-[#FAF5E9]/50' : 'border-[#1C1A17]/20'}`}>
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-base">
                    <svg className="mt-0.5 h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link href={plan.href}>
                  <Button
                    variant={plan.highlight ? 'secondary' : 'primary'}
                    fullWidth
                    size="lg"
                    className={`!rounded-none !border-2 !border-[#1C1A17] !shadow-[4px_4px_0_#1C1A17] hover:!translate-x-1 hover:!translate-y-1 hover:!shadow-[2px_2px_0_#1C1A17] ${
                      plan.highlight
                        ? '!bg-[#F2B632] !text-[#1C1A17] hover:!bg-[#E5A921]'
                        : '!bg-[#1C1A17] !text-[#FAF5E9] hover:!bg-[#2A4BD7]'
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
