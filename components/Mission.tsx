import React from 'react';

export const Mission: React.FC = () => {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm uppercase tracking-widest text-muted-light dark:text-muted-dark mb-2">
          MyWay
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-text-light dark:text-text-dark">
          Odkryj siłę zmiany w otoczeniu natury
        </h2>
        <div className="flex justify-center items-center my-6">
          <span className="w-16 h-px bg-border-light dark:bg-border-dark"></span>
          <span className="material-icons text-primary-green mx-4">spa</span>
          <span className="w-16 h-px bg-border-light dark:bg-border-dark"></span>
        </div>
        <p className="max-w-2xl mx-auto text-muted-light dark:text-muted-dark mb-6">
          Szukasz miejsca, gdzie możesz się zatrzymać, zregenerować i zbudować
          nowe fundamenty swojego życia?
        </p>
        <p className="max-w-3xl mx-auto text-muted-light dark:text-muted-dark mb-12">
          MyWay to kameralny ośrodek położony w sercu lasów, gdzie w
          komfortowych warunkach i wsparciu doświadczonych specjalistów możesz
          rozpocząć swoją drogę do lepszego jutra.
        </p>
        <img
          alt="Aerial view of the rehabilitation center surrounded by forest"
          className="rounded-lg shadow-xl mx-auto"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkvl1Ff2Cov27efDrZqwqdbIn-D9ChaTO-YZyok-Onfc61tSsmFG7H6NYvPM6DDhAZc442iCX3PQDCufjY6GsYpjS8LAyD3Yxutj7lvL-NjdEQpQC1DG0V8hyCPchUHPegnXjKG4jxB1943N8HtJPe3_Ayfu6YDA_Q8VAaLe2VkMcMB4YKmJCx1IM_9sgo_EbesdtEVBM_-rtp72jpvzdjWWqBDXxaSBMtUiSmpA4WgmACrG9nEdVVvKHk_JBjREdYvssnq9kQtOo"
          loading="lazy"
        />
      </div>
    </section>
  );
};