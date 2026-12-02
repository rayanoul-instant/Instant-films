import { FormEvent, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, User } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useUnreadMessagesCount } from '@/hooks/useMessages';
import { AvatarDisplay } from '@/components/films/AvatarDisplay';
import logoInstant from '@/assets/logo-instant.png';

const links = [
  { href: '/', label: 'Home' },
  { href: '/messages', label: 'Messages' },
];

/** Header desktop (≥1024px) : remplace le dock flottant. Mobile et tablette gardent leur nav. */
export function DesktopHeader() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { profile } = useAuth();
  const { data: unreadCount = 0 } = useUnreadMessagesCount();

  // Le champ reprend la recherche en cours quand on est sur /search
  const urlQuery = location.pathname === '/search' ? searchParams.get('search') || '' : '';
  const [query, setQuery] = useState(urlQuery);
  useEffect(() => setQuery(urlQuery), [urlQuery]);

  const isActive = (href: string) =>
    href === '/' ? location.pathname === '/' : location.pathname.startsWith(href);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/search?search=${encodeURIComponent(q)}` : '/search');
  };

  const acc = profile?.avatar_accessories as
    | { color?: string; hat?: string; glasses?: string; mask?: string; body?: string }
    | null
    | undefined;

  return (
    <header className="hidden lg:block sticky top-0 z-50 bg-[#0A0A0B] border-b border-[#1E1E22]">
      <div className="container px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8 h-full">
          <Link to="/" aria-label="Instant Films home" className="shrink-0">
            <img src={logoInstant} alt="Instant Films" className="h-10 object-contain" />
          </Link>
          <nav className="flex items-center gap-8 h-full">
            {links.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`relative h-full flex items-center text-base transition-colors ${
                    active ? 'text-white' : 'text-[#9A9AA0] hover:text-white'
                  }`}
                >
                  {link.label}
                  {link.href === '/messages' && unreadCount > 0 && (
                    <span className="ml-1.5 w-2 h-2 rounded-full bg-red-500" aria-label="Unread messages" />
                  )}
                  {active && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-primary" />}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <form onSubmit={onSubmit} role="search" className="relative w-[280px]">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9A9AA0] pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search films…"
              aria-label="Search films"
              className="w-full h-9 pl-9 pr-3 rounded-[6px] bg-[#1A1A1D] border border-[#1E1E22] text-sm text-white placeholder:text-[#9A9AA0] outline-none focus:border-[#3A3A40]"
            />
          </form>
          <Link
            to="/account"
            aria-label="Account"
            className={`w-8 h-8 rounded-full overflow-hidden bg-[#1A1A1D] flex items-center justify-center ring-1 ${
              isActive('/account') ? 'ring-white' : 'ring-[#1E1E22] hover:ring-[#3A3A40]'
            }`}
          >
            {profile ? (
              <AvatarDisplay
                color={acc?.color}
                hat={acc?.hat}
                glasses={acc?.glasses}
                mask={acc?.mask}
                body={acc?.body}
                size="sm"
              />
            ) : (
              <User className="w-4 h-4 text-[#9A9AA0]" />
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
