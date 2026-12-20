import React, { useState } from 'react';
import { Search, BookOpen, Clock, Sparkles, ArrowRight, Shield, Cpu, Layers, X } from 'lucide-react';
import { articlesData, Article, categoryLabels } from '../data/articles';

export function ArticlesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  const categories = ['all', 'architecture', 'database', 'security', 'management', 'testing', 'performance'];

  const filteredArticles = articlesData.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#1A1A1A] text-neutral-100 font-sans pb-24" dir="rtl">
      
      {/* Hero Header */}
      <section className="relative pt-24 pb-16 bg-gradient-to-b from-[#1A1A1A] via-[#1A1A1A] to-[#1A1A1A] border-b border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C92A2A]/20 border border-[#FF8787]/30 text-[#FF8787] text-xs font-bold">
              <BookOpen className="w-4 h-4" />
              <span>پایگاه دانش و مقالات تخصصی مهندسی</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              مقالات تخصصی و راهنمای <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF8787] to-[#C92A2A]">معماری نرم‌افزار</span>
            </h1>
            
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              آخرین مقالات، مقایسه‌ها و روش‌شناسی‌های توسعه نرم‌افزار، بهینه‌سازی دیتابیس و امنیت سایبری نوشته‌شده توسط متخصصان دستیار سرخ.
            </p>

            {/* Search Bar */}
            <div className="pt-4 max-w-xl mx-auto relative">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <input
                type="text"
                placeholder="جستجو در مقالات، معماری، دیتابیس، امنیت..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-12 py-3.5 bg-[#252525] border border-neutral-800 focus:border-[#FF8787] rounded-xl text-white placeholder-neutral-500 text-sm outline-none transition-all shadow-inner"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        
        {/* Categories Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((catKey) => (
            <button
              key={catKey}
              onClick={() => setSelectedCategory(catKey)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === catKey
                  ? 'bg-[#C92A2A] text-white shadow-md shadow-[#C92A2A]/30'
                  : 'bg-[#252525] hover:bg-[#2F2F2F] text-neutral-300 border border-neutral-800'
              }`}
            >
              {categoryLabels[catKey]}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="text-center py-20 bg-[#252525] rounded-2xl border border-neutral-800">
            <BookOpen className="w-12 h-12 text-neutral-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">مقاله‌ای یافت نشد</h3>
            <p className="text-xs text-neutral-400">لطفاً عبارت جستجوی دیگری را امتحان کنید یا دسته‌بندی را تغییر دهید.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
              className="mt-4 px-4 py-2 bg-[#C92A2A] text-white text-xs font-medium rounded-xl"
            >
              مشاهده همه مقالات
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <div 
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className="group bg-[#252525] rounded-2xl border border-neutral-800 hover:border-[#FF8787]/50 overflow-hidden shadow-lg transition-all duration-300 flex flex-col cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 px-3 py-1 bg-black/70 backdrop-blur-md rounded-lg text-xs font-bold text-[#FF8787] border border-neutral-800">
                    {categoryLabels[article.category] || article.category}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-4 text-xs text-neutral-400 mb-2">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#FF8787]" />
                        {article.readTime} مطالعه
                      </span>
                      <span>•</span>
                      <span>{article.date}</span>
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-[#FF8787] transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    
                    <p className="text-xs text-neutral-400 mt-2 line-clamp-3 leading-relaxed">
                      {article.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-800 flex items-center justify-between text-xs">
                    <span className="text-neutral-400 font-medium">نویسنده: {article.author}</span>
                    <span className="text-[#C92A2A] font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>مطالعه کامل</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Article Detail Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in" onClick={() => setActiveArticle(null)}>
          <div 
            className="bg-[#252525] border border-neutral-700 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute top-4 left-4 p-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 transition-colors"
              aria-label="بستن"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="flex items-center gap-3 text-xs">
                <span className="px-3 py-1 bg-[#C92A2A]/20 text-[#FF8787] font-bold rounded-lg">{categoryLabels[activeArticle.category]}</span>
                <span className="text-neutral-400">{activeArticle.readTime} مطالعه</span>
                <span className="text-neutral-400">•</span>
                <span className="text-neutral-400">{activeArticle.date}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                {activeArticle.title}
              </h2>

              <div className="relative h-64 rounded-2xl overflow-hidden shadow-md">
                <img src={activeArticle.image} alt={activeArticle.title} className="w-full h-full object-cover" />
              </div>

              <div className="space-y-4 text-neutral-300 text-sm leading-relaxed border-t border-neutral-800 pt-6">
                <p className="font-semibold text-white text-base">{activeArticle.summary}</p>
                <p>{activeArticle.content}</p>
                <p>
                  در سامانه‌های نرم‌افزاری مدرن، رعایت استانداردهای معماری و تست‌پذیری نقش کلیدی در کاهش هزینه‌های نگهداری دارد. تیم‌ها با بهره‌گیری از ابزارهای هوش مصنوعی می‌توانند زمان کدنویسی را کاهش داده و بر روی منطق کسب‌وکار تمرکز کنند.
                </p>
              </div>

              <div className="p-4 bg-neutral-800/60 rounded-xl border border-neutral-700 flex items-center justify-between text-xs text-neutral-400">
                <span>نویسنده مقاله: <strong className="text-white">{activeArticle.author}</strong></span>
                <span className="text-[#FF8787] font-bold">امتیازی تاثیر: {activeArticle.impactScore}٪</span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

