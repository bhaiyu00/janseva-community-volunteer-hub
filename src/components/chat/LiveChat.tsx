import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MessageSquare, Send, Users, Hash, ShieldCheck, Sparkles } from 'lucide-react';

export const LiveChat: React.FC = () => {
  const { chatMessages, sendChatMessage, currentUser, t } = useApp();

  const [activeChannel, setActiveChannel] = useState('general');
  const [inputText, setInputText] = useState('');

  const channels = [
    { id: 'general', name: 'General Community Channel', icon: Hash, desc: 'Public discussions & updates' },
    { id: 'coordinators', name: 'Coordinator Desk', icon: ShieldCheck, desc: 'Lead logistics & operations' },
    { id: 'volunteers', name: 'Volunteer Field Chat', icon: Users, desc: 'Ground duty coordination' }
  ];

  const channelMessages = chatMessages.filter(m => m.channelId === activeChannel);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendChatMessage(activeChannel, inputText);
    setInputText('');
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-sky-600 dark:text-sky-400" />
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t('liveChat')}</h1>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Real-time group channels & volunteer coordination desks.
        </p>
      </div>

      {/* Chat Layout Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden min-h-[520px]">
        
        {/* Left Sidebar: Channels */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-r border-slate-200/80 dark:border-slate-800 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Channels</h2>
          
          <div className="space-y-1">
            {channels.map(ch => {
              const Icon = ch.icon;
              const isActive = activeChannel === ch.id;

              return (
                <button
                  key={ch.id}
                  onClick={() => setActiveChannel(ch.id)}
                  className={`w-full text-left p-3 rounded-2xl transition-all ${
                    isActive 
                      ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20' 
                      : 'hover:bg-slate-200/60 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold truncate">{ch.name}</span>
                  </div>
                  <p className={`text-[10px] mt-0.5 truncate ${isActive ? 'text-sky-100' : 'text-slate-400'}`}>
                    {ch.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Main Chat Window */}
        <div className="lg:col-span-3 flex flex-col justify-between p-4">
          
          {/* Active Channel Header */}
          <div className="pb-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Hash className="w-5 h-5 text-sky-600" />
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white capitalize">#{activeChannel} Channel</h3>
                <p className="text-[10px] text-slate-400">Live synchronized messaging</p>
              </div>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto py-4 space-y-4 max-h-[380px]">
            {channelMessages.length === 0 ? (
              <p className="text-xs text-slate-400 italic text-center py-12">No messages in this channel yet. Send a greeting!</p>
            ) : (
              channelMessages.map(msg => {
                const isMe = msg.senderId === currentUser.id;

                return (
                  <div key={msg.id} className={`flex items-start gap-3 ${isMe ? 'flex-row-reverse' : ''}`}>
                    <img src={msg.senderAvatar} alt={msg.senderName} className="w-8 h-8 rounded-xl object-cover shrink-0 ring-1 ring-slate-200" />
                    <div className={`max-w-[75%] space-y-1 ${isMe ? 'items-end text-right' : ''}`}>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400">
                        <span className="font-bold text-slate-800 dark:text-slate-200">{msg.senderName} ({msg.senderRole})</span>
                        <span>{msg.timestamp}</span>
                      </div>
                      <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                        isMe 
                          ? 'bg-sky-600 text-white rounded-tr-none shadow-xs' 
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Chat Input Form */}
          <form onSubmit={handleSend} className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              placeholder={`Message #${activeChannel}...`}
              className="flex-1 px-4 py-2.5 text-xs sm:text-sm rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-2xl shadow-md transition-all flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>

        </div>

      </div>

    </div>
  );
};
