import React from 'react';

export const CallToAction: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-gray-100 dark:bg-zinc-800 transition-colors duration-300">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm uppercase tracking-widest text-muted-light dark:text-muted-dark mb-2">
          Opinie o nas
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-text-light dark:text-text-dark">
          Zadzwoń teraz!
        </h2>
        <p className="text-4xl md:text-5xl font-bold text-primary-green my-4">
          +48 731 395 295
        </p>
        <p className="max-w-2xl mx-auto text-muted-light dark:text-muted-dark mb-4">
          Od pierwszego dnia pobytu do miesięcy po jego zakończeniu, pozostajemy
          z Tobą w kontakcie. Oferujemy spotkania online, cotygodniowe zjazdy
          uczestników i stały kontakt z naszym zespołem.
        </p>
        <p className="text-xl font-semibold mb-8 text-text-light dark:text-text-dark">
          Nie jesteś sam!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            className="bg-primary-green text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-green-600 transition duration-300"
            href="#"
          >
            SKONTAKTUJ SIĘ Z NAMI
          </a>
          <a
            className="bg-primary-orange text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-amber-600 transition duration-300"
            href="#"
          >
            DOWIEDZ SIĘ WIĘCEJ
          </a>
        </div>
      </div>
    </section>
  );
};