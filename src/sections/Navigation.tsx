import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Mark } from '@/components/Mark';
import { profile } from '@/data/resume';
import { useStore } from '@/lib/store';
import { isDark, toggleTheme } from '@/lib/theme';
import { watchView } from '@/lib/view';

const links = ['About', 'Experience', 'Projects', 'Skills', 'Education'].map((label) => ({
  label,
  id: label.toLowerCase(),
}));

const iconButton = 'grid size-11 place-items-center rounded-full transition-colors hover:bg-secondary';
const contactButton =
  'grid place-items-center rounded-full bg-foreground font-semibold text-background transition-opacity hover:opacity-90';

function ThemeButton() {
  const dark = useStore(isDark, (value) => value);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}
      className={iconButton}
    >
      {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
    </button>
  );
}

export function Navigation({ activeSection }: { activeSection: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isOnHero, setIsOnHero] = useState(true);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setIsOpen(false);

  // The bar is blue for as long as it touches the blue top of the page. It is 72 px high, and one
  // more pixel turns it white when the next section starts right below it.
  useEffect(() => watchView(document.getElementById('hero')!, setIsOnHero, { rootMargin: '-73px 0px 0px' }), []);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && isOpen) {
      close();
      toggleRef.current?.focus();
    }
  };

  return (
    <header
      onKeyDown={handleKeyDown}
      className={`${isOnHero ? 'blue' : 'shadow-[0_1px_0_hsl(var(--border))]'} sticky top-0 z-50 bg-background text-foreground transition-colors duration-200`}
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-2">
        <a
          href="#hero"
          onClick={close}
          className="flex items-center gap-2.5 whitespace-nowrap py-2 font-display text-lg font-extrabold tracking-tight sm:text-xl"
        >
          <Mark />
          {profile.name}
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={activeSection === id ? 'true' : undefined}
              className="rounded-full px-4 py-2 text-base font-medium transition-colors hover:bg-secondary aria-[current]:bg-accent aria-[current]:text-accent-foreground"
            >
              {label}
            </a>
          ))}
          <ThemeButton />
          <a href="#contact" className={`${contactButton} ml-2 h-11 px-6 text-base`}>
            Contact
          </a>
        </nav>

        <div className="-mr-2.5 flex lg:hidden">
          <ThemeButton />
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            className={iconButton}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav id="mobile-menu" aria-label="Main" className="wrap pb-6 lg:hidden">
          {links.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={close}
              aria-current={activeSection === id ? 'true' : undefined}
              className="block border-t py-3.5 font-display text-xl font-bold aria-[current]:underline aria-[current]:decoration-2 aria-[current]:underline-offset-8"
            >
              {label}
            </a>
          ))}
          <a href="#contact" onClick={close} className={`${contactButton} mt-3 h-14 w-full text-lg`}>
            Contact
          </a>
        </nav>
      )}
    </header>
  );
}
