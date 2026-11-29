import { config } from '../../config';
import type { ApiProductDto } from '../../types/api';

export async function getProduct(slug: string): Promise<ApiProductDto> {
  const url = `${config.apiBaseUrl}/products/slug/clear-theme/${slug || 'Sneakers12'}?join=reviews`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to load product ${slug || 'Sneakers12'} (${response.status})`);
  }

  return (await response.json()) as ApiProductDto;
}
