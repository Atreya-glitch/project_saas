import { useState } from 'react';
import { Menu } from 'lucide-react';
import { currentUser } from '../data/mockData.js';

export default function Header({ pageTitle, onOpenSidebar }) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] -ml-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 truncate">
          {pageTitle}
        </h1>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <div className="hidden sm:flex flex-col text-right">
          <span className="text-sm font-medium text-slate-900 leading-tight whitespace-nowrap">
            {currentUser.name}
          </span>
          <span className="text-xs text-slate-500 leading-tight whitespace-nowrap">
            {currentUser.role}
          </span>
        </div>

        <div
          className="w-9 h-9 rounded-full bg-indigo-50 border border-slate-200 overflow-hidden flex items-center justify-center shrink-0"
          title={`${currentUser.name} (${currentUser.role})`}
        >
          {!avatarFailed && currentUser.avatarUrl ? (
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              referrerPolicy="no-referrer"
              onError={() => setAvatarFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-xs font-semibold text-indigo-700 select-none">
              {currentUser.initials}
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
