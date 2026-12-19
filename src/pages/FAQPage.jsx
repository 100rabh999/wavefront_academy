import React from 'react';
import { PageSEO } from '../components/seo/PageSEO';
import { FAQ } from '../components/sections/FAQ';
import { CallToAction } from '../components/sections/CallToAction';

export function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "Which school classes do you support?", "acceptedAnswer": { "@type": "Answer", "text": "Wavefront Academy lists school academic support for Classes 8, 9 and 10. Contact the academy to confirm current board-wise batch availability." } },
      { "@type": "Question", "name": "Which entrance preparation programs are listed?", "acceptedAnswer": { "@type": "Answer", "text": "The program catalogue lists JEE Main and Advanced, NEET-UG, MHT-CET, NDA, IMU-CET and Nursing entrance preparation. Confirm current exam coverage and batch availability with the academy." } },
      { "@type": "Question", "name": "Where is Wavefront Academy located?", "acceptedAnswer": { "@type": "Answer", "text": "Shop No. 11, Maitry Pooja Apartment, Near Manvelpada Talav, Virar East, Maharashtra 401303." } },
      { "@type": "Question", "name": "How can I enquire?", "acceptedAnswer": { "@type": "Answer", "text": "Call or WhatsApp +91 70581 07207, submit the website enquiry form, or contact the academy to arrange a visit." } },
      { "@type": "Question", "name": "How much are course fees?", "acceptedAnswer": { "@type": "Answer", "text": "Fees depend on the program and duration. Contact Wavefront Academy for the current fee schedule and payment details." } }
    ]
  };

  return (
    <div className="pt-24 md:pt-28">
      <PageSEO 
        title="Frequently Asked Questions (FAQ) | Wavefront Academy"
        description="Find answers to common questions about Wavefront Academy's coaching programs, batch sizes, test schedules, and admission processes in Virar East."
        canonicalPath="/faq"
        schema={faqSchema}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'FAQ', path: '/faq' }
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4 text-center">
        <span className="inline-block py-1.5 px-4 rounded-full bg-accent-50 text-accent-700 font-bold text-xs md:text-sm mb-4 tracking-wide uppercase">
          Parent & Student Support
        </span>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-navy-950 mb-4">
          Frequently Asked Questions
        </h1>
        <p className="text-base md:text-lg text-charcoal max-w-2xl mx-auto leading-relaxed">
          Clear answers regarding admissions, batch structures, curriculum pathways, and our center location near Manvelpada Talav in Virar East.
        </p>
      </div>
      <FAQ />
      <CallToAction />
    </div>
  );
}
