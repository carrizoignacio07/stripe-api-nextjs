import { cacheLife, cacheTag } from "next/cache";

const API_URL = "https://dummyjson.com";
const PRODUCTS_PER_PAGE = 12;

export type ProductReview = {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
};

export type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand?: string;
  sku: string;
  weight: number;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: ProductReview[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
  };
  images: string[];
  thumbnail: string;
};

export type ProductSummary = Pick<
  Product,
  | "id"
  | "title"
  | "description"
  | "category"
  | "price"
  | "discountPercentage"
  | "rating"
  | "stock"
  | "brand"
  | "thumbnail"
>;

export type ProductsResponse<TProduct = Product> = {
  products: TProduct[];
  total: number;
  skip: number;
  limit: number;
};

export type ProductsPage = {
  products: ProductSummary[];
  total: number;
  page: number;
  totalPages: number;
};

const PRODUCT_SUMMARY_FIELDS = [
  "id",
  "title",
  "description",
  "category",
  "price",
  "discountPercentage",
  "rating",
  "stock",
  "brand",
  "thumbnail",
].join(",");

export async function getProductsPage(
  requestedPage: number,
): Promise<ProductsPage> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const page =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const skip = (page - 1) * PRODUCTS_PER_PAGE;

  const response = await fetch(
    `${API_URL}/products?limit=${PRODUCTS_PER_PAGE}&skip=${skip}&select=${PRODUCT_SUMMARY_FIELDS}`,
  );

  if (!response.ok) {
    throw new Error(
      `No se pudieron obtener los productos (HTTP ${response.status}).`,
    );
  }

  const data: ProductsResponse<ProductSummary> = await response.json();
  const totalPages = Math.max(1, Math.ceil(data.total / PRODUCTS_PER_PAGE));

  return {
    products: data.products,
    total: data.total,
    page,
    totalPages,
  };
}

export async function getProductIds() {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const response = await fetch(`${API_URL}/products?limit=0&select=id`);

  if (!response.ok) {
    throw new Error(
      `No se pudieron obtener los identificadores (HTTP ${response.status}).`,
    );
  }

  const data: ProductsResponse<Pick<Product, "id">> = await response.json();

  return data.products.map((product) => product.id);
}

export async function getProduct(id: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("products", `product-${id}`);

  const response = await fetch(`${API_URL}/products/${id}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `No se pudo obtener el producto ${id} (HTTP ${response.status}).`,
    );
  }

  const product: Product = await response.json();

  return product;
}

export const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function getOriginalPrice(
  product: Pick<Product, "price" | "discountPercentage">,
) {
  if (product.discountPercentage <= 0) {
    return null;
  }

  return product.price / (1 - product.discountPercentage / 100);
}
