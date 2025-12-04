import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-200 dark:bg-zinc-800 transition-colors duration-300">
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 text-text-light dark:text-text-dark">
          Zadzwoń teraz i zapytaj o szczegóły
        </h2>
        <p className="text-muted-light dark:text-muted-dark mb-6">
          Czekamy na Ciebie, codziennie od 6:00 do 22:00
        </p>
        <a
          className="inline-block bg-primary-green text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-green-600 transition duration-300 text-lg"
          href="#"
        >
          TEL: 731 395 295
        </a>
      </div>
      <div className="bg-gray-300 dark:bg-zinc-900 py-4 transition-colors duration-300">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center text-sm text-muted-light dark:text-muted-dark">
          <p>Copyright © 2025 MyWay</p>
          <p>Powered by MyWay</p>
        </div>
      </div>
    </footer>
  );
};