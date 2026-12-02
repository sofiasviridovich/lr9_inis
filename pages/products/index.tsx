import { useEffect, useState } from "react";
import type { GetServerSideProps } from "next";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { loadCatalogFromApi } from "@/lib/catalogApi";
import { getProducts, type Product } from "@/lib/products";

type CatalogPageProps = {
  products: Product[];
  renderedAt: string;
  renderedAtLabel: string;
};

export default function CatalogPage({
  products,
  renderedAt,
  renderedAtLabel,
}: CatalogPageProps) {
  const [items, setItems] = useState(products);
  const [fromApi, setFromApi] = useState(false);

  useEffect(() => {
    let active = true;

    loadCatalogFromApi()
      .then((nextProducts) => {
        if (!active || nextProducts.length === 0) return;
        setItems(nextProducts);
        setFromApi(true);
      })
      .catch(() => {
        // API магазина недоступен: на странице остаются товары, отданные сервером.
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <Layout
      title="Каталог — DigitalStore"
      description="Актуальные цены и наличие цифровых товаров."
    >
      <div className="container py-4 py-md-5">
        <div className="row mb-4">
          <div className="col-12">
            <h1 className="h3 fw-bold mb-1">Каталог цифровых товаров</h1>
            <p className="text-body-secondary mb-3">Онлайн-курсы по дизайну и вёрстке</p>
            <p className="render-note mb-0">
              Страница сформирована на сервере: <time dateTime={renderedAt}>{renderedAtLabel}</time>
            </p>
            {fromApi && (
              <p className="render-note mt-3 mb-0" data-testid="catalog-source">
                Данные каталога получены из API
              </p>
            )}
          </div>
        </div>

        <div className="row g-4">
          {items.map((product) => (
            <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps<CatalogPageProps> = async () => {
  const now = new Date();

  return {
    props: {
      products: getProducts(),
      renderedAt: now.toISOString(),
      renderedAtLabel: now.toLocaleString("ru-RU", { timeZone: "Europe/Minsk" }),
    },
  };
};