import { CountUp } from "@/components/CountUp";
import { cn } from "@/lib/cn";
import { companyStats } from "@/lib/site";

/** The four company facts; experience is computed from the founding year. */
export function CompanyStats({ className }: { className?: string }) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4",
        className,
      )}
    >
      {companyStats().map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col-reverse justify-end bg-white/90 px-5 py-5 sm:px-6"
        >
          <dt className="mt-1 text-xs leading-snug text-muted sm:text-sm">
            {stat.label}
          </dt>
          <dd className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            {stat.count ? <CountUp value={stat.value} /> : stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
