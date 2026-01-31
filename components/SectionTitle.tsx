
import React from 'react';

interface SectionTitleProps {
  subtitle: string;
  title: string;
  light?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ subtitle, title, light = false }) => {
  return (
    <div className="mb-16 text-center">
      <span className={`text-xs uppercase tracking-[0.3em] font-medium ${light ? 'text-stone-300' : 'text-stone-500'}`}>
        {subtitle}
      </span>
      <h2 className={`text-4xl md:text-5xl mt-4 font-serif italic ${light ? 'text-white' : 'text-stone-900'}`}>
        {title}
      </h2>
      <div className={`h-[1px] w-24 mx-auto mt-6 ${light ? 'bg-white/30' : 'bg-stone-300'}`}></div>
    </div>
  );
};
