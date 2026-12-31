import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, User, Tag, Share2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import Layout from '../components/Layout';
import { BLOG_POSTS } from '../data/blog';
import { canUseLocalContentApi } from '../lib/localApi';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<any>(BLOG_POSTS.find(p => p.slug === slug));
  const [loading, setLoading] = useState(!post && canUseLocalContentApi());

  useEffect(() => {
    if (post) return; // Already found in static data
    // /api/articles/:slug exists only on the local Express server.
    if (!canUseLocalContentApi()) {
      setLoading(false);
      return;
    }

    const fetchArticle = async () => {
      try {
        const response = await fetch(`/api/articles/${slug}`);
        if (response.ok) {
          const data = await response.json();
          setPost(data);
        }
      } catch {
        // Fall through to the not-found state if the local article API is unavailable.
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [slug, post]);

  if (loading) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
        </div>
      </Layout>
    );
  }

  if (!post) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
          <p className="text-slate-600 mb-8">The article you are looking for does not exist.</p>
          <Link to="/blog" className="bg-emerald-600 text-white px-6 py-3 rounded-full font-bold hover:bg-emerald-700 transition-colors">
            Back to Blog
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Article Header */}
      <section className="pt-32 pb-20 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <img 
          src={post.imageUrl} 
          alt={post.title} 
          className="absolute inset-0 w-full h-full object-cover opacity-40 blur-sm scale-105"
          referrerPolicy="no-referrer"
        />
        
        <div className="container mx-auto px-6 relative z-20">
          <div className="max-w-4xl mx-auto">
            <Link to="/blog" className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors mb-8 font-medium">
              <ArrowLeft size={16} /> Back to all articles
            </Link>
            
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider rounded-full">
                {post.category}
              </span>
              <div className="flex items-center gap-2 text-slate-300 text-sm">
                <Calendar size={14} />
                {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold mb-8 tracking-tight leading-tight">
              {post.title}
            </h1>
            
            <div className="flex items-center gap-4 text-slate-300 border-t border-white/10 pt-8">
              <div className="w-12 h-12 rounded-full bg-emerald-600 flex items-center justify-center text-xl font-bold">
                {post.author?.charAt(0) || 'S'}
              </div>
              <div>
                <p className="font-bold text-white">{post.author || 'Smartly Digital AI'}</p>
                <p className="text-sm text-slate-400">Growth Expert</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-emerald-600 prose-img:rounded-2xl prose-img:shadow-xl">
              <ReactMarkdown>{post.content}</ReactMarkdown>
            </div>
            
            {/* Share & Tags */}
            <div className="mt-16 pt-8 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Share this article</span>
                <button
                  type="button"
                  aria-label="Share this article"
                  onClick={async () => {
                    const url = window.location.href;
                    try {
                      if (navigator.share) {
                        await navigator.share({ title: post.title, url });
                        return;
                      }
                      await navigator.clipboard.writeText(url);
                    } catch {
                      // Sharing can be cancelled by the visitor.
                    }
                  }}
                  className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-emerald-100 hover:text-emerald-600 transition-colors"
                >
                  <Share2 size={18} />
                </button>
              </div>
              
              <div className="flex items-center gap-3">
                <span className="px-4 py-2 bg-slate-100 text-slate-600 rounded-full text-sm font-medium hover:bg-slate-200 transition-colors cursor-pointer">
                  #{post.category?.replace(/\s+/g, '') || 'Growth'}
                </span>
                <span className="px-4 py-2 bg-slate-100 text-slate-600 rounded-full text-sm font-medium hover:bg-slate-200 transition-colors cursor-pointer">
                  #LocalBusiness
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">Ready to implement these strategies?</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            Don't let your competitors beat you to the punch. Discover how our AI-powered OS can transform your local business today.
          </p>
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg shadow-emerald-600/20 hover:-translate-y-1">
            Book a Free Strategy Call <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
