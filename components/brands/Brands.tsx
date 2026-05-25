"use client";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const brands = [
  {
    name: "Nike",
    products: "1200+ Products",
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg",
  },
  {
    name: "adidas",
    products: "950+ Products",
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg",
  },
  {
    name: "Puma",
    products: "850+ Products",
    logo:
      "https://upload.wikimedia.org/wikipedia/en/thumb/f/fd/Puma_AG.svg/512px-Puma_AG.svg.png",
  },
  {
    name: "Levi's",
    products: "700+ Products",
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/7/75/Levi%27s_logo.svg",
  },
  {
    name: "H&M",
    products: "650+ Products",
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/5/53/H%26M-Logo.svg",
  },
  {
    name: "Apple",
    products: "1200+ Products",
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
  },
  {
    name: "Samsung",
    products: "1100+ Products",
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg",
  },
  {
    name: "boAt",
    products: "800+ Products",
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/5/5a/Boat_Logo.webp",
  },
  {
    name: "Allen Solly",
    products: "600+ Products",
    logo:
      "https://seeklogo.com/images/A/allen-solly-logo-7D7BEBE8D4-seeklogo.com.png",
  },
  {
    name: "Zara",
    products: "500+ Products",
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/f/fd/Zara_Logo.svg",
  },
];

export default function TopBrands() {
  return (
    <section className="relative bg-[#fafafa] py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="text-center">
          <p className="text-[18px] font-medium uppercase tracking-[4px] text-zinc-500">
            TOP BRANDS
          </p>

          <h2 className="mt-4 text-5xl font-bold tracking-tight text-black">
            Shop Top Brands
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-2xl text-zinc-500">
            Explore products from trusted brands loved by
            millions of customers.
          </p>
        </div>

        {/* Navigation Buttons */}
        <button className="absolute left-6 top-[52%] z-10 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg">
          <ChevronLeft size={28} />
        </button>

        <button className="absolute right-6 top-[52%] z-10 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg">
          <ChevronRight size={28} />
        </button>

        {/* Cards */}
        <div className="mt-20 grid grid-cols-5 gap-8">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="
                flex
                h-60
                p-2
                flex-col
                items-center
                justify-center
                rounded-[18px]
                border
                border-zinc-100
                bg-white
                shadow-[0_4px_20px_rgba(0,0,0,0.03)]
                transition
                duration-300
                hover:-translate-y-1
              "
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="h-24 p-1 w-auto object-contain"
              />

              <h3 className="mt-10 text-[22px] font-bold text-black">
                {brand.name}
              </h3>

              <p className="mt-2 text-[18px] text-zinc-500">
                {brand.products}
              </p>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-14 flex justify-center gap-4">
          <div className="h-4 w-4 rounded-full bg-slate-900"></div>
          <div className="h-4 w-4 rounded-full bg-zinc-300"></div>
          <div className="h-4 w-4 rounded-full bg-zinc-300"></div>
          <div className="h-4 w-4 rounded-full bg-zinc-300"></div>
          <div className="h-4 w-4 rounded-full bg-zinc-300"></div>
        </div>
      </div>
    </section>
  );
}