import React from 'react';

export const About: React.FC = () => {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-text-light dark:text-text-dark">
              O Nas
            </h2>
            <ul className="space-y-4 text-muted-light dark:text-muted-dark">
              {[
                { label: "Kameralna atmosfera", desc: "nieduża grupa uczestników zapewnia indywidualne podejście" },
                { label: "Doświadczony zespół", desc: "instruktorzy z pasją i wieloletnim doświadczeniem" },
                { label: "Lokalizacja w lesie", desc: "natura wspiera proces regeneracji" },
                { label: "Kompleksowe wsparcie", desc: "pobyt + kontynuacja po wyjeździe" },
                { label: "Elastyczne pakiety", desc: "dobierz program dopasowany do swoich potrzeb" },
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="material-icons text-primary-green mr-3 mt-1">
                    check_circle
                  </span>
                  <span>
                    <strong>{item.label}</strong> - {item.desc}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:w-1/2">
            <img
              alt="Scenic view of the center's building and surrounding nature"
              className="rounded-2xl shadow-xl w-full"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJO2CGD5kTlsWDwU4njRL2HArj9kDeubj75emmXvumyMw9PVmgEjXwc47IUejtm-E4OEcVa_zcXS9k4jFjs9WVdVzeRLHZTzjc0vAz_caobTLIit9HAXVfTTVfvlNPUlZkhiZGwkNAEs90FbNjtJJqrOoxBPhkpYOa0U8PMgrX8gLklBaLbr5VcTyjfGgiNae6yQq_ICG1RDs67hBrO1jN5PLxq9GAFzjydmDEqStGjamRsOtsQV9zGy3Kyp4D7KbhuDS16qCJqKM"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};