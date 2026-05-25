"use client";

import {ShoppingBag,Mail,Lock,EyeOff,ArrowRight,ShieldCheck,Headphones,BadgePercent,} from "lucide-react";

import {
  FcGoogle,
} from "react-icons/fc";

import {
  FaApple,
  FaFacebookF,
} from "react-icons/fa";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#f3f4f6] p-6 flex items-center justify-center">
      <div className="w-full max-w-[1500px] overflow-hidden rounded-[30px] bg-white shadow-2xl">

        <div className="grid lg:grid-cols-2">

          {/* LEFT PANEL */}

          <div className="relative overflow-hidden bg-gradient-to-b from-[#07111d] via-[#040912] to-black p-14 text-white">

            {/* circles */}

            <div className="absolute -right-32 -top-20 h-96 w-96 rounded-full border border-white/5" />
            <div className="absolute right-10 top-10 h-72 w-72 rounded-full border border-white/5" />
            <div className="absolute right-24 top-40 h-60 w-60 rounded-full border border-white/5" />

            {/* Logo */}

            <div className="flex items-center gap-3">
              <ShoppingBag size={40} />
              <h2 className="text-5xl font-bold">
                LUXE
              </h2>
            </div>

            {/* Tag */}

            <div className="mt-16 inline-flex rounded-full bg-white/10 px-6 py-3 text-lg backdrop-blur">
              #1 Online Shopping Destination
            </div>

            {/* Heading */}

            <h1 className="mt-10 text-6xl font-bold leading-tight">
              Welcome Back!
            </h1>

            <p className="mt-6 max-w-md text-2xl text-zinc-300 leading-10">
              Sign in to your account and explore
              exclusive deals and collections.
            </p>

            {/* Product Mockup */}

            <div className="mt-16 flex justify-center">
              <img
                src="/login-banner.png"
                alt=""
                className="max-w-[500px]"
              />
            </div>

            {/* Bottom Features */}

            <div className="mt-12 border-t border-white/10 pt-10">

              <div className="grid grid-cols-3 gap-6">

                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
                    <BadgePercent size={24} />
                  </div>

                  <div>
                    <h4 className="font-semibold">
                      Exclusive Offers
                    </h4>

                    <p className="text-sm text-zinc-400">
                      Just for you
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
                    <ShieldCheck size={24} />
                  </div>

                  <div>
                    <h4 className="font-semibold">
                      Secure Shopping
                    </h4>

                    <p className="text-sm text-zinc-400">
                      100% protected
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
                    <Headphones size={24} />
                  </div>

                  <div>
                    <h4 className="font-semibold">
                      24/7 Support
                    </h4>

                    <p className="text-sm text-zinc-400">
                      We're here to help
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* RIGHT PANEL */}

          <div className="flex items-center justify-center bg-white p-14">

            <div className="w-full max-w-[520px]">

              <h2 className="text-5xl font-bold text-black">
                Login to Your Account
              </h2>

              <p className="mt-4 text-xl text-zinc-500">
                Enter your credentials to access your account
              </p>

              {/* Email */}

              <div className="mt-12">
                <label className="mb-3 block font-semibold">
                  Email Address
                </label>

                <div className="flex h-16 items-center rounded-xl border px-5">
                  <Mail className="mr-4 text-zinc-500" />

                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="w-full outline-none"
                  />
                </div>
              </div>

              {/* Password */}

              <div className="mt-8">
                <label className="mb-3 block font-semibold">
                  Password
                </label>

                <div className="flex h-16 items-center rounded-xl border px-5">
                  <Lock className="mr-4 text-zinc-500" />

                  <input
                    type="password"
                    placeholder="Enter your password"
                    className="w-full outline-none"
                  />

                  <EyeOff className="text-zinc-500" />
                </div>
              </div>

              {/* Remember */}

              <div className="mt-6 flex justify-between">
                <label className="flex gap-2">
                  <input type="checkbox" />
                  Remember me
                </label>

                <button className="font-medium underline">
                  Forgot Password?
                </button>
              </div>

              {/* Login */}

              <button
                className="
                mt-8
                flex h-16 w-full items-center
                justify-center gap-4
                rounded-xl
                bg-gradient-to-r
                from-[#07111d]
                to-black
                text-xl
                font-semibold
                text-white
              "
              >
                Login
                <ArrowRight size={22} />
              </button>

              {/* OR */}

              <div className="my-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-zinc-200" />
                OR
                <div className="h-px flex-1 bg-zinc-200" />
              </div>

              {/* Social */}

              <div className="space-y-4">

                <button className="flex h-16 w-full items-center justify-center gap-4 rounded-xl border">
                  <FcGoogle size={26} />
                  Continue with Google
                </button>

                <button className="flex h-16 w-full items-center justify-center gap-4 rounded-xl border">
                  <FaApple size={24} />
                  Continue with Apple
                </button>

                <button className="flex h-16 w-full items-center justify-center gap-4 rounded-xl border">
                  <FaFacebookF
                    size={20}
                    className="text-blue-600"
                  />
                  Continue with Facebook
                </button>

              </div>

              <p className="mt-10 text-center text-zinc-500">
                Don't have an account?{" "}
                <span className="font-semibold underline cursor-pointer">
                 <Link href="/register">
                    Register here
                 </Link>
                </span>
              </p>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}