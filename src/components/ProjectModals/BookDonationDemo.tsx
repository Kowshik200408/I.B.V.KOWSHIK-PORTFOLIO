import React, { useState } from 'react';
import { BookOpen, Check, Search, PlusCircle, User, MapPin, X, HeartHandshake, Database } from 'lucide-react';

interface Props {
  onClose: () => void;
}

interface BookRecord {
  id: number;
  title: string;
  author: string;
  category: string;
  condition: 'Like New' | 'Good' | 'Fair';
  donorName: string;
  donorLocation: string;
  available: boolean;
}

const INITIAL_BOOKS: BookRecord[] = [
  {
    id: 101,
    title: "Introduction to Algorithms (CLRS 3rd Ed.)",
    author: "Cormen, Leiserson, Rivest, Stein",
    category: "Computer Science",
    condition: "Good",
    donorName: "Arun K. (Final Year CSE)",
    donorLocation: "Vel Tech Campus, Block C",
    available: true
  },
  {
    id: 102,
    title: "Operating System Concepts",
    author: "Silberschatz, Galvin, Gagne",
    category: "Computer Science",
    condition: "Like New",
    donorName: "Priya S.",
    donorLocation: "Avadi, Chennai",
    available: true
  },
  {
    id: 103,
    title: "Higher Engineering Mathematics",
    author: "B.S. Grewal",
    category: "Mathematics",
    condition: "Good",
    donorName: "Rohan V.",
    donorLocation: "Main Library Desk",
    available: true
  },
  {
    id: 104,
    title: "Database System Concepts (6th Edition)",
    author: "Korth, Sudarshan",
    category: "Database & IT",
    condition: "Fair",
    donorName: "Sneha M.",
    donorLocation: "Hostel Block 4",
    available: false
  }
];

