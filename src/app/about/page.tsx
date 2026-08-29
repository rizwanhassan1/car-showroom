const About = () => {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">

      <div className="rounded-2xl bg-white p-8 shadow-lg md:p-12">

        <h1 className="text-center text-4xl font-bold">
          About <span className="text-red-600">Farhan Autos</span>
        </h1>

        <p className="mt-8 text-lg leading-8 text-gray-600">
          AutoDrive is a trusted car showroom dedicated to providing
          high-quality vehicles to our customers. We offer a wide range
          of modern, comfortable and reliable cars.
        </p>

        <p className="mt-5 text-lg leading-8 text-gray-600">
          Our goal is to make the car buying experience simple,
          transparent and convenient. Customer satisfaction is our
          first priority.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">

          <div className="rounded-xl bg-gray-100 p-6 text-center">
            <h2 className="text-2xl font-bold">Quality</h2>
            <p className="mt-2 text-gray-600">
              Quality vehicles
            </p>
          </div>

          <div className="rounded-xl bg-gray-100 p-6 text-center">
            <h2 className="text-2xl font-bold">Trust</h2>
            <p className="mt-2 text-gray-600">
              Trusted service
            </p>
          </div>

          <div className="rounded-xl bg-gray-100 p-6 text-center">
            <h2 className="text-2xl font-bold">Support</h2>
            <p className="mt-2 text-gray-600">
              Customer support
            </p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default About;

