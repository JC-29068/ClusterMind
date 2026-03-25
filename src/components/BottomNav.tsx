import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, PlusCircle, Compass, Lightbulb, User } from 'lucide-react';
import { clsx } from 'clsx';

export function BottomNav() {
  const navItems = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/log', icon: PlusCircle, label: 'Log' },
    { to: '/explore', icon: Compass, label: 'Explore' },
    { to: '/insights', icon: Lightbulb, label: 'Insights' },
    { to: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="absolute bottom-0 w-full bg-white border-t border-gray-100 px-6 py-4 pb-6 sm:pb-4 flex justify-between items-center z-50">
      {navItems.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            clsx(
              'flex flex-col items-center gap-1 transition-colors',
              isActive ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
            )
          }
        >
          <Icon size={24} strokeWidth={2.5} />
          <span className="text-[10px] font-medium">{label}</span>
        </NavLink>
      ))}
    </div>
  );
}
