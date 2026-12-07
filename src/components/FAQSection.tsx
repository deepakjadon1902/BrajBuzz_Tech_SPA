import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    id: "products",
    question: "What kinds of products does R-BrajBuzz Tech cover?",
    answer:
      "We cover consumer tech such as phones, laptops, headphones, and smartwatches through unboxings, hands-on reviews, and comparisons.",
  },
  {
    id: "testing",
    question: "How do you test the devices you review?",
    answer:
      "We use devices in everyday situations and look at practical details such as performance, durability, and value for the price. Our reviews highlight what worked well and which trade-offs could matter to you.",
  },
  {
    id: "unboxing",
    question: "What’s the difference between an unboxing and a full review?",
    answer:
      "An unboxing shows what comes in the box, what setup looks like, and how the product feels at first. A full review gives you a better sense of how it performs after hands-on use.",
  },
  {
    id: "budget",
    question: "Can your reviews help me choose a device on a budget?",
    answer:
      "Yes. Use our comparisons to see what you gain at different price points and which features you can skip. If you’re buying a laptop for college, for example, look for how the models handle the apps you use and how portable they are.",
  },
  {
    id: "watch",
    question: "Where can I watch your reviews and unboxings?",
    answer: (
      <>
        Browse the{" "}
        <a href="#youtube" className="text-foreground underline underline-offset-4">
          YouTube section
        </a>{" "}
        to find videos or open our channel to subscribe.
      </>
    ),
  },
  {
    id: "suggestion",
    question: "Can I suggest a product or comparison for a future video?",
    answer: (
      <>
        Send your idea through the{" "}
        <a href="#contact" className="text-foreground underline underline-offset-4">
          contact form
        </a>.
        {" "}Include the exact model names and the question you’d like the review to answer.
      </>
    ),
  },
  {
    id: "collaboration",
    question: "How can my brand pitch a collaboration?",
    answer: (
      <>
        Use the email address or form in the{" "}
        <a href="#contact" className="text-foreground underline underline-offset-4">
          contact section
        </a>.
        {" "}Include your brand name, a product link, what you have in mind, and any relevant dates.
      </>
    ),
  },
  {
    id: "whatsapp",
    question: "What happens when I submit the contact form?",
    answer:
      "The form opens WhatsApp with your message filled in. Review it there and press Send to deliver it. You can also reach us at the email address in the contact section.",
  },
];

export const FAQSection = () => {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-padding scroll-mt-16 md:scroll-mt-20"
    >
      <div className="container-custom">
        <div className="mx-auto max-w-3xl">
          <h2 id="faq-heading" className="text-headline mb-8 text-center md:mb-12">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible>
            {faqs.map(({ id, question, answer }) => (
              <AccordionItem key={id} value={id}>
                <AccordionTrigger className="gap-4 py-5 text-left text-base md:text-lg">
                  {question}
                </AccordionTrigger>
                <AccordionContent className="pr-8 text-base leading-relaxed text-muted-foreground">
                  {answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
