
import Link from "next/link";

const Header = () => {
  return (
    <header className="bg-black text-white shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold">
          Farhan <span className="text-red-500">Autos</span>
        </Link>

        {/* Navbar */}
        <nav className="flex gap-6">
          <Link
            href="/"
            className="transition hover:text-red-500"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="transition hover:text-red-500"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="transition hover:text-red-500"
          >
            Contact
          </Link>
        </nav>

      </div>
    </header>
  );
};

export default Header;
