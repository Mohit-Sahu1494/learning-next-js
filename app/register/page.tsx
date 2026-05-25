"use client";
import {ShoppingBag,User,Mail,Lock,EyeOff,ArrowRight,ShieldCheck,Headphones,BadgePercent,} from "lucide-react";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import { FaApple, FaFacebookF } from "react-icons/fa";



export default function SignupPage() {
  return (
    <div className="min-h-screen bg-zinc-100 p-6 flex items-center justify-center">
      <div className="w-full max-w-[1500px] overflow-hidden rounded-[30px] bg-white shadow-2xl">

        <div className="grid lg:grid-cols-2">

          {/* LEFT PANEL */}
          <div className="relative overflow-hidden bg-gradient-to-b from-[#07111d] via-[#040912] to-black p-14 text-white">

            <div className="absolute -right-32 -top-20 h-96 w-96 rounded-full border border-white/5" />
            <div className="absolute right-10 top-10 h-72 w-72 rounded-full border border-white/5" />

            <div className="flex items-center gap-3">
              <ShoppingBag size={38} />
              <h2 className="text-5xl font-bold">LUXE</h2>
            </div>

            <div className="mt-16 inline-flex rounded-full bg-white/10 px-6 py-3">
              Join 1M+ Happy Customers
            </div>

            <h1 className="mt-10 text-6xl font-bold leading-tight">
              Create Your Account
            </h1>

            <p className="mt-6 max-w-md text-2xl text-zinc-300 leading-10">
              Start shopping smarter with exclusive
              deals, rewards and personalized offers.
            </p>

            <div className="mt-14 flex justify-center">
              <img
                src="/signup-banner.png"
                alt="Signup"
                className="max-w-[500px]"
              />
            </div>

            <div className="mt-12 border-t border-white/10 pt-10">
              <div className="grid grid-cols-3 gap-6">

                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
                    <BadgePercent />
                  </div>

                  <div>
                    <h4 className="font-semibold">
                      Exclusive Deals
                    </h4>
                    <p className="text-sm text-zinc-400">
                      Members Only
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
                    <ShieldCheck />
                  </div>

                  <div>
                    <h4 className="font-semibold">
                      Secure Account
                    </h4>
                    <p className="text-sm text-zinc-400">
                      Protected Access
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
                    <Headphones />
                  </div>

                  <div>
                    <h4 className="font-semibold">
                      24/7 Support
                    </h4>
                    <p className="text-sm text-zinc-400">
                      Always Available
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* RIGHT PANEL */}

          <div className="flex items-center justify-center p-14">
            <div className="w-full max-w-[560px]">

              <h2 className="text-5xl font-bold">
                Create Account
              </h2>

              <p className="mt-3 text-xl text-zinc-500">
                Register to start shopping
              </p>

              {/* Name Fields */}

              <div className="mt-10 grid grid-cols-2 gap-4">

                <div className="flex h-16 items-center rounded-xl border px-5">
                  <User className="mr-3 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full outline-none"
                  />
                </div>

                <div className="flex h-16 items-center rounded-xl border px-5">
                  <User className="mr-3 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="w-full outline-none"
                  />
                </div>

              </div>

              {/* Email */}

              <div className="mt-5 flex h-16 items-center rounded-xl border px-5">
                <Mail className="mr-3 text-zinc-500" />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full outline-none"
                />
              </div>

              {/* Password */}

              <div className="mt-5 flex h-16 items-center rounded-xl border px-5">
                <Lock className="mr-3 text-zinc-500" />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full outline-none"
                />
                <EyeOff />
              </div>

              {/* Confirm Password */}

              <div className="mt-5 flex h-16 items-center rounded-xl border px-5">
                <Lock className="mr-3 text-zinc-500" />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  className="w-full outline-none"
                />
                <EyeOff />
              </div>

              {/* Terms */}

              <label className="mt-5 flex items-start gap-3">
                <input type="checkbox" />
                <span className="text-zinc-600">
                  I agree to the Terms &
                  Conditions and Privacy Policy
                </span>
              </label>

              {/* Button */}

              <button className="mt-8 flex h-16 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#07111d] to-black text-xl font-semibold text-white">
                Create Account
                <ArrowRight />
              </button>

              {/* Divider */}

              <div className="my-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-zinc-200" />
                OR
                <div className="h-px flex-1 bg-zinc-200" />
              </div>

              {/* Social Login */}

              <div className="space-y-4">

                <button className="flex h-16 w-full items-center justify-center gap-3 rounded-xl border">
                  <FcGoogle size={24} />
                  Continue with Google
                </button>

                <button className="flex h-16 w-full items-center justify-center gap-3 rounded-xl border">
                  <FaApple size={22} />
                  Continue with Apple
                </button>

                <button className="flex h-16 w-full items-center justify-center gap-3 rounded-xl border">
                  <FaFacebookF
                    className="text-blue-600"
                  />
                  Continue with Facebook
                </button>

              </div>

              <p className="mt-8 text-center text-zinc-500">
                Already have an account?{" "}
                <span className="cursor-pointer font-semibold underline">
                 <Link href={"/login"}>
                  Login here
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