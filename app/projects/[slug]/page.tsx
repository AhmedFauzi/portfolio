import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const projects = [
  {
    slug: 'chas-marketplace',
    title: 'Chas Marketplace',
    client: 'E-Commerce',
    year: '2025',
    tags: 'Next.js · Medusa js · PostgreSQL · Stripe · Tailwind',
    image: '/projects/chas-marketplace.jpg',
    desc: 'Online store with cart, checkout and admin dashboard. Built with modern headless commerce architecture and seamless payment flows.',
  },
  {
    slug: 'taskboard',
    title: 'TaskBoard',
    client: 'Productivity',
    year: '2025',
    tags: 'React · Node js · MongoDB · Docker',
    image: '/projects/taskboard.jpg',
    desc: 'Kanban board with drag and drop, teams and live updates. Designed for agile teams needing fast, frictionless task management.',
  },
  {
    slug: 'stocksense',
    title: 'StockSense',
    client: 'Logistics',
    year: '2024',
    tags: 'Next.js · Supabase · PostgreSQL · Tailwind',
    image: '/projects/stocksense.jpg',
    desc: 'Warehouse inventory tracker with stock alerts and barcode scanning. Streamlines real-time auditing and logistics workflows.',
  },
  {
    slug: 'blogcms',
    title: 'BlogCMS',
    client: 'Editorial',
    year: '2024',
    tags: 'Next.js · Sanity · Vercel',
    image: '/projects/blogcms.jpg',
    desc: 'Multi-author blog with a visual editor and scheduled publishing. Built for publishing teams needing fast content production.',
  },
  {
    slug: 'chatroom',
    title: 'ChatRoom',
    client: 'Real-time',
    year: '2024',
    tags: 'Vue js · Firebase · Tailwind',
    image: '/projects/chatroom.jpg',
    desc: 'Real-time chat app with rooms, typing indicators and Google login. Instant messaging with stateful synchronization.',
  },
];

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const p = projects.find((x) => x.slug === params.slug);
  return { title: p?.title ?? 'Project' };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) notFound();

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl text-[#343434]">
      <header className="mb-10 space-y-3">
        <span className="text-xs font-mono tracking-widest text-[#343434]/60 uppercase">
          {p.year} · {p.client}
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">{p.title}</h1>
        <p className="text-lg text-[#343434]/80 font-normal">{p.desc}</p>
      </header>

      <figure className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-2xl mb-12">
        <Image src={p.image} alt={`${p.title} preview`} fill className="object-cover" priority />
      </figure>

      <article className="space-y-6">
        <div>
          <span className="text-xs font-mono tracking-widest text-[#343434]/60 uppercase block mb-1">
            Technologies Used
          </span>
          <p className="font-mono text-sm">{p.tags}</p>
        </div>

        <div className="pt-6">
          <Link
            className="inline-flex items-center gap-2 text-sm font-medium hover:opacity-70 transition-opacity"
            href="/#projects"
          >
            ← Back to all projects
          </Link>
        </div>
      </article>
    </div>
  );
}
