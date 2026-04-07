import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <nav className="container mx-auto flex justify-between items-center px-6 md:px-12 lg:px-24 py-5">
        {/* Logo/Title */}
        <Link href="/" className="text-xl md:text-2xl font-bold text-white hover:text-blue-400 transition">
          My Portfolio
        </Link>

        {/* Navigation Links */}
        <div className="flex gap-6 md:gap-10">
          <Link 
            href="/" 
            className="text-gray-300 hover:text-blue-400 transition duration-300 text-sm md:text-base"
          >
            Home
          </Link>
          <Link 
            href="/about" 
            className="text-gray-300 hover:text-blue-400 transition duration-300 text-sm md:text-base"
          >
            About
          </Link>
          <Link 
            href="/projects" 
            className="text-gray-300 hover:text-blue-400 transition duration-300 text-sm md:text-base"
          >
            Projects
          </Link>
          <Link 
            href="/contact" 
            className="text-gray-300 hover:text-blue-400 transition duration-300 text-sm md:text-base"
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
