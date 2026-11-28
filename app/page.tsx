'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Preloader } from '@/components/preloader';
import Link from 'next/link';
import { publicPath } from '@/lib/public-path';

interface StackItem {
  name: string;
  color: string;
}

const stacks: StackItem[] = [
  { name: 'Tailwind', color: '#06B6D4' },
  { name: 'React', color: '#61DAFB' },
  { name: 'Git', color: '#F05032' },
  { name: 'VS Code', color: '#007ACC' },
  { name: 'Vue js', color: '#42B883' },
  { name: 'Angular', color: '#DD0031' },
  { name: 'NPM', color: '#CB3837' },
  { name: 'Node js', color: '#5FA04E' },
  { name: 'Playwright', color: '#2EAD33' },
  { name: 'Medusa js', color: '#9333EA' },
  { name: 'Firebase', color: '#F59E0B' },
  { name: 'Supabase', color: '#3ECF8E' },
  { name: 'Payload', color: '#111827' },
  { name: 'Strapi', color: '#4945FF' },
  { name: 'PostgreSQL', color: '#336791' },
  { name: 'MongoDB', color: '#47A248' },
  { name: 'Kubernetes', color: '#326CE5' },
  { name: 'Docker', color: '#2496ED' },
  { name: 'AWS', color: '#FF9900' },
  { name: 'Sanity', color: '#F03E2F' },
  { name: 'Vercel', color: '#000000' },
  { name: 'Cyber Security', color: '#10B981' },
];

function StackChip({ name, color }: StackItem) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <span
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        borderColor: isHovered ? color : 'rgba(52, 52, 52, 0.2)',
        color: isHovered ? color : 'rgba(52, 52, 52, 0.85)',
        backgroundColor: isHovered ? `${color}14` : 'rgba(255, 255, 255, 0.55)',
        boxShadow: isHovered ? `0 0 14px ${color}30` : 'none',
      }}
      className="px-3.5 py-1.5 rounded-full border text-xs sm:text-sm font-mono transition-all duration-200 cursor-default select-none flex items-center gap-2"
    >
      <span
        style={{
          backgroundColor: isHovered ? color : 'rgba(52, 52, 52, 0.35)',
        }}
        className="w-1.5 h-1.5 rounded-full transition-colors duration-200"
      />
      {name}
    </span>
  );
}

