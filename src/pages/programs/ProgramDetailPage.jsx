import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, ChevronRight, BookOpen, ClipboardCheck, Users } from 'lucide-react';
import { PageSEO } from '../../components/seo/PageSEO';
import { CallToAction } from '../../components/sections/CallToAction';
import { Button } from '../../components/ui/Button';

const programDetails = {
  nda: {
    title: 'NDA Preparation',
    short: 'NDA',
    description: 'Academic preparation support for students planning to appear for the National Defence Academy entrance examination.',
    focus: ['Mathematics and foundational problem solving', 'English and general-ability preparation', 'Practice, revision and exam familiarisation'],
    seo: 'NDA entrance preparation enquiry in Virar East'
  },
  'imu-cet': {
    title: 'IMU-CET Preparation',
    short: 'IMU-CET',
    description: 'Academic preparation support for students exploring the Indian Maritime University Common Entrance Test and maritime education pathways.',
    focus: ['Subject-wise academic preparation', 'Quantitative and reasoning practice', 'Revision and exam familiarisation'],
    seo: 'IMU-CET entrance preparation enquiry in Virar East'
  },
  nursing: {
    title: 'Nursing Entrance Preparation',
    short: 'Nursing Entrance',
    description: 'Academic preparation support for students exploring nursing entrance examinations. Contact the academy to confirm the specific examination and current batch coverage.',
    focus: ['Science subject revision', 'Practice questions and concept reinforcement', 'Exam-specific preparation plan after counselling'],
    seo: 'Nursing entrance coaching enquiry in Virar East'
  }
};

export function ProgramDetailPage() {
  const { programSlug } = useParams();
  const program = programDetails[programSlug];

  if (!program) {
    return (
      <div className="min-h-[55vh] flex flex-col items-center justify-center px-5 text-center">
        <h1 className="text-3xl font-display font-bold text-navy-950 mb-3">Program not found</h1>
        <p className="text-charcoal mb-6">Please view the current program list or contact the academy for guidance.</p>
        <Link to="/programs"><Button variant="primary">View All Programs</Button></Link>
      </div>
    );
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": program.title,
    "description": program.description,
    "provider": {
      "@type": "EducationalOrganization",
      "@id": "https://wavefrontacademy.web.app/#organization",
      "name": "Wavefront Academy",
      "url": "https://wavefrontacademy.web.app"
    }
  };

  return (
    <div className="pt-24 md:pt-28 bg-warmwhite">
      <PageSEO
        title={`${program.title} in Virar East | Wavefront Academy`}
        description={`${program.seo}. Contact Wavefront Academy near Manvelpada Talav for current course coverage, batch details and counselling.`}
        canonicalPath={`/programs/${programSlug}`}
        schema={schema}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Programs', path: '/programs' },
          { name: program.short, path: `/programs/${programSlug}` }
        ]}
      />

      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center text-sm text-navy-400 mb-8">
            <Link to="/" className="hover:text-accent-600">Home</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <Link to="/programs" className="hover:text-accent-600">Programs</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-navy-900">{program.short}</span>
          </nav>
          <div className="max-w-3xl">
            <span className="inline-flex px-4 py-1.5 rounded-full bg-accent-50 text-accent-700 text-xs font-bold uppercase tracking-wider mb-5">Competitive Preparation</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-navy-950 leading-tight mb-6">{program.title} <span className="text-accent-600">in Virar East</span></h1>
            <p className="text-lg md:text-xl text-charcoal leading-relaxed mb-8">{program.description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#contact"><Button variant="primary" className="w-full sm:w-auto px-7 py-3.5">Enquire About {program.short}</Button></a>
              <Link to="/programs"><Button variant="outline" className="w-full sm:w-auto px-7 py-3.5 bg-white">Explore All Programs</Button></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-accent-600 font-bold text-xs uppercase tracking-widest mb-3">Course guidance</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-950 mb-4">A preparation plan shaped around the examination</h2>
            <p className="text-charcoal leading-relaxed">The exact syllabus, eligibility, examination pattern and batch availability can vary by admission cycle and exam authority. Speak with the academy to confirm the current course plan before enrolling.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {program.focus.map((item, index) => {
              const Icon = [BookOpen, ClipboardCheck, Users][index];
              return (
                <div key={item} className="bg-white rounded-2xl p-7 border border-navy-50 shadow-sm">
                  <Icon className="w-8 h-8 text-accent-500 mb-5" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-navy-950 mb-3">{['Build the fundamentals', 'Practise with purpose', 'Plan with mentors'][index]}</h3>
                  <p className="text-charcoal text-sm leading-relaxed">{item}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-8 bg-navy-950 text-white rounded-2xl p-6 md:p-8">
            <h3 className="text-xl font-display font-bold mb-3">Before you enrol</h3>
            <ul className="grid sm:grid-cols-2 gap-3 text-sm text-navy-100">
              {['Confirm the exact examination and syllabus', 'Ask about current batch timings and duration', 'Discuss the student’s current academic level', 'Request the latest fee and admission details'].map(item => (
                <li key={item} className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-accent-400 shrink-0" />{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <CallToAction defaultProgram={program.short} />
    </div>
  );
}
