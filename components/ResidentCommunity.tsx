import React, { useState } from 'react';
import { CommunityPost, CommunityEvent, Property } from '../types';
import { 
  MessageSquare, 
  ShoppingBag, 
  Calendar, 
  Heart, 
  MessageCircle, 
  Share2, 
  Plus, 
  MapPin, 
  Clock, 
  Users, 
  Image as ImageIcon,
  Send,
  MoreHorizontal,
  Trash2
} from 'lucide-react';

interface ResidentCommunityProps {
  posts: CommunityPost[];
  events: CommunityEvent[];
  properties: Property[];
  currentUser: { name: string, role: string, avatar?: string };
  onNewPost: (post: Omit<CommunityPost, 'id' | 'likes' | 'comments' | 'timestamp'>) => void;
  onDeletePost?: (postId: string) => void; // For managers
}

export const ResidentCommunity: React.FC<ResidentCommunityProps> = ({ 
  posts, 
  events, 
  properties, 
  currentUser,
  onNewPost,
  onDeletePost
}) => {
  const [activeTab, setActiveTab] = useState<'feed' | 'marketplace' | 'events'>('feed');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostType, setNewPostType] = useState<'General' | 'Marketplace'>('General');
  const [newPostPrice, setNewPostPrice] = useState('');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('all');

  const filteredPosts = posts.filter(p => {
    const typeMatch = activeTab === 'marketplace' ? p.type === 'Marketplace' : activeTab === 'feed' ? p.type !== 'Marketplace' : true;
    const propMatch = selectedPropertyId === 'all' || p.propertyId === selectedPropertyId;
    return typeMatch && propMatch;
  });

  const filteredEvents = events.filter(e => selectedPropertyId === 'all' || e.propertyId === selectedPropertyId);

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    onNewPost({
      authorId: currentUser.name, // Mock ID using name for simplicity
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar || 'https://i.pravatar.cc/150?img=12',
      propertyId: properties[0]?.id || 'p1', // Default to first property for demo
      type: newPostType,
      content: newPostContent,
      price: newPostPrice ? Number(newPostPrice) : undefined
    });

    setNewPostContent('');
    setNewPostPrice('');
    setNewPostType('General');
  };

  return (
    <div className="max-w-5xl mx-auto h-full flex flex-col animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Community Hub</h2>
          <p className="text-gray-500">Connect with neighbors and join events.</p>
        </div>
        
        {/* View Controls */}
        <div className="flex items-center gap-4">
           {currentUser.role === 'Manager' && (
             <select 
               value={selectedPropertyId}
               onChange={(e) => setSelectedPropertyId(e.target.value)}
               className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
             >
               <option value="all">All Properties</option>
               {properties.map(p => (
                 <option key={p.id} value={p.id}>{p.name}</option>
               ))}
             </select>
           )}
           
           <div className="flex bg-gray-100 p-1 rounded-lg">
              <button 
                onClick={() => setActiveTab('feed')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition flex items-center gap-2 ${
                  activeTab === 'feed' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <MessageSquare className="w-4 h-4" /> Feed
              </button>
              <button 
                onClick={() => setActiveTab('marketplace')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition flex items-center gap-2 ${
                  activeTab === 'marketplace' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <ShoppingBag className="w-4 h-4" /> Market
              </button>
              <button 
                onClick={() => setActiveTab('events')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition flex items-center gap-2 ${
                  activeTab === 'events' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Calendar className="w-4 h-4" /> Events
              </button>
           </div>
        </div>
      </div>

      <div className="flex gap-8 items-start">
        
        {/* Main Feed Column */}
        <div className="flex-1 space-y-6">
           
           {/* Create Post Widget */}
           {(activeTab === 'feed' || activeTab === 'marketplace') && (
             <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                <form onSubmit={handlePostSubmit}>
                   <div className="flex gap-3 mb-3">
                      <img src={currentUser.avatar || 'https://i.pravatar.cc/150?img=12'} alt="User" className="w-10 h-10 rounded-full border border-gray-200" />
                      <textarea 
                        value={newPostContent}
                        onChange={(e) => setNewPostContent(e.target.value)}
                        placeholder={`What's on your mind, ${currentUser.name}?`}
                        className="flex-1 bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-indigo-500 rounded-lg p-3 text-sm min-h-[80px] resize-none outline-none transition"
                      />
                   </div>
                   
                   <div className="flex justify-between items-center pl-14">
                      <div className="flex gap-2">
                         <button type="button" className="text-gray-400 hover:text-indigo-600 p-2 rounded-full hover:bg-gray-50 transition">
                            <ImageIcon className="w-5 h-5" />
                         </button>
                         {activeTab === 'marketplace' && (
                           <div className="relative">
                              <span className="absolute left-3 top-1.5 text-gray-400 text-xs">$</span>
                              <input 
                                type="number" 
                                value={newPostPrice}
                                onChange={(e) => { setNewPostPrice(e.target.value); setNewPostType('Marketplace'); }}
                                placeholder="Price" 
                                className="w-24 pl-6 pr-2 py-1 text-xs border border-gray-200 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
                              />
                           </div>
                         )}
                      </div>
                      <button 
                        type="submit" 
                        disabled={!newPostContent.trim()}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1.5 rounded-lg text-sm font-bold shadow-sm transition disabled:opacity-50 flex items-center gap-2"
                      >
                        Post <Send className="w-3 h-3" />
                      </button>
                   </div>
                </form>
             </div>
           )}

           {/* Events List (Only visible in Events tab) */}
           {activeTab === 'events' && (
             <div className="space-y-4">
                {filteredEvents.map(event => (
                  <div key={event.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden flex flex-col md:flex-row hover:shadow-md transition group">
                     <div className="md:w-48 h-48 md:h-auto bg-gray-200 relative">
                        <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                        <div className="absolute top-2 left-2 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-center shadow-sm">
                           <span className="block text-xs font-bold text-red-500 uppercase">{new Date(event.date).toLocaleDateString('en-US', {month: 'short'})}</span>
                           <span className="block text-xl font-bold text-gray-900">{new Date(event.date).getDate()}</span>
                        </div>
                     </div>
                     <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                           <h3 className="text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
                           <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.description}</p>
                           <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {new Date(event.date).toLocaleTimeString([], {hour: 'numeric', minute:'2-digit'})}</span>
                              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {event.location}</span>
                              <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {event.attendees} Going</span>
                           </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end">
                           <button className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 px-4 py-2 rounded-lg text-sm font-bold transition">
                              RSVP
                           </button>
                        </div>
                     </div>
                  </div>
                ))}
             </div>
           )}

           {/* Feed Posts */}
           {(activeTab === 'feed' || activeTab === 'marketplace') && (
             <div className="space-y-4">
                {filteredPosts.map(post => (
                  <div key={post.id} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition">
                     <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                           <img src={post.authorAvatar} alt={post.authorName} className="w-10 h-10 rounded-full border border-gray-200" />
                           <div>
                              <h4 className="font-bold text-gray-900 text-sm">{post.authorName}</h4>
                              <p className="text-xs text-gray-500">{new Date(post.timestamp).toLocaleDateString()} • {properties.find(p => p.id === post.propertyId)?.name}</p>
                           </div>
                        </div>
                        <div className="flex items-center gap-2">
                           {post.type === 'Alert' && (
                             <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Admin Alert</span>
                           )}
                           {post.type === 'Marketplace' && (
                             <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase flex items-center gap-1">
                               <ShoppingBag className="w-3 h-3" /> ${post.price}
                             </span>
                           )}
                           {currentUser.role === 'Manager' && (
                             <button 
                               onClick={() => onDeletePost && onDeletePost(post.id)}
                               className="text-gray-400 hover:text-red-500 p-1"
                               title="Remove Post"
                             >
                               <Trash2 className="w-4 h-4" />
                             </button>
                           )}
                        </div>
                     </div>

                     <p className="text-gray-800 text-sm mb-3 whitespace-pre-wrap">{post.content}</p>

                     {post.image && (
                        <div className="mb-3 rounded-lg overflow-hidden border border-gray-100">
                           <img src={post.image} alt="Post content" className="w-full h-auto max-h-80 object-cover" />
                        </div>
                     )}

                     <div className="flex items-center gap-6 pt-3 border-t border-gray-100 text-gray-500">
                        <button className="flex items-center gap-1.5 text-xs font-medium hover:text-red-500 transition">
                           <Heart className="w-4 h-4" /> {post.likes}
                        </button>
                        <button className="flex items-center gap-1.5 text-xs font-medium hover:text-indigo-600 transition">
                           <MessageCircle className="w-4 h-4" /> {post.comments} Comments
                        </button>
                        <button className="flex items-center gap-1.5 text-xs font-medium hover:text-gray-800 transition ml-auto">
                           <Share2 className="w-4 h-4" /> Share
                        </button>
                     </div>
                  </div>
                ))}
                
                {filteredPosts.length === 0 && (
                  <div className="text-center py-12 text-gray-400 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                     <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-20" />
                     <p>No posts yet. Be the first to say hello!</p>
                  </div>
                )}
             </div>
           )}

        </div>

        {/* Right Sidebar: Upcoming Events & Info */}
        <div className="w-80 hidden lg:block space-y-6">
           
           <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-5 text-white shadow-lg">
              <h3 className="font-bold text-lg mb-2">Community Guidelines</h3>
              <ul className="text-xs text-indigo-100 space-y-2 list-disc list-inside opacity-90">
                 <li>Be respectful to your neighbors.</li>
                 <li>No spam or commercial advertising.</li>
                 <li>Report maintenance issues in the Tickets tab, not here.</li>
              </ul>
           </div>

           <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                 <Calendar className="w-4 h-4 text-indigo-600" /> Upcoming Events
              </h3>
              <div className="space-y-4">
                 {events.slice(0, 3).map(event => (
                    <div key={event.id} className="flex gap-3 items-start border-b border-gray-50 last:border-0 pb-3 last:pb-0">
                       <div className="bg-gray-100 rounded-lg p-2 text-center min-w-[50px]">
                          <span className="block text-[10px] font-bold text-red-500 uppercase">{new Date(event.date).toLocaleDateString('en-US', {month: 'short'})}</span>
                          <span className="block text-lg font-bold text-gray-800 leading-none">{new Date(event.date).getDate()}</span>
                       </div>
                       <div>
                          <h4 className="font-bold text-sm text-gray-800 line-clamp-1">{event.title}</h4>
                          <p className="text-xs text-gray-500 mb-1">{event.location}</p>
                          <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50 px-1.5 py-0.5 rounded">
                             {event.attendees} going
                          </span>
                       </div>
                    </div>
                 ))}
              </div>
              <button 
                onClick={() => setActiveTab('events')}
                className="w-full mt-4 text-xs font-bold text-gray-500 hover:text-indigo-600 border border-gray-200 hover:border-indigo-200 rounded-lg py-2 transition"
              >
                 View All Events
              </button>
           </div>

        </div>

      </div>
    </div>
  );
};