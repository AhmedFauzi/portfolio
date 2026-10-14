import Image from 'next/image';
import Link from 'next/link';

export const metadata = { title: 'Projects' };

const projects = [
  {
    slug: 'chas-marketplace',
    title: 'Chas Marketplace',
    client: 'E-Commerce',
    year: '2025',
    tags: 'NEXT.JS · MEDUSA · STRIPE',
    image: '/projects/chas-marketplace.jpg',
    summary: 'Online store with cart, checkout and admin dashboard.',
  },
  {
    slug: 'taskboard',
    title: 'TaskBoard',
    client: 'Productivity',
    year: '2025',
    tags: 'REACT · NODE · DOCKER',
    image: '/projects/taskboard.jpg',
    summary: 'Kanban board with drag and drop, teams and live updates.',
  },
  {
    slug: 'stocksense',
    title: 'StockSense',
    client: 'Logistics',
    year: '2024',
    tags: 'NEXT.JS · SUPABASE · POSTGRES',
    image: '/projects/stocksense.jpg',
    summary: 'Warehouse inventory tracker with stock alerts and barcode scanning.',
  },
  {
    slug: 'blogcms',
    title: 'BlogCMS',
    client: 'Editorial',
    year: '2024',
    tags: 'NEXT.JS · SANITY · VERCEL',
    image: '/projects/blogcms.jpg',
    summary: 'Multi-author blog with a visual editor and scheduled publishing.',
  },
  {
    slug: 'chatroom',
    title: 'ChatRoom',
    client: 'Real-time',
    year: '2024',
    tags: 'VUE · FIREBASE · TAILWIND',
    image: '/projects/chatroom.jpg',
    summary: 'Real-time chat app with rooms, typing indicators and Google login.',
  },
];

export default function Projects() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-5xl text-[#343434]">
      <header className="mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">Selected Projects</h1>
        <p className="text-gray-600">A collection of web applications, platforms, and digital tools.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            className="group block overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-all"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
              <Image
                src={p.image}
                alt={p.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 space-y-2">
              <div className="flex justify-between items-center text-xs font-mono text-gray-500 uppercase">
                <span>{p.client}</span>
                <span>{p.year}</span>
              </div>
              <h2 className="text-xl font-bold group-hover:text-black transition-colors">{p.title}</h2>
              <p className="text-sm text-gray-600 line-clamp-2">{p.summary}</p>
              <span className="text-xs font-mono text-gray-400 block pt-2">{p.tags}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
