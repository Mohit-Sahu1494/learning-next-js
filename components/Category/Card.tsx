"use client";

import {
  Shirt,
  ShoppingBag,
  Footprints,
  Backpack,
  Headphones,
  Sofa,
  Sparkles,
  ToyBrick,
  Dumbbell,
  Watch,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    title: "Men's Fashion",
    desc: "Clothing & Accessories",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43b?w=800",
    icon: Shirt,
  },
  {
    title: "Women's Fashion",
    desc: "Clothing & Accessories",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800",
    icon: ShoppingBag,
  },
  {
    title: "Footwear",
    desc: "Shoes for Everyone",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    icon: Footprints,
  },
  {
    title: "Bags & Luggage",
    desc: "Backpacks, Handbags & More",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
    icon: Backpack,
  },
  {
    title: "Electronics",
    desc: "Smartphones, Gadgets & More",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    icon: Headphones,
  },
  {
    title: "Home & Living",
    desc: "Decor, Furniture & Essentials",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
    icon: Sofa,
  },
  {
    title: "Beauty & Personal Care",
    desc: "Skincare, Makeup & More",
    image:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800",
    icon: Sparkles,
  },
  {
    title: "Toys & Games",
    desc: "Fun for Kids of All Ages",
    image:
      "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=800",
    icon: ToyBrick,
  },
  {
    title: "Sports & Outdoors",
    desc: "Fitness, Gym & Adventure",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800",
    icon: Dumbbell,
  },
  {
    title: "Watches & Accessories",
    desc: "Watches, Sunglasses & More",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800",
    icon: Watch,
  },
];

export default function CategoriesSection() {
  return (
    <section className=" py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-4xl font-bold tracking-tight text-black md:text-5xl">
              Shop by Category
            </h2>

            <p className="mt-3 text-lg text-zinc-500">
              Find everything you need from our wide range of categories.
            </p>
          </div>

          <button className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-7 py-4 font-semibold shadow-sm transition hover:shadow-md">
            View All Categories
            <ArrowRight size={18} />
          </button>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group overflow-hidden rounded-[28px] border border-zinc-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative h-50 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="relative px-5 pb-6 pt-10 text-center">
                  {/* Floating Icon */}
                  <div className="absolute -top-8 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full bg-white shadow-lg">
                    <Icon size={28} />
                  </div>

                  <h3 className="text-2xl font-bold text-zinc-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-base text-zinc-500">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}