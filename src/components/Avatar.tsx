import React from 'react';
import type { Player } from '../data/players';

interface AvatarProps {
  player: Player;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showName?: boolean;
  highlight?: boolean;
  dimmed?: boolean;
  badgeText?: string;
  onClick?: () => void;
}

const SIZE_MAP = {
  xs: 'w-9 h-9 rounded-lg',
  sm: 'w-12 h-12 rounded-xl',
  md: 'w-16 h-16 rounded-2xl',
  lg: 'w-24 h-24 rounded-2xl',
  xl: 'w-32 h-32 rounded-3xl',
};

export const Avatar: React.FC<AvatarProps> = ({
  player,
  size = 'md',
  showName = false,
  highlight = false,
  dimmed = false,
  badgeText,
  onClick,
}) => {
  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`group relative inline-flex flex-col items-center gap-1.5 select-none transition-transform duration-150 ${
        onClick ? 'cursor-pointer active:scale-95' : ''
      } ${dimmed ? 'opacity-40 grayscale' : ''}`}
    >
      <div className="relative">
        <div
          className={`relative overflow-hidden bg-[#16142e] border-2 transition-all ${SIZE_MAP[size]} ${
            highlight
              ? 'border-amber-400 shadow-[0_0_20px_rgba(245,197,66,0.45)] scale-105'
              : player.isBirthday
              ? 'border-pink-400/80 shadow-[0_0_16px_rgba(244,114,182,0.35)]'
              : 'border-white/20 shadow-[0_4px_0_rgba(0,0,0,0.5)]'
          }`}
        >
          <img
            src={player.avatar}
            alt={player.name}
            className="w-full h-full object-cover pixelated"
            draggable={false}
          />
          {badgeText && (
            <span className="absolute bottom-0 inset-x-0 bg-black/75 text-[10px] font-bold text-amber-300 text-center py-0.5 leading-none tracking-wide uppercase">
              {badgeText}
            </span>
          )}
        </div>
        {player.isBirthday && size !== 'xs' && (
          <span
            className="absolute -top-2 -right-2 bg-pink-500 border border-amber-300 text-[11px] leading-none px-1.5 py-1 rounded-full shadow-md"
            title="Solenizant — Sto lat Kuba!"
          >
            🎂
          </span>
        )}
      </div>
      {showName && (
        <span
          className={`text-xs font-bold tracking-tight text-center leading-tight max-w-[82px] truncate ${
            highlight ? 'text-amber-300' : 'text-slate-200'
          }`}
        >
          {player.shortName}
        </span>
      )}
    </Wrapper>
  );
};
