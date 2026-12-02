export const getProductData = async (productId: string) => {
  const URL = `https://api.stripe.com/v1/products/${productId}`;
  try {
    const response = await fetch(URL, {
      headers: {
        Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
      },
    });
    if (!response.ok) {
      throw new Error("Failed to fetch product");
    }
    const product = await response.json();
    return product;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
};
