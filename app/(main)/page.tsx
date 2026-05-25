import Link from "next/link";
import {
  Truck,
  Package,
  ShoppingBag,
  ShieldCheck,
  Headphones,
  RefreshCcw,
} from "lucide-react";
import ProductCard from "@/components/ProductCard/ProductCard";
import CategoriesSection from "@/components/Category/Card";
import TopBrands from "@/components/brands/Brands";

export default function HomePage() {
  return (
    <main className="bg-white text-black">
      {/* Hero Section */}
      <section className="relative min-h-screen ">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 grid lg:grid-cols-2 gap-12 items-center">
<div
  className="absolute top-0 left-0 h-full w-full bg-gradient-to-l from-black/5 to-transparent"
></div>
          {/* Left Content */}
          <div className="p-1">
            <p className="uppercase tracking-[8px] text-sm mb-4 text-gray-600">
              New Collection
            </p>

            <h1 className="text-6xl md:text-8xl font-bold leading-none mb-6">
              TIMELESS
              <br />
              STYLE
            </h1>

            <p className="text-gray-600 text-lg max-w-md mb-8">
              Minimal designs. Maximum impact. Elevate your everyday
              fashion with premium collections.
            </p>

            <div className="flex gap-4  ">
              <Link
                href="/shop"
                className="bg-black text-white px-8 py-4 rounded-full   hover:bg-gray-900 transition"
              >
                Shop Now →
              </Link>

              <Link
                href="/collection"
                className="border border-black px-8 py-4 rounded-full hover:bg-black cursor-pointer hover:text-white transition"
              >
                Explore
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative ">
            <div className="overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b"
                alt="Fashion"
                className="w-full h-150 object-cover grayscale"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==============  Features ============*/}



      <section>
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <div className="flex gap-4 justify-center text-gray-500">
             <Truck size={35}/>
          <div>
            <h3 className="font-semibold">Free Shipping</h3>
            <p className="text-sm text-gray-500">
             
              Orders above ₹999
            </p>
          </div>
          </div>

          <div className="flex gap-4 justify-center text-gray-500">
             <RefreshCcw size={35} />
          <div>
            <h3 className="font-semibold">Easy Returns</h3>
            <p className="text-sm text-gray-500">
             
              7 Day Return Policy
            </p>
          </div>
          </div>


        <div className="flex gap-4 justify-center text-gray-500  ">
          <ShieldCheck size={35}/>
          <div>
            <h3 className="font-semibold">Secure Payment</h3>
            <p className="text-sm text-gray-500">
             
              100% Protected
            </p>
          </div>
            </div>

          <div className="flex gap-4 justify-center text-gray-500 ">
          <Headphones  size={35}/>
          <div>
            <h3 className="font-semibold">24/7 Support</h3>
            <p className="text-sm text-gray-500 ">
              We are here to help
            </p>
          </div>
           </div>

        </div>
      </section>

      {/* Categories */}
      {/* <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-bold">
            Shop Categories
          </h2>

          <button className="border px-5 py-2 rounded-full hover:bg-black hover:text-white transition">
            View All
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {["Men", "Women", "Accessories"].map((item,index) => (
           <ProductCard key={index}/>
          ))}
        </div>
      </section> */}
      <CategoriesSection/>
      <TopBrands/>

      
    </main>
  );
}