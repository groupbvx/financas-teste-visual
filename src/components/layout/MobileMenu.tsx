'use client';

import Link from 'next/link';
import { NAV_ITEMS, CTAS } from '@/lib/constants';
import { Button } from '@/components/ui';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-muted shadow-lg">
      <nav className="flex flex-col p-4 space-y-4">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-foreground/80 hover:text-primary transition-colors font-medium py-2"
            onClick={onClose}
          >
            {item.label}
          </Link>
        ))}
        <div className="pt-4 border-t border-muted">
          <Button className="w-full" onClick={onClose}>
            {CTAS.primary}
          </Button>
        </div>
      </nav>
    </div>
  );
}
