import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BLOG_POSTS } from '../data/siteData';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];

  return (
    <div className="relative min-h-screen bg-white dark:bg-[#070807] text-[#111311] dark:text-[#F2F4F2] flex flex-col justify-between transition-colors duration-300">
      <Navbar />

      <main className="flex-1 max-w-[860px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-wider text-[#16A34A] dark:text-[#4ADE80] hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to All Articles
        </Link>

        <div className="font-mono-tech text-xs font-bold text-[#16A34A] dark:text-[#4ADE80] uppercase tracking-wider mb-3">
          {post.category} • {post.readingTime}
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] mb-4">
          {post.title}
        </h1>
        <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 mb-6">
          {post.excerpt}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-black/10 dark:border-white/10">
          <div className="flex items-center gap-3">
            <img
              src={post.authorAvatar}
              alt={post.author}
              className="w-10 h-10 rounded-full object-cover border border-[#16A34A]/40"
            />
            <div>
              <div className="text-sm font-bold">{post.author}</div>
              <div className="text-xs text-neutral-500">{post.publishedDate}</div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="text-neutral-500">Share:</span>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center hover:border-[#16A34A]"
            >
              𝕏
            </a>
            <a
              href="https://www.linkedin.com/company/geckoworksnp/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center hover:border-[#16A34A]"
            >
              in
            </a>
          </div>
        </div>

        <img
          src={post.imageUrl}
          alt={post.title}
          className="w-full h-[260px] sm:h-[400px] object-cover rounded-3xl mb-10 border border-black/10 dark:border-white/10 shadow-lg"
        />

        <article className="space-y-5 text-base leading-relaxed text-neutral-800 dark:text-neutral-200">
          {post.content.map((block, i) => {
            if (block.type === 'h1' || block.type === 'h2') {
              return (
                <h2 key={i} className="font-display text-2xl sm:text-3xl font-bold pt-4">
                  {block.content}
                </h2>
              );
            }
            if (block.type === 'h3' || block.type === 'h4' || block.type === 'h5') {
              return (
                <h3 key={i} className="font-display text-xl font-bold pt-2 text-[#16A34A] dark:text-[#4ADE80]">
                  {block.content}
                </h3>
              );
            }
            if (block.type === 'ol') {
              return (
                <ol key={i} className="list-decimal pl-6 space-y-2">
                  {block.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ol>
              );
            }
            if (block.type === 'ul') {
              return (
                <ul key={i} className="list-disc pl-6 space-y-2">
                  {block.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              );
            }
            return <p key={i}>{block.content}</p>;
          })}
        </article>
      </main>

      <Footer />
    </div>
  );
}
