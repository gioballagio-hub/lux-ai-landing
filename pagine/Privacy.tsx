import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { TestoPrivacy } from '../components/Legale';

// Privacy come pagina vera (aixum.it/privacy/): stesso testo di prima, invariato
const Privacy: React.FC = () => (
  <section className="pt-32 md:pt-36 pb-24 px-6">
    <div className="max-w-3xl mx-auto">
      <a href="/" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-[#D4AF37] mb-10"><ArrowLeft size={16} /> Torna alla pagina principale</a>
      <div className="[&_h1]:text-white">
        <TestoPrivacy />
      </div>
    </div>
  </section>
);

export default Privacy;
