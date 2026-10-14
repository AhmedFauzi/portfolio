'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

function Logo() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-gray-500 hover:text-black transition-colors duration-300"
    >
      <path
        d="M16 2L16 12M16 20L16 30"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M2 16L12 16M20 16L30 16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M6 6L12 12M20 12L26 6M6 26L12 20M20 20L26 26"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const transition = { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const };

  const menuVariants = {
    open: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
    closed: {
      transition: {
        staggerChildren: 0.08,
        staggerDirection: -1,
      },
    },
  };

  const itemVariants = {
    open: {
      y: 0,
      opacity: 1,
      transition: {
        y: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const },
        opacity: { duration: 0.3 },
      },
    },
    closed: {
      y: 20,
      opacity: 0,
      transition: {
        y: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const },
        opacity: { duration: 0.3 },
      },
    },
  };

  const navLinks = [
    { name: 'about', href: '/#about' },
    { name: 'stack', href: '/#stack' },
    { name: 'projects', href: '/#projects' },
  ];

  return (
    <nav className="relative bg-[#F5F5F5] w-full z-50">
      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center h-20 px-8 bg-[#F5F5F5]">
        <Link href="/#home" aria-label="Home">
          <Logo />
        </Link>
        <div className="flex space-x-12 ml-auto">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-black text-xl hover:opacity-70 transition-opacity"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile Navigation Bar */}
      <div className="flex md:hidden items-center justify-between h-20 px-6 bg-[#F5F5F5]">
        <Link href="/#home" aria-label="Home">
          <Logo />
        </Link>
        <button
          onClick={toggleMenu}
          className="flex flex-col justify-center items-center w-8 h-8 relative z-50"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={isOpen ? { rotate: 45, y: 6, width: '24px' } : { rotate: 0, y: 0, width: '24px' }}
            transition={transition}
            className="h-0.5 bg-black absolute origin-center"
          />
          <motion.span
            animate={isOpen ? { rotate: -45, y: 6, width: '24px' } : { rotate: 0, y: 10, width: '24px' }}
            transition={transition}
            className="h-0.5 bg-black absolute origin-center"
          />
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { delay: 0.3, duration: 0.3 } }}
            className="fixed inset-0 bg-[#e0e0e0] z-40 flex flex-col items-center justify-center md:hidden"
          >
            <motion.div
              className="flex flex-col items-center space-y-12"
              initial="closed"
              animate="open"
              exit="closed"
              variants={menuVariants}
            >
              {[
                { name: 'about', href: '/#about' },
                { name: 'stack', href: '/#stack' },
                { name: 'projects', href: '/#projects' },
                { name: 'contact me', href: '/#footer' },
              ].map((item) => (
                <motion.div key={item.name} variants={itemVariants}>
                  <Link
                    href={item.href}
                    onClick={toggleMenu}
                    className="text-black text-3xl font-light hover:opacity-70 transition-opacity"
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
