import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useContent } from "@/lib/content/store";
import { Editable } from "./Editable";
import { Reveal } from "./Reveal";

/** Expandable FAQ used on the About page. */
export function FaqList() {
  const { content } = useContent();
  const { faqTitle, faq } = content.site.about;

  if (faq.length === 0) return null;

  return (
    <section className="bg-band-warm py-20 md:py-28">
      <div className="container-x max-w-4xl">
        <Reveal className="text-center">
          <h2 className="display-lg">
            <Editable text={faqTitle} />
          </h2>
        </Reveal>

        <Reveal delay={80} className="mt-10">
          <Accordion
            type="single"
            collapsible
            className="rounded-[3px] border border-border bg-band-white px-5 md:px-8"
          >
            {faq.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="border-b border-border last:border-b-0"
              >
                <AccordionTrigger className="cursor-pointer py-5 text-left font-display text-base font-bold text-foreground hover:no-underline">
                  <Editable text={item.question} />
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  <Editable text={item.answer} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
