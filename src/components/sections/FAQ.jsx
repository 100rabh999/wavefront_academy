import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { question: 'Which school classes and boards do you support?', answer: 'Wavefront Academy offers school academic support for Classes 8, 9 and 10. Please contact us to confirm the current board-wise batch availability.' },
  { question: 'Which competitive programs are listed?', answer: 'The academy lists preparation pathways for JEE Main & Advanced, NEET-UG, MHT-CET, NDA, IMU-CET and Nursing entrance examinations. Ask the team to confirm the current syllabus, exam coverage and batch availability for your target examination.' },
  { question: 'Do you offer 11th and 12th Science coaching?', answer: 'Yes. The program catalogue includes 11th and 12th Science. Contact the academy to discuss the subjects, stream combination, board coverage and current timetable.' },
  { question: 'Where is Wavefront Academy located?', answer: 'Shop No. 11, Maitry Pooja Apartment, Near Manvelpada Talav, Virar East, Maharashtra 401303.' },
  { question: 'How can I enquire about a batch?', answer: 'You can call or WhatsApp +91 70581 07207, submit the enquiry form on this website, or visit the academy. Please confirm current operating hours before visiting.' },
  { question: 'How much are the course fees?', answer: 'Fees depend on the program and course duration. Please contact the academy for the current fee, inclusions, payment schedule and any applicable offers.' },
  { question: 'Can I book a demo class or visit?', answer: 'Contact the academy by phone or WhatsApp to ask about a demo session or arrange a visit. Availability is subject to the current timetable.' }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section className="py-20 md:py-24 bg-white" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Frequently Asked Questions" subtitle="Common Queries" />
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={faq.question} className={`border rounded-xl overflow-hidden transition-colors duration-300 ${openIndex === index ? 'border-accent-200 bg-accent-50/30' : 'border-gray-200 bg-white'}`}>
              <button type="button" className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-accent-500 focus:ring-inset" onClick={() => setOpenIndex(openIndex === index ? -1 : index)} aria-expanded={openIndex === index}>
                <span className="font-semibold text-navy-950 pr-8">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {openIndex === index && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }}><div className="px-6 pb-5 text-charcoal text-sm leading-relaxed">{faq.answer}</div></motion.div>}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
