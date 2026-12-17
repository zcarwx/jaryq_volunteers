import { useState } from 'react';

/**
 * <img> с запасным вариантом: если файла ещё нет (или он не загрузился),
 * вместо битой картинки показывается `fallback` (иконка, текст или null).
 */
export function BrandLogo({ src, alt = '', className = '', fallback = null, ...rest }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return fallback;

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}

export default BrandLogo;
