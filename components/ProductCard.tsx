import Link from "next/link";
import type { Product } from "@/lib/types";
import { won } from "@/lib/format";
import Thumb from "./Thumb";

export default function ProductCard({ product: p }: { product: Product }) {
  const badges = p.badges ? p.badges.split(",").filter(Boolean) : [];
  return (
    <Link className="product-card" href={`/product/${p.id}`}>
      <Thumb brand={p.brand} name={p.name} image={p.image} soldout={!p.stock} />
      <div className="card-body">
        <div className="card-brand">{p.brand}</div>
        <div className="card-name">{p.name}</div>
        <div className="card-price-row">
          <strong className="card-price">{won(p.price)}</strong>
          {badges.map((b) => (
            <span key={b} className={`badge badge-${b.toLowerCase()}`}>
              {b}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
