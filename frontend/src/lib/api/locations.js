import { apiFetch } from './client';


export const FALLBACK_LOCATIONS = [];


export async function getLocations() {

  const data = await apiFetch('/locations/');

  return Array.isArray(data)
    ? data
    : FALLBACK_LOCATIONS;
}



export async function getLocationBySlug(slug) {

  const data = await apiFetch(`/locations/${slug}/`);


  if (data && data.slug) {
    return data;
  }


  return FALLBACK_LOCATIONS.find(
    location => location.slug === slug
  ) || null;
}