export default function Home() {
  // Typewriter effect state for Stack section headline
  const fullText = "I'M AHMED BAHOBESHI\nBASED IN STOCKHOLM.";
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 60);

    return () => clearInterval(interval);
  }, []);

  const projects = [
    {
      slug: 'chas-marketplace',
      title: 'Chas Marketplace',
      subtitle: 'Online store with cart, checkout and admin dashboard.',
      badge: 'Live',
      image: '/projects/chas-marketplace.jpg',
      stack: ['Next.js', 'Medusa js', 'PostgreSQL', 'Stripe', 'Tailwind'],
    },
    {
      slug: 'taskboard',
      title: 'TaskBoard',
      subtitle: 'Kanban board with drag and drop, teams and live updates.',
      badge: 'Live',
      image: '/projects/taskboard.jpg',
      stack: ['React', 'Node js', 'MongoDB', 'Docker'],
    },
    {
      slug: 'stocksense',
      title: 'StockSense',
      subtitle: 'Warehouse inventory tracker with stock alerts and barcode scanning.',
      badge: 'Live',
      image: '/projects/stocksense.jpg',
      stack: ['Next.js', 'Supabase', 'PostgreSQL', 'Tailwind'],
    },
    {
      slug: 'blogcms',
      title: 'BlogCMS',
      subtitle: 'Multi-author blog with a visual editor and scheduled publishing.',
      badge: 'Live',
      image: '/projects/blogcms.jpg',
      stack: ['Next.js', 'Sanity', 'Vercel'],
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F5] text-[#343434]">
      {/* MINIMAL SPINNER LOADER */}
      <Preloader />

      {/* 0. NAVIGATION */}
      {/* 1. HERO SECTION (#home) */}
      <section id="home" className="w-full min-h-screen flex flex-col bg-[#F5F5F5]">
        <div className="w-full flex-grow min-h-[78vh] flex items-center justify-center bg-[#F5F5F5]">
          <div className="container px-4 md:px-6">
            <motion.div
              className="flex flex-col items-center justify-center space-y-4 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] as const }}
            >
              <div className="space-y-3">
                <h1 className="text-5xl font-semibold tracking-wide sm:text-6xl md:text-7xl lg:text-8xl mb-4 text-[#343434]">
                  AHMED BAHOBESHI
                </h1>
                <p className="mx-auto max-w-[700px] text-[#343434]/80 md:text-xl tracking-wide font-normal">
                  Full-stack problem solver driven by creativity and attention to detail
                </p>
              </div>

              <div className="pt-4">
                <a href="#footer" className="inline-flex items-center justify-center h-11 px-8 rounded-full bg-[#343434] text-white hover:bg-[#343434]/90 relative overflow-hidden group transition-all">
                    <span className="relative z-10 text-sm font-medium">Contact Me</span>
                    <span className="absolute inset-0 bg-white/10 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Hero Bottom Bar */}
        <section className="w-full py-8 px-4 sm:px-8 bg-[#F5F5F5] text-[#343434] flex justify-between items-center h-[15vh]">
          <div className="ml-0 sm:ml-8">
            <p className="text-xs sm:text-sm font-medium tracking-wide">Full-Stack</p>
          </div>
          <div className="mr-0 sm:mr-8">
            <p className="text-xs sm:text-sm font-medium tracking-wide">Developer</p>
          </div>
        </section>
      </section>

      {/* 2. ABOUT SECTION (#about) - AESTHETIC BENTO GRID */}
      <section id="about" className="w-full min-h-screen bg-[#343434] flex items-center justify-center py-12 sm:py-16 md:py-20">
        {/* Mobile Layout */}
        <div className="sm:hidden flex flex-col w-full max-w-sm mx-4 gap-3">
          <div className="relative h-48 rounded-lg overflow-hidden">
            <Image
              src={publicPath('/assets/aesth1.jpg')}
              alt="Aesthetic 1"
              fill
              className="object-cover brightness-90"
              sizes="90vw"
              priority
            />
          </div>
          <div className="relative h-32 rounded-lg overflow-hidden">
            <Image
              src={publicPath('/assets/aesth5.jpg')}
              alt="Aesthetic 5"
              fill
              className="object-cover"
              sizes="90vw"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative h-24 rounded-lg overflow-hidden">
              <Image
                src={publicPath('/assets/aesth2.jpg')}
                alt="Aesthetic 2"
                fill
                className="object-cover"
                sizes="45vw"
              />
            </div>
            <div className="relative h-24 rounded-lg overflow-hidden">
              <Image
                src={publicPath('/assets/aesth4.jpg')}
                alt="Aesthetic 4"
                fill
                className="object-cover"
                sizes="45vw"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="relative h-20 rounded-lg overflow-hidden">
              <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
                <source src={publicPath('/assets/aesth3.mov')} type="video/quicktime" />
              </video>
            </div>
            <div className="relative h-20 rounded-lg overflow-hidden">
              <Image
                src={publicPath('/assets/aesth6.jpg')}
                alt="Aesthetic 6"
                fill
                className="object-cover"
                sizes="30vw"
              />
            </div>
            <div className="relative h-20 rounded-lg overflow-hidden">
              <Image
                src={publicPath('/assets/aesth7.jpg')}
                alt="Aesthetic 7"
                fill
                className="object-cover"
                sizes="30vw"
              />
            </div>
          </div>
        </div>

        {/* Desktop 7x7 Bento Grid */}
        <div className="hidden sm:grid grid-cols-7 grid-rows-7 w-full max-w-[80rem] h-[40rem] sm:h-[50rem] md:h-[55rem] lg:h-[60rem] p-4 sm:p-6 md:p-8 gap-2 sm:gap-3 mx-4 sm:mx-6 lg:mx-8">
          {/* Cell 1: Col 1-3, Row 1-5 */}
          <div className="relative min-h-[50px] col-span-3 row-span-5 rounded-lg sm:rounded-xl overflow-hidden group">
            <Image
              src={publicPath('/assets/aesth1.jpg')}
              alt="Aesthetic 1"
              fill
              className="object-cover brightness-90 group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 40vw, 30vw"
              priority
            />
          </div>

          {/* Cell 2: Col 4-5, Row 1-2 */}
          <div className="relative min-h-[50px] col-span-2 row-span-2 col-start-4 row-start-1 rounded-lg sm:rounded-xl overflow-hidden group">
            <Image
              src={publicPath('/assets/aesth2.jpg')}
              alt="Aesthetic 2"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 40vw, (max-width: 1024px) 30vw, 25vw"
            />
          </div>

          {/* Cell 3: Col 6-7, Row 1-3 (Video) */}
          <div className="relative min-h-[50px] col-span-2 row-span-3 col-start-6 row-start-1 rounded-lg sm:rounded-xl overflow-hidden">
            <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
              <source src={publicPath('/assets/aesth3.mov')} type="video/quicktime" />
            </video>
          </div>

          {/* Cell 4: Col 6-7, Row 4-5 */}
          <div className="relative min-h-[50px] col-span-2 row-span-2 col-start-6 row-start-4 rounded-lg sm:rounded-xl overflow-hidden group">
            <Image
              src={publicPath('/assets/aesth4.jpg')}
              alt="Aesthetic 4"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 40vw, (max-width: 1024px) 30vw, 25vw"
            />
          </div>

          {/* Cell 5: Col 4-5, Row 3-5 */}
          <div className="relative min-h-[50px] col-span-2 row-span-3 col-start-4 row-start-3 rounded-lg sm:rounded-xl overflow-hidden group">
            <Image
              src={publicPath('/assets/aesth5.jpg')}
              alt="Aesthetic 5"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 40vw, (max-width: 1024px) 30vw, 25vw"
            />
          </div>

          {/* Cell 6: Col 4-7, Row 6-7 */}
          <div className="relative min-h-[50px] col-span-4 row-span-2 col-start-4 row-start-6 rounded-lg sm:rounded-xl overflow-hidden group">
            <Image
              src={publicPath('/assets/aesth6.jpg')}
              alt="Aesthetic 6"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 60vw, (max-width: 1024px) 50vw, 40vw"
            />
          </div>

          {/* Cell 7: Col 1-3, Row 6-7 */}
          <div className="relative min-h-[50px] col-span-3 row-span-2 row-start-6 rounded-lg sm:rounded-xl overflow-hidden group">
            <Image
              src={publicPath('/assets/aesth7.jpg')}
              alt="Aesthetic 7"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 40vw, 30vw"
            />
          </div>
        </div>
      </section>

      {/* 3. STACK & EXPERIENCE SECTION (#stack) */}
      <section id="stack" className="w-full min-h-screen flex-grow bg-[#F5F5F5]">
        <div className="min-h-screen text-[#343434] pb-12 md:pb-16 lg:pb-24 xl:pb-32">
          {/* Headline with Typewriter Effect */}
          <section className="container mx-auto px-4 py-12 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight relative whitespace-pre-line tracking-tight">
                {displayedText}
                <span className="inline-block w-[3px] h-[0.7em] bg-[#343434] ml-[2px] align-middle animate-pulse"></span>
              </h1>
              <p className="text-sm md:hidden max-w-xs text-[#343434]/80">
                I utilize responsive design techniques to ensure a consistent experience across all devices.
              </p>
            </div>
            <div className="flex items-end justify-end">
              <p className="text-sm md:text-base max-w-xs hidden md:block text-[#343434]/80">
                I design and develop responsive interfaces that work seamlessly across all devices.
              </p>
            </div>
          </section>

          {/* Tech Stack & Experience Content */}
          <div className="container mx-auto px-4 pt-6 md:py-10 space-y-16 md:space-y-32">
            {/* Tech Stack */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-3 hidden md:flex items-start justify-center md:justify-start">
                <div className="flex space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#343434]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#343434] opacity-40"></div>
                </div>
              </div>
              <div className="md:col-span-9 space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight">TECH STACK</h2>
                <p className="text-sm md:text-base opacity-80 max-w-2xl leading-relaxed">
                  I specialize in modern full-stack development, cloud architecture, and security, building scalable, high-performance web products.
                </p>

                {/* Stacks with interactive brand hover colors */}
                <div className="flex flex-wrap gap-2.5 pt-3">
                  {stacks.map((stack) => (
                    <StackChip key={stack.name} name={stack.name} color={stack.color} />
                  ))}
                </div>
              </div>
            </div>

            {/* Experience */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-3 hidden md:flex items-start justify-center md:justify-start">
                <div className="flex space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#343434] opacity-40"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#343434]"></div>
                </div>
              </div>
              <div className="md:col-span-9 pb-[6rem] md:pb-0 space-y-8">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight">EXPERIENCE</h2>

                <div>
                  <h3 className="text-xl md:text-xl font-semibold">Independent Developer</h3>
                  <p className="text-sm md:text-base opacity-80 max-w-2xl mt-3 leading-relaxed">
                    Building thoughtful digital products and web applications from interface to database. Partnering with teams from initial concept and UI design through production deployment, ensuring clear architecture and performance.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl md:text-xl font-semibold">North / South Studio – Frontend Engineer</h3>
                  <p className="text-sm md:text-base opacity-80 max-w-2xl mt-3 leading-relaxed">
                    Crafted editorial and commerce web applications from design handoff through launch. Built reusable React component libraries, optimized rendering pipelines, and integrated robust third-party APIs.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl md:text-xl font-semibold">Computer Science – Stockholm</h3>
                  <p className="text-sm md:text-base opacity-80 max-w-2xl mt-3 leading-relaxed">
                    Rigorous foundation in computer science, software design patterns, distributed web systems, and modern software engineering practices.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROJECTS SECTION (#projects) */}
      <section id="projects" className="w-full min-h-screen bg-[#343434] flex items-center justify-center py-16 sm:py-20 md:py-28">
        <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-14 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#F5F5F5] mb-3 sm:mb-4 px-4">
              Featured Projects
            </h2>
            <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-4">
              A collection of projects I’ve worked on, from web applications to creative experiments.
            </p>
          </div>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:gap-10">
            {projects.map((project) => (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                {/* Project Square Card with Unsplash Image */}
                <div className="relative aspect-square overflow-hidden rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 bg-[#252525]">
                  {/* Background Image */}
                  <Image
                    src={publicPath(project.image)}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />

                  {/* Dark gradient overlay for typography readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20 group-hover:via-black/35 transition-colors duration-300" />

                  {/* Card Content */}
                  <div className="relative z-10 h-full p-5 sm:p-7 md:p-8 flex flex-col justify-between">
                    {/* Top Badge */}
                    <div className="flex justify-end">
                      <span className="rounded-full bg-black/40 backdrop-blur-md px-3 py-1 text-xs sm:text-sm font-medium text-white border border-white/20 shadow-sm">
                        {project.badge}
                      </span>
                    </div>

                    {/* Bottom Title & Subtitle */}
                    <div className="space-y-2 pr-12">
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base text-white/80 line-clamp-2 leading-relaxed">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Hover Arrow Icon */}
                    <div className="absolute bottom-5 right-5 sm:bottom-7 sm:right-7 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M7 17L17 7M17 7H7M17 7V17"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-transparent px-2.5 sm:px-3 py-1 text-xs sm:text-sm text-[#F5F5F5]/60 border border-[#F5F5F5]/15 hover:text-white hover:border-[#F5F5F5]/40 transition-colors duration-200 cursor-default select-none font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
