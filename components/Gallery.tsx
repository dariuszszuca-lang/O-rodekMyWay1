import React from 'react';

const images = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCl7mVQ39pZetLqY-2AU2rO9p-ifIe7xq4rB7G07Wc3ugcjT3Z9apI5sJq7cORQHKKhGFHnigLjOPjpawPt1OpmK6Vl371d0MHbxIs05IyZKNmYhWppqiNmYO0yf37lYbPQiyiStbUe7JmugIye95qsCrV1aRw7j9VoGtW5sOYOv4auxQXrq7CPtftFhiknImzpPisjpALA_vCnVw1g0SvDhXB6XlPDfgZE7o3nIQyY64BNXTnQRDyd2WrLTN_ZC2GkriXgI4z18iI",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBnJWg4-_krCGPw7ep37xwqxApQo3_sYZz615O7vmfAVmMOgJdwW4lTGskjTvB-ke59qKfL2UsxFXwJGoeoHI5xz_3otNAzfUQ6O77RyYJbTi4FmulEHva5GNpbGDBwwRosYSGT6mCQXD3IGYAOSkc6EAl9KT2cVDOrqk_U3HTItnciujj8OSw4y2AlDFM0dtvMou6-0fY-FcRFan9pfbLbtYC_-YXFFQy-s30eEGCHMVpX8IBcN7xRN6XUO-CkK0Robz3-9Cp6UeE",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCim1P2VVK0tra_Prr81qFUCbFkWEn4T1ljEISYGYcx28aPil9NO-0Pzr7WfXoT5uhIQIixW1DZkMAtTUZOcWRSDRZz4hMh3FDDUnzu8a61Na8JP6rXFTxzEUBtuvbaVfwAZjs5-tj5ndXUZk8VH-gff9DxZCYmjJS3nU07nNfyp26fswgQTiidlRVSmSMsoU91aFKcs1SLozzRBQ5LtK8Bh7WLIKZ2f_t1zihycS1NL5DKpkD175H2EG71TvQ9p9M4DQcgQVgpJso",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBy9-MRGCiKpzo2wYPe_ISSOw79e5P3Mm_jRRMUhXLVoy4Hj7cbBo5FybZkvAfouXEfYE4Zs-TUl7yvmOXVYOpLmDLIPI9uSK4XSzcuWwUL6QEsSC82eE_JMxA_oY0jR8msyodso8YWopAssL3Y2GF2KdgYkAXWJS3djDaVA4-of1f1tgN7mV7IxXmjMsdKCdriwIx8npFeV8BR9ZJj4Etsahfi3nzS6Es6cm5rTL57kMYeCugeSpKU5UrLw84rsXn0uHpCDIUAHbs",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBi0vAtDCfEqjb3bdrEi4g4wa4bFJqGzByrV-cYwlk8vNUJcg_pE69qckA-ZvXTl4LMzfJfohTppd51mfuYcf7Sw07E3QHAk837kyzgBv8TvKY3fcvn_ERfb8c4wvxFavzJwyrJoFkFQdooDksAA3Ag9p-Ke1A9TGF0-HsjySmu-mOu0W5Je3ouvHgw990hcXsAqL5NfFKGFn_SRFCbujixnG09sjXsFcnOzxaOOZZF5GmiUFdzRdiiH6PZ3uUhbLocLmMZv7TTDKw",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBV6sYeGOnISIwWn86sKq_9GIeJIEa7PYbG61FQZnavj3JKbG7SLLNCRzP-O1KbIQ_T1EqI2lHndSpEvhHuBLu3vNodZRzuM6zkYCUNC8UrMEfSijsrofbAAtOBFLyHfT8aZdbB5mJ-VXvErJCW3L0cFfAQcLM4JUq0LRiSwm9NU3JKvzpfvErlWljTcWzAPtlqtZyEW_YgBIdq_9O8K1xFbCykjsHE2G4lI1jhz7F93rlHdhqXGrI2igSanBagdeyNTG0KaGV97eQ",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA54REHm9inx4Fc9EbSHU-fVi2-ToBcZp2UggOQ6rYd_ZI1ve6bkxqkeFu5Ovp_EaOwRvG4ft3lxJcrQWwWsLniDj06IrlC4DIYII1o7NlLwVE2QXP5orSBYqQHWXDaT2pqLkCrcNElAZyM10dNwXG3TvLaPZclZ_BiwzgABYTC-lkvkePI3m36LxGQ_F7ftgBHxs8pnlksjlgqwbxy8eJ2Yu60AUYNeIIoDjVMuOcFSjD5qRA3xzhrQmyuYArDpK9-Ls17ta7OOhA",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCCHos3Jk6JtoUYisWWFvr6fqUZZJBceLyYu1NhBI3eQ-JFY_YBfeOzrfbOD0hX8-LjM6LxAPHeTSt_RUPjfL9HWFIR-1yu37Us1XoPvP_RF1PZCRKMzveil3EeEUC0TC5ti5InzQKkztpdcwGrbg07zL1h9UuA2-uxbwkFxZfSrFkCimLIQUPuy8WHhpjhTKt49TaOjl6SScnIDhee6SlL-xVvTZgmUVxbm9Or2qFT9Dphxf4RogaiZHeAroR3yuBvY7h4ZTGEb_I",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuATgRwXy1aZOAZk3zgdqmhrSYHmgyxGzxdM4CxVHf4Df0ReJCNUN58r0hIglcf6KoV0idgTipanWty1hN7D_Soc43Fn1xaTP0_0goZotYvVhtPAlqvrI4YIEqHwLn75hQPxYExxxGAnyXZtG7KobcrkJ3ja5AJdHmUBKUMJycNz_1M9OnpoJxsUBlUXLOdDuVLkKhhiV0SwrJC4VKQyj8sczvzNXUUHKb-FH6BUoFXvuiaXIXwFZdA0ByAg26CITLXIEMIe5aeWXRs", // col-span-2 in original
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCoNc5kdW2NN8WXk_akcAtWrfkJK4vb6Vun205Z0IAiZ9cCGHxOD9_xtI0FqW1YY_JXUz9VP6nLyvf2Hz1pr9PtHVlPEWHzuKWKFC-zEp3nQmXUktlQAKxJFFeqV5Qj9pA9TB7tdXzAMH0iHV_bJS0rhAdeYW3gIPsm8z7IjawWYxlDZBQvwMqMllhaXgkJUEGeuljdD1Cdc7dXBW3QGt-LoHWiloY1uTxR7UzJoJn_sevk0uLA1rKlAlsGbDRTXwAjURWNqQxIryo",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCKLL2jlwutOWszBvVyBykY8VkZ2-LncmgPxFmwyr6D1Whe4h-TE5x1IH3lk1No5oOgWoNYMWVCwsQCgDVzzT9NLcn8oxdgtL5LTq31kME_EtT4JCC7Hhf0Seahg07szUdfdAjilRCgVwUekla_RDdX0eFzNZTnai0PsGr8O2CXLbdznhmx3sLbijfn5weJC9s3UsfSKmgsYLIuKdbO_iO80Ys2s5e3ht8F2q9FaT_Da-T4pGWIFTUhusXDqiaRy_QwfXNvtJMwHyU"
];

export const Gallery: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-surface-light dark:bg-surface-dark transition-colors duration-300">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-text-light dark:text-text-dark">
          Nasz ośrodek
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((src, idx) => (
            <img
              key={idx}
              alt="Ośrodek interior or exterior"
              className={`rounded-lg shadow-md object-cover w-full h-full hover:opacity-95 transition-opacity ${idx === 8 ? 'col-span-2' : ''}`}
              src={src}
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
};