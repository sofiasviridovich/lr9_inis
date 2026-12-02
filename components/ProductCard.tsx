import { useState } from "react";
import Link from "next/link";
import QuantitySelector from "@/components/QuantitySelector";
import Rating from "@/components/Rating";
import { useCart } from "@/context/CartContext";
import { formatStock, type Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const available = product.stock > 0;

  return (
    <article className="card h-100 border-0 shadow-sm product-card">
      <Link href={`/products/${product.id}`}>
        <img
          className="card-img-top product-card__image"
          src={product.imageUrl}
          alt={product.name}
        />
      </Link>

      <div className="card-body d-flex flex-column align-items-center text-center gap-2">
        <h2 className="card-title h5 fw-bold mb-0">
          <Link href={`/products/${product.id}`} className="product-card__title">
            {product.name}
          </Link>
        </h2>
        <p className="card-text text-body-secondary small mb-0">{product.description}</p>
        <Rating value={product.rating} />
        <p className={`small mb-0 ${available ? "text-success" : "text-danger"}`}>
          {formatStock(product.stock)}
        </p>

        <div className="d-flex flex-wrap align-items-center justify-content-center gap-3 mt-2 w-100">
          <span className="fs-5 fw-bold">{product.price}$</span>

          <QuantitySelector value={quantity} onChange={setQuantity} />
        </div>
      </div>

      <div className="card-footer border-0 bg-transparent pt-0 pb-3 px-3">
        <div className="d-grid gap-2">
          <button
            className="btn btn-outline-primary"
            type="button"
            onClick={() => addItem(product, quantity)}
            disabled={!available}
          >
            Добавить в корзину
          </button>
          <Link href={`/products/${product.id}`} className="btn btn-primary">
            Подробнее
          </Link>
        </div>
      </div>
    </article>
  );
}
