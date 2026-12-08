type CountryFlagProps = {
  code: string;
  image?: string;
  alt?: string;
  className?: string;
};

function flagEmoji(code: string) {
  const normalizedCode = code.toUpperCase();
  if (!/^[A-Z]{2}$/.test(normalizedCode)) return '🏳️';
  return [...normalizedCode]
    .map((letter) => String.fromCodePoint(letter.charCodeAt(0) + 127397))
    .join('');
}

export function CountryFlag({ code, image, alt = '', className = '' }: CountryFlagProps) {
  const source = image || (code ? `/flags/${code.toLowerCase()}.png` : '');

  return (
    <span className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-white ${className}`}>
      <span aria-hidden="true" className="select-none text-xl leading-none">{flagEmoji(code)}</span>
      {source && (
        <img
          src={source}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={(event) => { event.currentTarget.style.display = 'none'; }}
          className="absolute inset-0 h-full w-full object-contain"
        />
      )}
    </span>
  );
}