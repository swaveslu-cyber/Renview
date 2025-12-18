import React, { useState, useMemo } from 'react';
import { HelpArticle } from '../types';
import { 
  Search, 
  ChevronRight, 
  LifeBuoy, 
  BookOpen, 
  CreditCard, 
  Wrench, 
  Users, 
  User,
  MessageSquare,
  RefreshCw
} from 'lucide-react';

interface HelpCenterProps {
  articles: HelpArticle[];
  onRestartTour: () => void;
}

export const HelpCenter: React.FC<HelpCenterProps> = ({ articles, onRestartTour }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<HelpArticle | null>(null);

  const filteredArticles = useMemo(() => {
    if (!searchTerm) return [];
    return articles.filter(article =>
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [searchTerm, articles]);

  const categories = useMemo(() => {
    const cats: Record<string, HelpArticle[]> = {};
    articles.forEach(article => {
      if (!cats[article.category]) {
        cats[article.category] = [];
      }
      cats[article.category].push(article);
    });
    return cats;
  }, [articles]);

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'Getting Started': return <BookOpen className="w-6 h-6 text-indigo-500" />;
      case 'Financials': return <CreditCard className="w-6 h-6 text-green-500" />;
      case 'Maintenance': return <Wrench className="w-6 h-6 text-orange-500" />;
      case 'Leasing': return <Users className="w-6 h-6 text-blue-500" />;
      case 'Account': return <User className="w-6 h-6 text-purple-500" />;
      default: return <LifeBuoy className="w-6 h-6 text-gray-500" />;
    }
  };

  if (selectedArticle) {
    return (
      <div className="max-w-3xl mx-auto animate-fadeIn">
        <button onClick={() => setSelectedArticle(null)} className="text-sm font-medium text-indigo-600 hover:underline mb-6">
          &larr; Back to Help Center
        </button>
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{selectedArticle.title}</h1>
          <div className="prose max-w-none text-gray-700">
            <p>{selectedArticle.content}</p>
          </div>
          <div className="mt-6 pt-4 border-t border-gray-100 flex gap-2">
            {selectedArticle.tags.map(tag => (
              <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">#{tag}</span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      {/* Search Header */}
      <div className="text-center py-12 bg-white rounded-xl shadow-lg border border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e0e7ff_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        <div className="relative z-10">
          <div className="w-16 h-16 bg-indigo-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <LifeBuoy className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">How can we help?</h1>
          <p className="text-gray-500 mb-6">Search our knowledge base for answers.</p>
          <div className="relative max-w-lg mx-auto">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search for articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-lg transition shadow-sm"
            />
          </div>
        </div>
      </div>

      {/* Main Content: Search or Categories */}
      {searchTerm ? (
        // Search Results
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="font-bold text-lg mb-4">Search Results for "{searchTerm}"</h2>
          <div className="space-y-2">
            {filteredArticles.length > 0 ? (
              filteredArticles.map(article => (
                <div key={article.id} onClick={() => setSelectedArticle(article)} className="p-4 rounded-lg hover:bg-gray-50 cursor-pointer flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-indigo-700">{article.title}</h3>
                    <p className="text-xs text-gray-500">{article.category}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              ))
            ) : (
              <p className="text-center py-8 text-gray-500">No articles found.</p>
            )}
          </div>
        </div>
      ) : (
        // Category Browser
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Fix: Explicitly assert the type of categoryArticles */}
          {Object.entries(categories).map(([category, categoryArticles]: [string, HelpArticle[]]) => (
            <div key={category} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gray-100 rounded-lg">{getCategoryIcon(category)}</div>
                <h3 className="font-bold text-lg text-gray-800">{category}</h3>
              </div>
              <ul className="space-y-2">
                {categoryArticles.slice(0, 4).map(article => (
                  <li key={article.id}>
                    <button onClick={() => setSelectedArticle(article)} className="text-sm text-gray-600 hover:text-indigo-600 hover:underline text-left">
                      {article.title}
                    </button>
                  </li>
                ))}
              </ul>
              {categoryArticles.length > 4 && (
                <button className="text-xs font-bold text-indigo-600 mt-3">View all {categoryArticles.length} articles</button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Extra Actions */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-full">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-gray-800">Can't find what you're looking for?</h3>
            <p className="text-sm text-gray-500">Our support team is here to help.</p>
          </div>
        </div>
        <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-bold shadow-md transition hover:bg-indigo-700">
          Contact Support
        </button>
      </div>
      
      <div className="bg-gray-100 p-4 rounded-xl border border-gray-200 text-center">
        <button 
          onClick={onRestartTour}
          className="text-xs font-bold text-gray-500 hover:text-indigo-600 transition flex items-center gap-2 mx-auto"
        >
          <RefreshCw className="w-3 h-3" /> Restart Product Tour
        </button>
      </div>

    </div>
  );
};