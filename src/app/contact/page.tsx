
const Contact = () => {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">

      <h1 className="text-center text-4xl font-bold">
        Contact <span className="text-red-600">Us</span>
      </h1>

      <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600">
        Contact us for car details, prices and booking information.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">

        {/* WhatsApp */}
        <a
          href="https://wa.me/923458678491"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl bg-white p-8 text-center shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="text-5xl">💬</div>

          <h2 className="mt-4 text-2xl font-bold">
            WhatsApp
          </h2>

          <p className="mt-2 text-gray-600">
            Chat with us on WhatsApp
          </p>

          <p className="mt-4 font-semibold text-green-600">
            +92 345 8678491
          </p>
        </a>

        {/* Email */}
        <a
          href="mailto:farhanhaider8678491@gmail.com"
          className="rounded-2xl bg-white p-8 text-center shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="text-5xl">✉️</div>

          <h2 className="mt-4 text-2xl font-bold">
            Email
          </h2>

          <p className="mt-2 text-gray-600">
            Send us an email
          </p>

          <p className="mt-4 font-semibold text-blue-600">
            farhanhaider8678491@gmail.com
          </p>
        </a>

      </div>

    </section>
  );
};

export default Contact;
