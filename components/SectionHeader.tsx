import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, centered = true, light = false }) => {
  return (
    <div className={`mb-16 ${centered ? 'text-center' : 'text-left'}`}>
      <h2 className={`text-4xl md:text-5xl font-extrabold mb-6 tracking-tight ${light ? 'text-white' : 'text-black'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-xl max-w-2xl ${centered ? 'mx-auto' : ''} leading-relaxed ${light ? 'text-slate-400' : 'text-slate-500'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;