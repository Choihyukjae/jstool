import { BRAND_COLORS } from "@/lib/categories";

export default function Thumb({
  brand,
  name,
  image,
  soldout,
}: {
  brand: string;
  name: string;
  image?: string | null;
  soldout?: boolean;
}) {
  const color = BRAND_COLORS[brand] ?? "#475569";
  const initial = brand.split("/")[0].slice(0, 2).toUpperCase();
  return (
    <div className="thumb">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt={name} loading="lazy" />
      ) : (
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <rect width="100" height="100" fill={color} opacity="0.08" />
          <text
            x="50"
            y="54"
            textAnchor="middle"
            fontSize="26"
            fontWeight="800"
            fill={color}
            opacity="0.45"
            fontFamily="sans-serif"
          >
            {initial}
          </text>
        </svg>
      )}
      {soldout && <div className="soldout">품절</div>}
    </div>
  );
}
