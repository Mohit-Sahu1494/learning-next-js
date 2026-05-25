"use client";
import {
  ShoppingBag,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
} from "lucide-react";
export default function Footer() {
  return (
    <>
      {/* Footer */}
      <footer
        className="
        relative overflow-hidden
         bg-black/90
         text-white
      "
      >
        <div className="mx-auto max-w-7xl px-6 py-20">

          {/* Main Footer */}
          <div className="grid grid-cols-5 gap-12">

            {/* Brand */}
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-5xl flex font-bold text-white">
                 LUXE
                </h2>
              </div>

              <p className="mt-8 text-xl leading-10 text-zinc-300">
                Your one-stop destination for premium
                quality products at the best prices.
                Shop more, save more with Shopper.
              </p>

              {/* <div className="mt-10 flex gap-5">
                {[Facebook, Instagram, Twitter, Youtube].map(
                  (Icon, i) => (
                    <div
                      key={i}
                      className="
                        flex h-14 w-14 items-center justify-center
                        rounded-full border border-zinc-700
                        bg-white/5
                      "
                    >
                      <Icon size={24} />
                    </div>
                  )
                )}
              </div> */}
            </div>

            {/* Shop */}
            <div>
              <h3 className="mb-8 text-2xl font-bold uppercase">
                Shop
              </h3>

              <ul className="space-y-5 text-zinc-300">
                <li>Men's Fashion</li>
                <li>Women's Fashion</li>
                <li>Footwear</li>
                <li>Bags & Luggage</li>
                <li>Electronics</li>
                <li>Home & Living</li>
                <li>Beauty & Personal Care</li>
                <li>Sports & Outdoors</li>
                <li>Toys & Games</li>
                <li>Watches & Accessories</li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h3 className="mb-8 text-2xl font-bold uppercase">
                Customer Service
              </h3>

              <ul className="space-y-5 text-zinc-300">
                <li>Contact Us</li>
                <li>FAQs</li>
                <li>Shipping Policy</li>
                <li>Return Policy</li>
                <li>Refund Policy</li>
                <li>Track Order</li>
                <li>Size Guide</li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="mb-8 text-2xl font-bold uppercase">
                Company
              </h3>

              <ul className="space-y-5 text-zinc-300">
                <li>About Us</li>
                <li>Careers</li>
                <li>Press & Media</li>
                <li>Affiliate Program</li>
                <li>Terms & Conditions</li>
                <li>Privacy Policy</li>
              </ul>
            </div>

            {/* Account */}
            <div>
              <h3 className="mb-8 text-2xl font-bold uppercase">
                My Account
              </h3>

              <ul className="space-y-5 text-zinc-300">
                <li>My Account</li>
                <li>Order History</li>
                <li>Wishlist</li>
                <li>Newsletter</li>
                <li>My Addresses</li>
                <li>Payment Methods</li>
              </ul>
            </div>

          </div>

          {/* Divider */}
          <div className="my-10 h-px bg-zinc-700" />

          {/* Newsletter */}
          <div className="grid grid-cols-[1fr_2fr] gap-12 p-2">

            <div>
              <h3 className="text-2xl font-bold uppercase">
                Subscribe To Our Newsletter
              </h3>

              <p className="mt-1 text-lg text-zinc-400">
                Get the latest updates on new arrivals,
                special offers and discounts.
              </p>
            </div>

            <div className="flex overflow-hidden h-15 rounded-xl border border-zinc-700">
              <input
                type="email"
                placeholder="Enter your email address"
                className="
                  w-full bg-transparent px-8 py-6
                  text-lg outline-none
                "
              />

              <button
                className="
                  bg-white px-12 font-bold
                  text-black
                "
              >
                SUBSCRIBE
              </button>
            </div>

          </div>

          {/* Divider */}
          <div className="my-10 h-px bg-zinc-700" />

          {/* Bottom */}
          <div className="flex items-center justify-between">

            <p className="text-lg text-zinc-400">
              © 2025 LUXE. All Rights Reserved.
            </p>

            <div className="flex gap-4">
              <img
                src="https://cdn-icons-png.flaticon.com/512/196/196578.png"
                className="h-12 rounded bg-white p-2"
              />
              <img
                src="https://cdn-icons-png.flaticon.com/512/349/349228.png"
                className="h-12 rounded bg-white p-2"
              />
              <img
                src="https://cdn-icons-png.flaticon.com/512/825/825454.png"
                className="h-12 rounded bg-white p-2"
              />
              <img
                src="https://cdn-icons-png.flaticon.com/512/6124/6124998.png"
                className="h-12 rounded bg-white p-2"
              />
              <img
                src="https://cdn-icons-png.flaticon.com/512/5968/5968144.png"
                className="h-12 rounded bg-white p-2"
              />
            </div>

          </div>

        </div>
      </footer>
    </>
  );
}