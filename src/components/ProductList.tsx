import type { Product } from "../dto/Products";
import { PRODUCTS } from "../utils/Products";
import { capitalize, toLowerCaseSafe, truncate, formatPrice } from "../utils/textUtils";

export default function ProductList() {
  return (
    <ul>
      {PRODUCTS.map((product: Product) => (
        <li key={product.id}>
          {capitalize(product.name)} - {toLowerCaseSafe(product.brand)} -{" "}
          {formatPrice(product.price.amount, product.price.currency)}
        </li>
      ))}
    </ul>
  );
}
