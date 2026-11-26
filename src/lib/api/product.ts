import { config } from "../../config";

export const getProduct = async (slug: string) => {
  const URL =
    `${config.apiBaseUrl}/products/slug/clear-theme/${slug || 'Sneakers12'}?join=reviews`;
  try {
    const res = await fetch(URL);
    const json = await res.json();
    return json;
  } catch (error) {
    return error;
  }
};
