import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="bg-gray-600 dark:bg-gray-800 text-white transition-colors duration-300">
      <div className="container mx-auto px-4 py-20 lg:py-32 text-center">
        <p className="text-sm uppercase tracking-widest text-gray-300 dark:text-gray-400 mb-2">
          OŚRODEK MY WAY
        </p>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
          Zacznij Nowe Życie
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-200 dark:text-gray-300 mb-8">
          Kameralny ośrodek w otoczeniu lasów. Pobyt regeneracyjny dla osób
          szukających zmiany.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            className="bg-primary-green text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-green-600 transition duration-300"
            href="#"
          >
            ZADZWOŃ: +48 731 395 295
          </a>
          <a
            className="bg-primary-orange text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-amber-600 transition duration-300"
            href="#"
          >
            DOWIEDZ SIĘ WIĘCEJ
          </a>
        </div>
      </div>
    </div>
  );
};