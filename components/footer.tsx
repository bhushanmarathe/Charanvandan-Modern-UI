export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-orange-400">CharanVandan</h2>

            <p className="mt-2 text-gray-400 max-w-md">
              Empowering communities through compassion, collective giving, and
              meaningful social impact.
            </p>
          </div>

          <div className="flex gap-6 text-gray-400">
            <a href="#about" className="hover:text-orange-400 transition">
              About
            </a>

            <a href="#campaigns" className="hover:text-orange-400 transition">
              Campaigns
            </a>

            <a href="#impact" className="hover:text-orange-400 transition">
              Impact
            </a>

            <a href="#contact" className="hover:text-orange-400 transition">
              Contact
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500 text-sm">
          © 2026 CharanVandan. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
