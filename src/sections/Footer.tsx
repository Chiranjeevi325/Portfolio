import { ArrowUp } from 'lucide-react';
import { profile } from '@/data/resume';

export function Footer() {
  return (
    <footer className="blue bg-background pb-8 text-base text-foreground">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-1 border-t pt-6">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#hero" className="inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline">
          Back to top
          <ArrowUp aria-hidden="true" className="size-5" />
        </a>
      </div>
    </footer>
  );
}
