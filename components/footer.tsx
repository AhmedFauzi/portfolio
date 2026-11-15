import Link from 'next/link';


export function Footer() {
  return (
    <div id="footer">
      <footer className="w-full bg-[#F5F5F5] py-12 px-4 md:px-6 lg:px-8 border-t border-gray-200">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* 1. Me */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">Me</h3>
              <div className="h-1 w-10 bg-[#343434] rounded"></div>
              <p className="text-gray-600 max-w-xs text-sm leading-relaxed">
                I’m thrilled to be able to showcase some of my work as of latest. I hope you enjoy it as much as I enjoyed creating it.
              </p>
              <div className="flex space-x-4 pt-1">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/ahmed-bahobeshi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-black transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 24 24"
                    height="20"
                    width="20"
                  >
                    <path d="M18.44,3.06H5.56a2.507,2.507,0,0,0-2.5,2.5V18.44a2.507,2.507,0,0,0,2.5,2.5H18.44a2.5,2.5,0,0,0,2.5-2.5V5.56A2.5,2.5,0,0,0,18.44,3.06Zm1.5,15.38a1.511,1.511,0,0,1-1.5,1.5H5.56a1.511,1.511,0,0,1-1.5-1.5V5.56a1.511,1.511,0,0,1,1.5-1.5H18.44a1.511,1.511,0,0,1,1.5,1.5Z"></path>
                    <path d="M6.376,10.748a1,1,0,1,1,2,0v6.5h0a1,1,0,0,1-2,0Z"></path>
                    <circle cx="7.376" cy="6.744" r="1"></circle>
                    <path d="M17.62,13.37v3.88a1,1,0,1,1-2,0V13.37a1.615,1.615,0,1,0-3.23,0v3.88a1,1,0,0,1-2,0v-6.5a1.016,1.016,0,0,1,1-1,.94.94,0,0,1,.84.47,3.609,3.609,0,0,1,5.39,3.15Z"></path>
                  </svg>
                </a>
                {/* GitHub */}
                <a
                  href="https://github.com/ahmedfauzi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-black transition-colors"
                  aria-label="GitHub"
                >
                  <svg
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    height="20"
                    width="20"
                  >
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>
              </div>
            </div>

            {/* 2. Quick Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">Quick Links</h3>
              <div className="h-1 w-10 bg-[#343434] rounded"></div>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link className="text-gray-600 hover:text-black transition-colors" href="/#home">
                    Home
                  </Link>
                </li>
                <li>
                  <Link className="text-gray-600 hover:text-black transition-colors" href="/#about">
                    About
                  </Link>
                </li>
                <li>
                  <Link className="text-gray-600 hover:text-black transition-colors" href="/#stack">
                    Stack
                  </Link>
                </li>
                <li>
                  <Link className="text-gray-600 hover:text-black transition-colors" href="/#projects">
                    Projects
                  </Link>
                </li>
              </ul>
            </div>

            {/* 3. Services */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">Services</h3>
              <div className="h-1 w-10 bg-[#343434] rounded"></div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="hover:text-black transition-colors cursor-pointer">Web Development</li>
                <li className="hover:text-black transition-colors cursor-pointer">SEO Optimization</li>
                <li className="hover:text-black transition-colors cursor-pointer">UI/UX Design</li>
                <li className="hover:text-black transition-colors cursor-pointer">Digital Marketing</li>
                <li className="hover:text-black transition-colors cursor-pointer">Cloud Architecture</li>
                <li className="hover:text-black transition-colors cursor-pointer">Team Lead</li>
              </ul>
            </div>

            {/* 4. Contact Me */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">Contact Me</h3>
              <div className="h-1 w-10 bg-[#343434] rounded"></div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start space-x-3">
                  <svg
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[#343434] mt-0.5 flex-shrink-0"
                    height="18"
                    width="18"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <span className="text-gray-600">Stockholm, Sweden</span>
                </li>
                <li className="flex items-center space-x-3">
                  <svg
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[#343434] flex-shrink-0"
                    height="18"
                    width="18"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <a href="tel:+46739331988" className="text-gray-600 hover:text-black transition-colors font-medium">
                    +46739331988
                  </a>
                </li>
                <li className="flex items-center space-x-3">
                  <svg
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[#343434] flex-shrink-0"
                    height="18"
                    width="18"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  <a href="mailto:ahmed.bahobeshi@hotmail.com" className="text-gray-600 hover:text-black transition-colors">
                    ahmed.bahobeshi@hotmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="h-px w-full bg-gray-300 my-8"></div>

          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
            <p>©2026 AHMED BAHOBESHI. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0 items-center">
              <a
                href="https://github.com/ahmedfauzi"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black transition-colors"
              >
                Follow Me On Github
              </a>
              <span className="text-gray-600 flex items-center gap-1 font-medium">
                Have a nice day! <span className="text-red-500 inline-block">❤️</span>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
