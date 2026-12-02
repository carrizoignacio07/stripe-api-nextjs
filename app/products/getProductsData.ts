import { cacheLife, cacheTag } from "next/cache";
import type {
  ProductsData,
  StripeListResponse,
  StripePrice,
  StripeProduct,
} from "@/app/types";

const PRODUCTS_URL = `https://api.stripe.com/v1/products`;
const PRICES_URL = `https://api.stripe.com/v1/prices`;

export const getProductsData = async (): Promise<ProductsData> => {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is not configured.");
  }

  return getProductsDataCached(secretKey);
};

const getProductsDataCached = async (
  secretKey: string,
): Promise<ProductsData> => {
  "use cache";
  cacheLife("hours");
  cacheTag("products", "prices");

  const headers = {
    Authorization: `Bearer ${secretKey}`,
  };
  const [productsResponse, pricesResponse] = await Promise.all([
    fetch(PRODUCTS_URL, { headers }),
    fetch(PRICES_URL, { headers }),
  ]);

  if (!productsResponse.ok) {
    throw new Error(
      `Failed to fetch products (HTTP ${productsResponse.status}).`,
    );
  }
  if (!pricesResponse.ok) {
    throw new Error(`Failed to fetch prices (HTTP ${pricesResponse.status}).`);
  }

  const [productList, priceList]: [
    StripeListResponse<StripeProduct>,
    StripeListResponse<StripePrice>,
  ] = await Promise.all([productsResponse.json(), pricesResponse.json()]);

  return { products: productList.data, prices: priceList.data };
};
