import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand / About */}
        <div>
          <h3 className="text-lg font-bold text-white mb-2">PowerGym</h3>
          <p className="text-sm">
            Empowering you to become stronger, healthier and happier. Join our
            community for professional coaching and results-driven programs.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-white mb-2">Quick Links</h4>
          <ul className="text-sm space-y-2">
            <li>
              <a href="/" className="hover:text-white">
                Home
              </a>
            </li>
            <li>
              <a href="/programs" className="hover:text-white">
                Programs
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-white">
                About
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-white">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h4 className="font-semibold text-white mb-2">Contact</h4>
          <p className="text-sm">📍 123 Fitness Ave, shaheen enclave lahore road sargodha</p>
          <p className="text-sm">📞 +923008600910</p>
          <p className="text-sm">✉️ noumanuos@gmail.com</p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            {/* Facebook */}
            <a href="#" aria-label="Facebook" className="hover:text-white">
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07C1.86 17.06 5.86 21.14 10.61 21.95v-7.06H8.07v-2.82h2.54V9.41c0-2.5 1.5-3.88 3.78-3.88 1.1 0 2.25.2 2.25.2v2.47h-1.27c-1.25 0-1.64.78-1.64 1.57v1.89h2.8l-.45 2.82h-2.35v7.06c4.75-.81 8.75-4.89 8.75-9.88z" />
              </svg>
            </a>

            {/* Instagram */}
            <a href="#" aria-label="Instagram" className="hover:text-white">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  ry="5"
                  strokeWidth="1.5"
                />
                <path
                  d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"
                  strokeWidth="1.5"
                />
                <path
                  d="M17.5 6.5h.01"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            {/* Twitter */}
            <a href="#" aria-label="Twitter" className="hover:text-white">
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M22 5.92c-.63.28-1.3.47-2 .56.72-.43 1.27-1.11 1.53-1.92-.67.4-1.42.69-2.22.84C18.7 4.2 17.4 3.6 16 3.6c-2.33 0-4.22 1.9-4.22 4.24 0 .33.04.65.11.95-3.51-.18-6.63-1.88-8.72-4.48-.36.63-.57 1.36-.57 2.14 0 1.48.75 2.78 1.89 3.54-.56-.02-1.09-.17-1.55-.43v.04c0 2.05 1.44 3.76 3.35 4.15-.35.09-.72.14-1.1.14-.27 0-.53-.03-.79-.08.53 1.66 2.06 2.86 3.88 2.89-1.42 1.12-3.2 1.8-5.15 1.8-.33 0-.66-.02-.98-.06 1.84 1.2 4.02 1.9 6.37 1.9 7.64 0 11.82-6.35 11.82-11.86v-.54c.82-.6 1.53-1.36 2.09-2.23-.76.34-1.58.57-2.43.67z" />
              </svg>
            </a>

            {/* YouTube */}
            <a href="#" aria-label="YouTube" className="hover:text-white">
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M23.5 6.2a3 3 0 00-2.12-2.12C19.7 3.5 12 3.5 12 3.5s-7.7 0-9.38.58A3 3 0 00.5 6.2 31.85 31.85 0 000 12a31.85 31.85 0 00.5 5.8 3 3 0 002.12 2.12C4.3 20.5 12 20.5 12 20.5s7.7 0 9.38-.58a3 3 0 002.12-2.12A31.85 31.85 0 0024 12a31.85 31.85 0 00-.5-5.8zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="border-t border-gray-800 py-4">
        <p className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} PowerGym. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
