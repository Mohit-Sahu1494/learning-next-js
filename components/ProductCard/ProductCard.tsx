import {
  Heart,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";

export default function ProductCard() {
  return (
    <div className="w-full overflow-hidden rounded-[32px] bg-white shadow-xl">
      {/* Image Section */}
      <div className="relative bg-[#f5f5f5] p-8">
        {/* Badge */}
        <span className="absolute left-8 top-8 rounded-xl bg-black px-5 py-2 text-sm font-medium text-white">
          New Arrival
        </span>

        {/* Wishlist */}
        <button className="absolute right-8 top-8 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-md">
          <Heart className="h-6 w-6" />
        </button>

        {/* Product Image */}
        <img
          src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRdUx7UtbwLfFnHbPssZyJacbrKiHD4OpcAiGonLrfGycemxf2Z-k2iHKzJUEAkhKGHBR5yz7I-6PvGvOcYDOHQ7TUt9undFxdg2eXzMzxYvLD24zj93KYlTXw"
          alt="Nike Air Force"
          className="mx-auto h-[300px] object-contain"
        />

        {/* Slider Dots */}
        <div className="mt-6 flex justify-center gap-3">
          <span className="h-3 w-3 rounded-full bg-black" />
          <span className="h-3 w-3 rounded-full bg-gray-300" />
          <span className="h-3 w-3 rounded-full bg-gray-300" />
          <span className="h-3 w-3 rounded-full bg-gray-300" />
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        {/* Title + Rating */}
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold text-black">
              Nike Air Force 1 '07
            </h2>

            <p className="mt-2 text-lg text-gray-500">
              Men's Shoes
            </p>
          </div>

          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                size={20}
                className="fill-yellow-400 text-yellow-400"
              />
            ))}

            <span className="ml-2 text-lg text-gray-500">
              (4.8)
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="mt-1 text-md leading-8 text-gray-500">
          The radiance lives on in the Nike Air Force 1 '07,
          a modern take on the hoops icon.
        </p>

        {/* Divider */}
        <div className="my-2 h-px bg-gray-200" />

        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-2xl font-bold">
              ₹6,499
            </span>

            <span className="text-2xl text-gray-400 line-through">
              ₹8,999
            </span>

            <span className="rounded-xl bg-green-100 px-4 py-2 text-lg font-semibold text-green-600">
              28% OFF
            </span>
          </div>

         
        </div>
         <div className="flex items-center gap-2 text-gray-500">
            <Truck size={24} />
            <span className="text-lg">Free Delivery</span>
          </div>

        {/* Buttons */}
        <div className="mt-8 grid grid-cols-2 gap-5">
          <button className="flex items-center justify-center gap-3 rounded-2xl bg-black py-5 text-lg font-medium text-white transition hover:bg-zinc-800">
            <ShoppingCart size={24} />
            Buy Now
          </button>

          <button className="flex items-center justify-center gap-3 rounded-2xl border border-gray-300 py-5 text-lg font-medium text-black transition hover:bg-gray-100">
            <ShoppingCart size={24} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}