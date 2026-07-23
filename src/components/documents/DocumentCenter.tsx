import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DocumentResource } from '../../types';
import { FileText, Download, Plus, Search, Tag, Upload, X } from 'lucide-react';

export const DocumentCenter: React.FC = () => {
  const { documents, currentUser, addDocument, incrementDocumentDownload, t } = useApp();

  const [searchDoc, setSearchDoc] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<DocumentResource['category']>('PDFs');
  const [fileSize, setFileSize] = useState('2.5 MB');
  const [fileType, setFileType] = useState('PDF');

  const categories = ['All', 'PDFs', 'Notices', 'Posters', 'Images', 'Training Material', 'Legal', 'Medical'];

  const filteredDocs = documents.filter(doc => {
    const catMatch = selectedCategory === 'All' || doc.category === selectedCategory;
    const searchMatch = doc.title.toLowerCase().includes(searchDoc.toLowerCase()) || 
                        doc.tags.some(t => t.toLowerCase().includes(searchDoc.toLowerCase()));
    return catMatch && searchMatch;
  });

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    addDocument({
      title,
      category,
      fileUrl: '#',
      fileSize,
      fileType,
      uploadedBy: currentUser.name,
      tags: [category, fileType]
    });
    setTitle('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <FileText className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t('documents')}</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Central repository for PDFs, legal handbooks, notices, campaign posters, and volunteer training modules.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md shadow-amber-600/20 transition-all self-start md:self-auto"
        >
          <Upload className="w-4 h-4" />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
        
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchDoc}
            onChange={e => setSearchDoc(e.target.value)}
            placeholder="Search documents by keyword or tag..."
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
          />
        </div>

      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDocs.map(doc => (
          <div 
            key={doc.id}
            className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4 hover:border-amber-400 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 rounded-md">
                  {doc.category}
                </span>
                <span className="text-[10px] font-mono font-bold text-slate-400">{doc.fileType} • {doc.fileSize}</span>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{doc.title}</h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Uploaded by {doc.uploadedBy} on {doc.uploadDate}</p>
              </div>

              <div className="flex flex-wrap gap-1">
                {doc.tags.map(t => (
                  <span key={t} className="text-[9px] font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-medium">{doc.downloadsCount} Downloads</span>

              <button
                onClick={() => incrementDocumentDownload(doc.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal: Upload Document */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Upload New Document / Resource</h2>
              <button onClick={() => setIsModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Document Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Disaster Relief Standard Operating Procedure 2026"
                  required
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Category</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="PDFs">PDFs</option>
                    <option value="Notices">Notices</option>
                    <option value="Posters">Posters</option>
                    <option value="Images">Images</option>
                    <option value="Training Material">Training Material</option>
                    <option value="Legal">Legal</option>
                    <option value="Medical">Medical</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Format</label>
                  <input
                    type="text"
                    value={fileType}
                    onChange={e => setFileType(e.target.value)}
                    placeholder="PDF, DOCX, ZIP, PNG"
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
              >
                Upload & Publish Resource
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
