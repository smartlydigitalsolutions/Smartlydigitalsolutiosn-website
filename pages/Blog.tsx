import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, User, Tag } from 'lucide-react';
import Layout from '../components/Layout';
import { BLOG_POSTS } from '../data/blog';
import { canUseLocalContentApi } from '../lib/localApi';

export default function Blog() {
  const [posts, setPosts] = useState(BLOG_POSTS);
  const [loading, setLoading] = useState(canUseLocalContentApi());

  useEffect(() => {
    // /api/articles exists only on the local Express server. On Vercel the blog uses the static posts.
    if (!canUseLocalContentApi()) return;

    const fetchArticles = async () => {
      try {
        const response = await fetch('/api/articles');
        if (response.ok) {
          const generatedArticles = await response.json();
          // Merge generated articles with static ones, avoiding duplicates by slug
          const allPosts = [...generatedArticles, ...BLOG_POSTS];
          const uniquePosts = Array.from(new Map(allPosts.map(item => [item.slug, item])).values());
          setPosts(uniquePosts);
        }
      } catch {
        // Keep the static posts if the local article API is unavailable.
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-emerald-400 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Insights & Strategies
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight">
              The Local Business <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">Growth Blog</span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed max-w-2xl">
              Discover how Generative AI, automation, and smart traffic strategies are revolutionizing local business growth.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <article key={post.id || post.slug} className="bg-white rounded-3xl overflow-hidden shadow-lg shadow-slate-200/50 border border-slate-100 transition-all hover:-translate-y-2 hover:shadow-xl hover:shadow-emerald-500/10 group flex flex-col">
                  <Link to={`/blog/${post.slug}`} className="block relative overflow-hidden aspect-[16/10]">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                    <img 
                      src={post.imageUrl} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 z-20">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-black text-xs font-bold uppercase tracking-wider rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </Link>
                  
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={14} />
                        {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                    </div>
                    
                    <Link to={`/blog/${post.slug}`}>
                      <h2 className="text-2xl font-bold text-slate-900 mb-4 leading-tight group-hover:text-emerald-600 transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                    </Link>
                    
                    <p className="text-slate-600 mb-8 line-clamp-3 flex-grow">
                      {post.excerpt}
                    </p>
                    
                    <Link 
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-emerald-600 font-bold hover:text-emerald-700 transition-colors mt-auto"
                    >
                      Read Article <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">Ready to implement these strategies?</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            Don't let your competitors beat you to the punch. Discover how our AI-powered OS can transform your local business today.
          </p>
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-black hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-extrabold text-lg transition-all shadow-lg shadow-black/10 hover:-translate-y-1">
            Book a Free Strategy Call <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
