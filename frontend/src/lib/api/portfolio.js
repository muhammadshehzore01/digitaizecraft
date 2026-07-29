import { apiFetch } from './client';


export const FALLBACK_PORTFOLIO = [];



export async function getPortfolio() {

  const data = await apiFetch('/portfolio');

  return Array.isArray(data)
    ? data
    : FALLBACK_PORTFOLIO;
}



export async function getPortfolioBySlug(slug) {

  const data = await apiFetch(`/portfolio/${slug}`);


  if (data && data.slug) {
    return data;
  }


  return FALLBACK_PORTFOLIO.find(
    item => item.slug === slug
  ) || null;
}
