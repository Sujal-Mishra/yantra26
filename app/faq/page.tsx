import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Star } from 'lucide-react';
import { faqs } from './data';

export default function FAQPage() {

  return (
    <main className="min-h-screen bg-slate-100 py-12 px-4 sm:px-6 lg:px-8 ">
      <div className="max-w-3xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12 font-stack-sans-text">
          {/* Badge */}
          <div className="inline-flex items-center gap-1 bg-orange-500 text-white px-4 py-2 rounded-full mb-8">
            <Star size={16} className="fill-white" />
            <Star size={16} className="fill-white" />
            <Star size={16} className="fill-white" />
            <span className="ml-2 font-semibold">FAQs</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-2">
            Got Questions?
          </h1>
          <p className="text-3xl sm:text-4xl font-bold text-slate-900">
            We've Got Answers
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="border border-slate-200 rounded-lg bg-white px-6 py-4"
            >
              <AccordionTrigger className="text-left text-sm font-ibm-plex-mono font-medium text-slate-700 hover:text-slate-900 no-underline">
                {faq.question}
              </AccordionTrigger>
              {faq.answer && (
                <AccordionContent className="text-sm text-slate-600 mt-4 pt-4 border-t border-slate-100 font-stack-sans-text">
                  {faq.answer}
                </AccordionContent>
              )}
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </main>
  );
}
