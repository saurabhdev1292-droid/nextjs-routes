export default function Product({
  params,
}: {
  params: { product: string };
}) {
  return (
    <main>
      <h1>Product: {params.product}</h1>
      <p>
        Dynamic segment <code>[product]</code> inside the (marketing) group.
      </p>
      <a href="/products">← back to products</a>
    </main>
  );
}
