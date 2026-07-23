import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Rss, 
  Image, 
  FileText, 
  Heart, 
  MessageSquare, 
  Share2, 
  Send, 
  Paperclip, 
  ThumbsUp, 
  Sparkles, 
  ShieldCheck,
  Tag
} from 'lucide-react';

export const CommunityFeed: React.FC = () => {
  const { posts, currentUser, createPost, likePost, addComment, t } = useApp();

  const [postText, setPostText] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [mediaType, setMediaType] = useState<'image' | 'video' | 'document' | undefined>(undefined);
  const [docName, setDocName] = useState('');
  const [commentInputs, setCommentInputs] = useState<{ [postId: string]: string }>({});

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postText.trim()) return;
    createPost(postText, mediaUrl || undefined, mediaType, docName || undefined);
    setPostText('');
    setMediaUrl('');
    setMediaType(undefined);
    setDocName('');
  };

  const handleCommentSubmit = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    const text = commentInputs[postId];
    if (!text || !text.trim()) return;
    addComment(postId, text);
    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Rss className="w-6 h-6 text-sky-600 dark:text-sky-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t('communityFeed')}</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time updates, photos, legal guides, field stories, and member discussions.
          </p>
        </div>
      </div>

      {/* Post Creator Box */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-start gap-3">
          <img src={currentUser.avatar} alt={currentUser.name} className="w-10 h-10 rounded-xl object-cover shrink-0 ring-1 ring-slate-200" />
          <div className="flex-1 space-y-3">
            <textarea
              rows={3}
              value={postText}
              onChange={e => setPostText(e.target.value)}
              placeholder={`What's happening in your community today, ${currentUser.name}? Share updates, photos, or documents...`}
              className="w-full p-3 text-xs sm:text-sm rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none resize-none"
            />

            {/* Media Attachment Inputs */}
            {mediaType && (
              <div className="p-3 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 space-y-2 text-xs">
                <div className="flex items-center justify-between font-bold text-sky-800 dark:text-sky-300">
                  <span>Attach {mediaType.toUpperCase()}</span>
                  <button onClick={() => setMediaType(undefined)} className="text-rose-500 text-[10px]">Remove</button>
                </div>
                {mediaType === 'image' && (
                  <input
                    type="url"
                    value={mediaUrl}
                    onChange={e => setMediaUrl(e.target.value)}
                    placeholder="Image URL (e.g. Unsplash or direct link)..."
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                )}
                {mediaType === 'document' && (
                  <input
                    type="text"
                    value={docName}
                    onChange={e => setDocName(e.target.value)}
                    placeholder="Document Title (e.g. Legal_Aid_Guide_2026.pdf)..."
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                )}
              </div>
            )}

            {/* Controls */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMediaType('image');
                    setMediaUrl('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800');
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                >
                  <Image className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Photo</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMediaType('document');
                    setDocName('JanSeva_Field_Report_2026.pdf');
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                >
                  <FileText className="w-3.5 h-3.5 text-amber-500" />
                  <span>Document</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handlePostSubmit}
                disabled={!postText.trim()}
                className="flex items-center gap-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Post Update</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Feed List */}
      <div className="space-y-6">
        {posts.map(post => {
          const isLikedByMe = post.likes.includes(currentUser.id);

          return (
            <div 
              key={post.id}
              className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4"
            >
              
              {/* Author Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={post.authorAvatar} alt={post.authorName} className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-200" />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">{post.authorName}</span>
                      <span className="px-1.5 py-0.2 text-[9px] font-bold bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 rounded">
                        {post.authorRole}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-medium">{post.timestamp}</p>
                  </div>
                </div>
              </div>

              {/* Post Content */}
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-normal">
                {post.content}
              </p>

              {/* Attached Media */}
              {post.mediaUrl && post.mediaType === 'image' && (
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800 max-h-96">
                  <img src={post.mediaUrl} alt="Post media" className="w-full h-full object-cover" />
                </div>
              )}

              {post.mediaType === 'document' && (
                <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 rounded-xl">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">{post.documentName || 'Attached_Document.pdf'}</p>
                      <p className="text-[10px] text-slate-500">Available in Document Center</p>
                    </div>
                  </div>
                  <button className="px-3 py-1.5 text-xs font-bold bg-amber-600 text-white rounded-xl shadow-xs">
                    Download
                  </button>
                </div>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-semibold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 px-2 py-0.5 rounded-md">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Reactions Bar */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                <button
                  onClick={() => likePost(post.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold transition-colors ${
                    isLikedByMe 
                      ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-600' 
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isLikedByMe ? 'fill-rose-600 text-rose-600' : ''}`} />
                  <span>{post.likes.length} Likes</span>
                </button>

                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-[11px]">
                  <span>{post.comments.length} Comments</span>
                  <span>•</span>
                  <span>{post.shares} Shares</span>
                </div>
              </div>

              {/* Comments Section */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                {post.comments.map(cmt => (
                  <div key={cmt.id} className="flex items-start gap-2.5 p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                    <img src={cmt.authorAvatar} alt={cmt.authorName} className="w-7 h-7 rounded-lg object-cover" />
                    <div className="text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 dark:text-white">{cmt.authorName}</span>
                        <span className="text-[10px] text-slate-400">{cmt.timestamp}</span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 mt-0.5">{cmt.text}</p>
                    </div>
                  </div>
                ))}

                {/* Comment Input */}
                <form onSubmit={e => handleCommentSubmit(post.id, e)} className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={commentInputs[post.id] || ''}
                    onChange={e => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                    placeholder="Write a comment..."
                    className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="p-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
