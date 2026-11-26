import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BLOG_POSTS } from '../data/siteData';

export default function BlogPage() {
  const [selectedCat, setSelectedCat] = useState('All');
  const featured = BLOG_POSTS[0];
  const categories = ['All', ...new Set(BLOG_POSTS.map((p) => p.category))];

  const posts = BLOG_POSTS.filter((p) => selectedCat === 'All' || p.category === selectedCat);

  return (
    <div className="relative min-h-screen bg-white dark:bg-[#070807] text-[#111311] dark:text-[#F2F4F2] flex flex-col justify-between transition-colors duration-300">
      <Navbar />

      <main className="flex-1 max-w-[1220px] mx-auto w-full px-4 sm:px-6 py-10 sm:py-14">
        <Link
          to={`/blog/${featured.slug}`}
          className="group relative rounded-[32px] overflow-hidden min-h-[380px] sm:min-h-[450px] flex flex-col justify-end p-7 sm:p-12 border border-black/10 dark:border-white/10 hover:border-[#16A34A] dark:hover:border-[#4ADE80] shadow-2xl bg-neutral-950 mb-14 transition-all"
        >
          <img
            src={featured.imageUrl}
            alt={featured.title}
            className="absolute inset-0 w-full h-full object-cover brightness-75 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent" />
          <div className="relative z-10 max-w-3xl text-white">
            <span className="inline-block px-3 py-1 rounded-full bg-[#22C55E] text-black text-[11px] font-extrabold uppercase tracking-wider mb-4">
              {featured.category}
            </span>
            <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-3">
              {featured.title}
            </h1>
            <p className="text-sm sm:text-base text-neutral-200 mb-5">{featured.excerpt}</p>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4ADE80]">
              VIEW STORY <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold">Recent blog posts</h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 mt-1">
              Insights, tutorials, and deep dives from our team.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-slate-950 dark:bg-[#22C55E] text-white dark:text-black border-transparent'
                    : 'bg-white dark:bg-[#0B100D] border-black/10 dark:border-white/10 hover:border-[#16A34A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group surface-card rounded-[26px] overflow-hidden flex flex-col hover:border-[#16A34A] dark:hover:border-[#4ADE80] transition-all"
            >
              <div className="relative h-52 bg-neutral-900 overflow-hidden">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#22C55E] text-black text-[10px] font-extrabold uppercase">
                  {post.category}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg font-bold group-hover:text-[#16A34A] dark:group-hover:text-[#4ADE80] transition-colors mb-2">
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-black/10 dark:border-white/10 text-xs">
                  <div className="flex items-center gap-2">
                    <img src={post.authorAvatar} alt={post.author} className="w-6 h-6 rounded-full object-cover" />
                    <span className="font-semibold">{post.author}</span>
                  </div>
                  <span className="text-neutral-500">{post.publishedDate}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
