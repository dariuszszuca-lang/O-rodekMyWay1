import React from 'react';
import { FeatureItem } from '../types';

const features: FeatureItem[] = [
  {
    title: "Pobyt w Otoczeniu Przyrody",
    description: "Ośrodek położony jest z dala od miejskiego zgiełku, w spokojnym otoczeniu lasów. To idealne miejsce na wyciszenie, refleksję i regenerację – zarówno fizyczną, jak i psychiczną.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCEEOeKcmYc5G0ybn4WAV9vjcw_4t25tk9Sf-wrlPO6s7o4q3e7Ru1jbM1JNPgIq_lV3CRYW_ui2fjkNydBRnmKOA07uV_7bzBGXoTcd2Vbcw9KV0vODUIxf1SXf0rnO3mUG4RVTxzRTlOU-wgIRSBI1tNm9wHDfXBh5AuHgW-vQIv7NHUf0c_Kk51RgEuCrSOKgbtK7fqEtWjcpyD_Lf9deIqHsWm9W3SoszHD_3gYV9gVmLkjrH4x2PaSt4HtT8y4WlkeNM9msyM",
    alt: "House surrounded by trees"
  },
  {
    title: "Komfortowe Warunki Pobytu",
    description: "Zapewniamy kameralne, domowe warunki, które sprzyjają poczuciu bezpieczeństwa. Pełne wyżywienie, wygodne pokoje i atmosfera wsparcia – wszystko po to, byś mógł skupić się na sobie.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMaVct_HHNQOZSoRSxRy6qlB2O2pLl3rx0QoSdvmovDUqrCKM0sjhKCDBFi6MZNdTd1WER5-psyaH-7vEp422amd3zTFoA2EbSaBT1h0UcqFgRD0eRrY-vaxKR6UK6KwBO7VN9gwPAy1xoyacbB4FwyFiuctgShqiKEzjQ8YC9I0TSga4FefJs6LeXSxL-PH9nxADNE06bT0DcZGJfKFIm9u7kjIW_ZiNT7nwb-F9cQSp_Pu06Tnpm-3p6QazY_fGunaGKxsgFYQc",
    alt: "Comfortable interior of a room"
  },
  {
    title: "Program Rozwoju Osobistego",
    description: "Nasz program pobytowy oparty jest na metodach rozwijających Twoje mocne strony: Warsztaty rozwoju osobistego i samoświadomości. Zajęcia relaksacyjne i aktywizujące.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEc_lyY4BSoeSLXUcmS36KWFPCxpuexP8LtDnQZU4SMNtAEa7b33aHXUM4Qe8LTWSBYbNNywQyqI0rF6Bi4buKmt1xvmp0WSOW8UR5dbia1VIsugvhJ9yySdzRYy9coq1zKElYRDBxZxAWEwDEVdYdOySDuDHScOQumjt21oYIslKwup_3cgpbMLOeQnBKcfdGZFOz8GI7G4WigWlGu_mgLkJV8-mzIupPQQg-Eucd1IqyCzwnKvawHy2Qrz8x9AXsFbScjbmkyJE",
    alt: "Group therapy session"
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-text-light dark:text-text-dark">
          Co oferujemy?
        </h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-surface-light dark:bg-surface-dark p-8 rounded-lg shadow-md transition-colors duration-300"
            >
              <img
                alt={feature.alt}
                className="w-24 h-24 rounded-full mx-auto mb-6 object-cover"
                src={feature.imageUrl}
              />
              <h3 className="text-xl font-bold mb-2 text-text-light dark:text-text-dark">
                {feature.title}
              </h3>
              <p className="text-muted-light dark:text-muted-dark">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};