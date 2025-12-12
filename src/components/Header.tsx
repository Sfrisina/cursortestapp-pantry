'use client';

import { ThemeToggle } from './ThemeToggle';

interface IconProps {
  className?: string;
}

const ChefHatIcon = ({ className }: IconProps) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M6 12c.93 0 1.785-.256 2.525-.691l.075-.044a4 4 0 0 1 4.11-.204l.119.076A4 4 0 0 1 14 12"/>
    <path d="M2 6c0-.472.202-.9.528-1.202a2 2 0 0 1 2.315-.146l.21.11A2 2 0 0 1 6 6v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"/>
    <path d="M14 6c0-.472.202-.9.528-1.202a2 2 0 0 1 2.315-.146l.21.11A2 2 0 0 1 18 6v12a2 2 0 0 1-2 2h-.5a2 2 0 0 1-2-2z"/>
    <path d="M8.5 12c0 1.38.5 2 1.5 2s1.5-.62 1.5-2-.5-2-1.5-2-1.5.62-1.5 2z"/>
  </svg>
);

const RefrigeratorIcon = ({ className }: IconProps) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="5" y="2" width="14" height="20" rx="2"/>
    <path d="M9 2v20"/>
    <path d="M13 6h2"/>
    <path d="M13 10h2"/>
    <circle cx="9" cy="16" r="1"/>
  </svg>
);

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <ChefHatIcon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">PantryTracker</h1>
                <p className="text-xs text-muted-foreground hidden sm:block">
                  Smart inventory management
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a
              href="#pantry"
              className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              <ChefHatIcon />
              <span>Pantry</span>
            </a>
            <a
              href="#refrigerator"
              className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              <RefrigeratorIcon />
              <span>Fridge</span>
            </a>
          </nav>

          {/* Theme Toggle */}
          <div className="flex items-center">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
