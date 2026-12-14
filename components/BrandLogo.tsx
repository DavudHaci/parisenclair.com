import type { Brand } from '@/data/brands';

export default function BrandLogo({ brand }: { brand: Brand }) {
  return (
    <div className="brand-logo">
      {brand.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={brand.logo} alt={`Logo ${brand.name}`} />
      ) : (
        <span className="wordmark">{brand.name}</span>
      )}
    </div>
  );
}
