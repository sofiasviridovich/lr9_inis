import { useState } from "react";
import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import QuantitySelector from "@/components/QuantitySelector";
import Rating from "@/components/Rating";
import { useCart } from "@/context/CartContext";
import { formatStock, getProductById, getProducts, type Product } from "@/lib/products";

type ProductPageProps = {
  product: Product;
  builtAt: string;
  builtAtLabel: string;
};

export default function ProductPage({ product, builtAt, builtAtLabel }: ProductPageProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const available = product.stock > 0;

  return (
    <Layout
      title={`${product.name} — DigitalStore`}
      description={product.description}
    >
      <div className="container py-4 py-md-5">
        <Link href="/products" className="btn btn-link text-white px-0 mb-3">
          ← К каталогу
        </Link>

        <article className="row g-4 align-items-start">
          <div className="col-lg-6">
            <img
              className="product-detail__image"
              src={product.imageUrl}
              alt={product.name}
            />
          </div>
          <div className="col-lg-6">
            <h1 className="h2 fw-bold mb-2">{product.name}</h1>
            <Rating value={product.rating} />
            <p className="text-body-secondary mt-3 mb-3">{product.description}</p>
            <p className={`fw-semibold ${available ? "text-success" : "text-danger"}`}>
              {formatStock(product.stock)}
            </p>
            <p className="display-6 fw-bold mb-4">{product.price}$</p>

            <div className="mb-4">
              <QuantitySelector value={quantity} onChange={setQuantity} size="md" />
            </div>

            <div className="d-grid gap-2 d-sm-flex">
              <button
                className="btn btn-outline-primary flex-fill"
                type="button"
                onClick={() => addItem(product, quantity)}
                disabled={!available}
              >
                Добавить в корзину
              </button>
              <button className="btn btn-primary flex-fill" type="button" disabled={!available}>
                Buy Now
              </button>
            </div>

            <p className="render-note mt-4 mb-0">
              Страница создана при сборке проекта: <time dateTime={builtAt}>{builtAtLabel}</time>
            </p>
          </div>
        </article>
      </div>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: getProducts().map((product) => ({
      params: { id: String(product.id) },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<ProductPageProps> = async (context) => {
  const id = Number(context.params?.id);
  const product = getProductById(id);

  if (!product) {
    return { notFound: true };
  }

  const builtAt = new Date();

  return {
    props: {
      product,
      builtAt: builtAt.toISOString(),
      builtAtLabel: builtAt.toLocaleString("ru-RU", { timeZone: "Europe/Minsk" }),
    },
  };
};