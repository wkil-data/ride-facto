import { MOTORCYCLE_BRANDS } from '../data/brands';

export function BrandsSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#F5F5F7] border-t border-[#E0E0E5] select-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-apparition className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] mb-4">
              Expertise multimarques
            </p>
            <h2 className="titre-section font-heading text-[#1D1D1F]">
              Toutes les marques, <span className="degrade">sans exception.</span>
            </h2>
          </div>
          <p className="text-[15px] text-[#636366] max-w-md leading-relaxed">
            Spécialistes KTM, Husqvarna, GasGas, Sherco, Beta et constructeurs japonais, nous entretenons et réparons également toutes les autres marques à l’atelier.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
          {MOTORCYCLE_BRANDS.map((brand, i) => (
            <a
              key={brand.name}
              href={`/${brand.page}`}
              data-apparition
              style={{ transitionDelay: `${(i % 5) * 0.05}s` }}
              className="carte-vivante group py-6 px-3 bg-white border border-[#E0E0E5] rounded-xl flex flex-col items-center justify-center text-center hover:border-[#FF5A00]/50"
            >
              <span className="font-heading font-bold text-[17px] text-[#1D1D1F] tracking-[-0.02em] transition-colors group-hover:text-[#C2410C]">
                {brand.name}
              </span>
              <span className="text-[11px] text-[#636366] mt-1">
                {brand.origin}
              </span>
            </a>
          ))}

          <div data-apparition className="py-6 px-3 bg-[#E8E8ED] border border-dashed border-[#C7C7CC] rounded-xl flex flex-col items-center justify-center text-center">
            <span className="font-heading font-bold text-base text-[#C2410C] tracking-tight">
              + Toutes autres
            </span>
            <span className="text-[11px] text-[#636366] mt-1">
              BMW, Ducati, TM, Fantic…
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
