import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from "../liquid-glass/glass-accordion";

export default function ExpandableText({ title, children }) {
      return (
            <GlassAccordion variant="tiles" tint={0.8} className="mt-4">
                  <GlassAccordionItem value="text" className="px-4!">
                        <GlassAccordionTrigger aria-label={title} className="group/copy hover:no-underline!">
                              <span className="min-w-0">
                                    {title}
                                    <span className="mt-1 line-clamp-3 text-sm leading-relaxed font-normal text-white/80 group-aria-expanded/copy:hidden">
                                          {children}
                                    </span>
                              </span>
                        </GlassAccordionTrigger>
                        <GlassAccordionContent className="whitespace-pre-line text-white/90!">{children}</GlassAccordionContent>
                  </GlassAccordionItem>
            </GlassAccordion>
      );
}