export const BookDonationDemo: React.FC<Props> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'browse' | 'donate'>('browse');
  const [books, setBooks] = useState<BookRecord[]>(INITIAL_BOOKS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [claimedBookId, setClaimedBookId] = useState<number | null>(null);

  // New book state
  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newCategory, setNewCategory] = useState('Computer Science');
  const [newCondition, setNewCondition] = useState<'Like New' | 'Good' | 'Fair'>('Good');
  const [newDonorLocation, setNewDonorLocation] = useState('Vel Tech Campus');
  const [donationSuccess, setDonationSuccess] = useState(false);

  const filteredBooks = books.filter((b) => {
    const matchesSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || b.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleClaim = (id: number) => {
    setBooks(books.map(b => b.id === id ? { ...b, available: false } : b));
    setClaimedBookId(id);
    setTimeout(() => setClaimedBookId(null), 3000);
  };

  const handleDonateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newAuthor.trim()) return;

    const newBook: BookRecord = {
      id: 100 + books.length + 1,
      title: newTitle.trim(),
      author: newAuthor.trim(),
      category: newCategory,
      condition: newCondition,
      donorName: "Kowshik (You)",
      donorLocation: newDonorLocation,
      available: true
    };

    setBooks([newBook, ...books]);
    setDonationSuccess(true);
    setNewTitle('');
    setNewAuthor('');
    setTimeout(() => {
      setDonationSuccess(false);
      setActiveTab('browse');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-100">
                Online Book Donation Platform Simulator
              </h3>
              <p className="text-xs text-slate-400">
                PHP / MySQL & Responsive Web Architecture (2024) · Interactive Demo
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Navigation Bar / Mode Selector */}
          <div className="flex items-center justify-between flex-wrap gap-3 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-1.5 p-1 bg-slate-950 rounded-lg border border-slate-800 text-xs">
              <button
                onClick={() => setActiveTab('browse')}
                className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                  activeTab === 'browse'
                    ? 'bg-slate-800 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Browse & Claim Catalog ({books.filter(b => b.available).length} Available)
              </button>
              <button
                onClick={() => setActiveTab('donate')}
                className={`px-3 py-1.5 rounded-md font-medium transition-colors flex items-center gap-1.5 ${
                  activeTab === 'donate'
                    ? 'bg-slate-800 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <PlusCircle className="w-3.5 h-3.5" />
                List a Book Donation
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Database className="w-4 h-4 text-cyan-400" />
              <span>Simulated MySQL Schema: <strong>tbl_books</strong> &amp; <strong>tbl_donors</strong></span>
            </div>
          </div>

          {claimedBookId && (
            <div className="p-3 bg-emerald-950/40 border border-emerald-500/40 rounded-xl text-xs text-emerald-200 flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Book request recorded in database! Donor has been notified via simulated email notification for pickup dispatch.</span>
            </div>
          )}

          {activeTab === 'browse' ? (
            <div className="space-y-4">
              {/* Search and Category Filter */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by book title or author..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex items-center gap-1.5 text-xs overflow-x-auto pb-1 sm:pb-0">
                  {['All', 'Computer Science', 'Mathematics', 'Database & IT'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-2.5 py-1.5 rounded-lg border whitespace-nowrap ${
                        selectedCategory === cat
                          ? 'border-blue-500/50 bg-blue-950/40 text-blue-200'
                          : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Book Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredBooks.map((book) => (
                  <div
                    key={book.id}
                    className={`p-4 rounded-xl border transition-all ${
                      book.available
                        ? 'border-slate-800 bg-slate-950/50 hover:border-slate-700'
                        : 'border-slate-800/40 bg-slate-950/20 opacity-70'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <span className="text-xs text-blue-400 font-mono">
                        {book.category}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        Condition: {book.condition}
                      </span>
                    </div>

                    <h4 className="text-sm font-semibold text-slate-100 line-clamp-1 mb-1">
                      {book.title}
                    </h4>
                    <p className="text-xs text-slate-400 italic mb-3">
                      By {book.author}
                    </p>

                    <div className="text-xs text-slate-400 space-y-1 mb-3 pt-2 border-t border-slate-800/60">
                      <div className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-slate-500" />
                        <span>Donor: {book.donorName}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        <span>Pickup: {book.donorLocation}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs font-mono">
                        {book.available ? (
                          <span className="text-emerald-400">Status: In Stock (Free)</span>
                        ) : (
                          <span className="text-slate-500">Status: Already Claimed</span>
                        )}
                      </span>

                      {book.available ? (
                        <button
                          onClick={() => handleClaim(book.id)}
                          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-medium transition-colors flex items-center gap-1"
                        >
                          <HeartHandshake className="w-3.5 h-3.5" />
                          Request Book
                        </button>
                      ) : (
                        <button
                          disabled
                          className="px-3 py-1.5 bg-slate-800 text-slate-500 rounded-lg text-xs cursor-not-allowed"
                        >
                          Reserved
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Donor Listing Form */
            <form onSubmit={handleDonateSubmit} className="space-y-4 bg-slate-950/60 p-5 rounded-xl border border-slate-800">
              <div className="border-b border-slate-800 pb-2">
                <h4 className="text-sm font-semibold text-slate-100">Add a Book to the Community Sharing Database</h4>
                <p className="text-xs text-slate-400">Share your used academic books with juniors and fellow engineering students.</p>
              </div>

              {donationSuccess && (
                <div className="p-3 bg-emerald-950/40 border border-emerald-500/40 rounded-lg text-xs text-emerald-300">
                  Book successfully registered in the platform database! Redirecting to catalog...
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-slate-300 mb-1">Book Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Computer Networks by Tanenbaum"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Author(s) *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Andrew S. Tanenbaum"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Academic Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:border-blue-500"
                  >
                    <option value="Computer Science">Computer Science</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Database & IT">Database & IT</option>
                    <option value="Electronics & Physics">Electronics & Physics</option>
                    <option value="General Literature">General Literature</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Physical Condition</label>
                  <select
                    value={newCondition}
                    onChange={(e) => setNewCondition(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:border-blue-500"
                  >
                    <option value="Like New">Like New (Zero Markings)</option>
                    <option value="Good">Good (Lightly Read)</option>
                    <option value="Fair">Fair (Readable, Highlighting)</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-slate-300 mb-1">Pickup Campus / City Location</label>
                  <input
                    type="text"
                    value={newDonorLocation}
                    onChange={(e) => setNewDonorLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('browse')}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-medium"
                >
                  Publish Donation Record
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-900/60 flex items-center justify-between text-xs text-slate-400">
          <span>Full-Stack Web Development Project (2024)</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs transition-colors"
          >
            Close Demo
          </button>
        </div>

      </div>
    </div>
  );
};
