import { Check, ClipboardList, PackageCheck, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { inquirySteps } from "@/lib/content";
import { whatsappHref } from "@/lib/site";
import { Arrow, ButtonLink, Container, buttonClass } from "@/components/ui/primitives";
import { PlyEdge } from "@/components/ui/grain";

const stepIcons = [ClipboardList, ShieldCheck, PackageCheck];

function StepIcon({ step }: { step: number }) {
  const Icon = stepIcons[step] ?? Check;
  return <Icon aria-hidden="true" strokeWidth={1.5} className="h-6 w-6" />;
}

/** Closing conversion band: how an inquiry works, then the two ways to start one. */
export function CtaBand({ showSteps = true }: { showSteps?: boolean }) {
  const wa = whatsappHref("Hello, I found you on your website. I would like a quotation.");
  return (
    <section aria-labelledby="cta-title" className="relative bg-walnut-800 text-cream-100">
      <Reveal>
        <PlyEdge plies={7} tone="oak" className="ply-reveal block h-2.5 w-full" />
      </Reveal>
      <Container
        className={
          showSteps ? "grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-20" : "py-14 sm:py-16"
        }
      >
        <div className={showSteps ? undefined : "lg:flex lg:items-end lg:justify-between lg:gap-12"}>
          <div>
            <p className="eyebrow eyebrow-light">Quotations &amp; specifications</p>
            <h2 id="cta-title" className="mt-4 text-[2rem] font-medium text-cream-50 sm:text-[2.6rem]">
              Tell us what you&apos;re building.
            </h2>
            <p className="mt-4 max-w-md text-lg text-cream-200/80">
              Send your requirement and we&apos;ll come back with suitable boards and a quotation.
            </p>
          </div>
          <div className={showSteps ? "mt-8 flex flex-wrap gap-3" : "mt-8 flex shrink-0 flex-wrap gap-3 lg:mt-0"}>
            <ButtonLink href="/contact#inquiry" variant="onDark" size="lg">
              Get a quotation <Arrow />
            </ButtonLink>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass("outlineLight", "lg")}>
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
            )}
          </div>
        </div>
        {showSteps && (
          <ol className="grid gap-px bg-cream-50/10 sm:grid-cols-3">
            {inquirySteps.map((s, i) => (
              <li key={s.title} className="bg-walnut-800 p-5 sm:p-6">
                <span className="flex items-center justify-between text-honey-400">
                  <span className="font-serif text-3xl">{i + 1}</span>
                  <StepIcon step={i} />
                </span>
                <h3 className="mt-3 font-sans text-base font-semibold text-cream-50">{s.title}</h3>
                <p className="mt-2 text-sm text-cream-200/70">{s.body}</p>
              </li>
            ))}
          </ol>
        )}
      </Container>
    </section>
  );
}
