import Image from "next/image";
import Link from "next/link";

const Home = () => {
  return (
    <div className="bg-gray-100">

      {/* ================= HERO SECTION ================= */}
      <section className="relative flex min-h-[650px] items-center justify-center overflow-hidden bg-black px-6 py-24 text-center text-white">

        {/* Background Glow */}
        <div className="absolute left-[-150px] top-[-150px] h-[400px] w-[400px] rounded-full bg-red-600/20 blur-3xl"></div>

        <div className="absolute bottom-[-150px] right-[-150px] h-[400px] w-[400px] rounded-full bg-red-600/20 blur-3xl"></div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl">

          {/* Small Heading */}
          <p className="mb-5 text-sm font-semibold uppercase tracking-[5px] text-red-500 animate-pulse">
            Premium Car Showroom
          </p>

          {/* Main Heading */}
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-7xl">

            {/* Welcome */}
            <span
              className="mr-3 inline-block opacity-0 animate-[slideFromRight_0.8s_ease-out_0.2s_forwards]"
            >
              Welcome
            </span>

            {/* To */}
            <span
              className="mr-3 inline-block opacity-0 animate-[slideFromRight_0.8s_ease-out_0.8s_forwards]"
            >
              to
            </span>

            {/* Farhan */}
            <span
              className="mr-3 inline-block opacity-0 animate-[slideFromRight_0.8s_ease-out_1.4s_forwards]"
            >
              Farhan
            </span>

            {/* Autos */}
            <span
              className="inline-block text-red-500 opacity-0 animate-[slideFromRight_0.8s_ease-out_2s_forwards]"
            >
              Autos
            </span>

          </h1>

          {/* Description */}
          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-gray-300 sm:text-lg">
            Discover premium cars with exceptional quality, stylish design,
            powerful performance and prices you can trust.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

            <Link
              href="/contact"
              className="rounded-lg bg-red-600 px-8 py-4 font-bold text-white shadow-lg shadow-red-600/30 transition duration-300 hover:scale-105 hover:bg-red-700"
            >
              Contact Us
            </Link>

            <Link
              href="/about"
              className="rounded-lg border border-gray-600 px-8 py-4 font-bold text-white transition duration-300 hover:scale-105 hover:border-red-500 hover:bg-red-500"
            >
              About Us
            </Link>

          </div>

          {/* Bottom Stats */}
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-4 border-t border-gray-800 pt-8">

            <div>
              <h3 className="text-2xl font-bold text-red-500">
                100+
              </h3>
              <p className="mt-1 text-xs text-gray-400 sm:text-sm">
                Cars Sold
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-red-500">
                50+
              </h3>
              <p className="mt-1 text-xs text-gray-400 sm:text-sm">
                Happy Clients
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-red-500">
                5+
              </h3>
              <p className="mt-1 text-xs text-gray-400 sm:text-sm">
                Years Experience
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* ================= FEATURED CARS ================= */}
      <section className="mx-auto max-w-7xl px-6 py-20">

        {/* Section Heading */}
        <div className="mb-12 text-center">

          <p className="text-sm font-bold uppercase tracking-[4px] text-red-600">
            Our Collection
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Featured Cars
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Explore our carefully selected vehicles and find the perfect car
            for your lifestyle.
          </p>

        </div>


        {/* Cars Grid */}
        <div className="grid gap-10 md:grid-cols-2">


          {/* ================= CAR 1 ================= */}
          <div className="group overflow-hidden rounded-2xl bg-white shadow-xl transition duration-500 hover:-translate-y-2 hover:shadow-2xl">

            {/* Image */}
            <div className="relative overflow-hidden">

              <Image
                src="/1.jpg"
                alt="Luxury Sedan"
                width={1000}
                height={650}
                className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-110 sm:h-[350px]"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

              {/* Tag */}
              <div className="absolute left-5 top-5 rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white shadow-lg">
                Featured
              </div>

              {/* Car Name on Image */}
              <div className="absolute bottom-5 left-5 text-white">

                <p className="text-sm uppercase tracking-widest text-gray-300">
                  Premium Collection
                </p>

                <h3 className="mt-1 text-3xl font-bold">
                  Luxury Sedan
                </h3>

              </div>

            </div>


            {/* Content */}
            <div className="p-7">

              <div className="flex items-center justify-between">

                <h3 className="text-2xl font-bold text-gray-900">
                  Luxury Sedan
                </h3>

                <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-bold text-red-600">
                  Premium
                </span>

              </div>

              <p className="mt-4 leading-7 text-gray-600">
                Modern design, powerful engine and a comfortable interior
                designed for an exceptional driving experience.
              </p>

              {/* Features */}
              <div className="mt-6 grid grid-cols-3 gap-3 border-y border-gray-200 py-5 text-center">

                <div>
                  <p className="text-sm font-bold text-gray-900">
                    Automatic
                  </p>
                  <p className="text-xs text-gray-500">
                    Transmission
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-gray-900">
                    Petrol
                  </p>
                  <p className="text-xs text-gray-500">
                    Fuel Type
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-gray-900">
                    Luxury
                  </p>
                  <p className="text-xs text-gray-500">
                    Interior
                  </p>
                </div>

              </div>

              {/* Button */}
              <Link
                href="/contact"
                className="mt-6 block rounded-lg bg-black px-6 py-3 text-center font-bold text-white transition duration-300 hover:bg-red-600"
              >
                Get Details →
              </Link>

            </div>

          </div>


          {/* ================= CAR 2 ================= */}
          <div className="group overflow-hidden rounded-2xl bg-white shadow-xl transition duration-500 hover:-translate-y-2 hover:shadow-2xl">

            {/* Image */}
            <div className="relative overflow-hidden">

              <Image
                src="/2.jpg"
                alt="Premium SUV"
                width={1000}
                height={650}
                className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-110 sm:h-[350px]"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

              {/* Tag */}
              <div className="absolute left-5 top-5 rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white shadow-lg">
                New Arrival
              </div>

              {/* Car Name */}
              <div className="absolute bottom-5 left-5 text-white">

                <p className="text-sm uppercase tracking-widest text-gray-300">
                  Premium Collection
                </p>

                <h3 className="mt-1 text-3xl font-bold">
                  Premium SUV
                </h3>

              </div>

            </div>


            {/* Content */}
            <div className="p-7">

              <div className="flex items-center justify-between">

                <h3 className="text-2xl font-bold text-gray-900">
                  Premium SUV
                </h3>

                <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-bold text-red-600">
                  New
                </span>

              </div>

              <p className="mt-4 leading-7 text-gray-600">
                Powerful performance, premium interior and modern technology
                for a comfortable and confident driving experience.
              </p>

              {/* Features */}
              <div className="mt-6 grid grid-cols-3 gap-3 border-y border-gray-200 py-5 text-center">

                <div>
                  <p className="text-sm font-bold text-gray-900">
                    Automatic
                  </p>
                  <p className="text-xs text-gray-500">
                    Transmission
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-gray-900">
                    Petrol
                  </p>
                  <p className="text-xs text-gray-500">
                    Fuel Type
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-gray-900">
                    4x4
                  </p>
                  <p className="text-xs text-gray-500">
                    Drive
                  </p>
                </div>

              </div>

              {/* Button */}
              <Link
                href="/contact"
                className="mt-6 block rounded-lg bg-black px-6 py-3 text-center font-bold text-white transition duration-300 hover:bg-red-600"
              >
                Get Details →
              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* ================= CTA SECTION ================= */}
      <section className="bg-black px-6 py-20 text-center text-white">

        <p className="text-sm font-bold uppercase tracking-[4px] text-red-500">
          Find Your Dream Car
        </p>

        <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
          Ready to Drive Your Dream Car?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-gray-400">
          Contact Farhan Autos today and let us help you find the perfect
          vehicle for your needs.
        </p>

        <Link
          href="/contact"
          className="mt-8 inline-block rounded-lg bg-red-600 px-8 py-4 font-bold transition duration-300 hover:scale-105 hover:bg-red-700"
        >
          Contact Farhan Autos
        </Link>

      </section>

    </div>
  );
};

export default Home;