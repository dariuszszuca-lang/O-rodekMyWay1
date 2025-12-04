import React from 'react';
import { FaqItem } from '../types';

const faqItems: FaqItem[] = [
  { question: "Ile trwa pobyt w ośrodku?", answer: "Odpowiedź na pytanie o długość pobytu." },
  { question: "Czy mogę liczyć na wsparcie po zakończeniu pobytu?", answer: "Odpowiedź na pytanie o wsparcie po pobycie." },
  { question: "Jak wygląda dzień w ośrodku?", answer: "Odpowiedź na pytanie o typowy dzień w ośrodku." },
  { question: "Czy ośrodek jest otwarty przez cały rok?", answer: "Odpowiedź na pytanie o dostępność ośrodka w ciągu roku." },
  { question: "Jak się umówić na bezpłatną konsultację?", answer: "Odpowiedź na pytanie o umawianie konsultacji." }
];

export const FAQ: React.FC = () => {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-text-light dark:text-text-dark">
          Pytania i Odpowiedzi
        </h2>
        <p className="text-center text-muted-light dark:text-muted-dark mb-12">
          Tutaj znajdziesz odpowiedzi na pytania dotyczące terapii uzależnień w
          ośrodku MyWay
        </p>
        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <details
              key={index}
              className="group bg-surface-light dark:bg-surface-dark p-6 rounded-lg border border-border-light dark:border-border-dark cursor-pointer transition-colors duration-300"
            >
              <summary className="flex justify-between items-center font-semibold text-text-light dark:text-text-dark list-none">
                {item.question}
                <span className="material-icons transition-transform duration-300 group-open:rotate-180 text-muted-light dark:text-muted-dark">
                  expand_more
                </span>
              </summary>
              <p className="mt-4 text-muted-light dark:text-muted-dark">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};