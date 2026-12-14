export type ButtonProps = {
  onClick?: () => void;
  children?: React.ReactNode;
};

export type StripeProduct = {
  id: string;
  active: boolean;
  default_price: string | null;
  description: string | null;
  images: string[];
  name: string;
};

export type StripePrice = {
  id: string;
  active: boolean;
  currency: string;
  product: string;
  unit_amount: number | null;
  unit_amount_decimal: string | null;
};

export type StripeListResponse<T> = {
  data: T[];
};

export type ProductsData = {
  products: StripeProduct[];
  prices: StripePrice[];
};

export type ProductCardProps = {
  product: StripeProduct;
  price: StripePrice | null;
};

export interface CartItem extends StripeProduct, StripePrice {
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}
