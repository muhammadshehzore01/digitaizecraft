import { apiFetch } from './client';


export const FALLBACK_SERVICES = [];



export async function getServices() {

  const data = await apiFetch('/services/');


  return Array.isArray(data)
    ? data
    : FALLBACK_SERVICES;

}



export async function getServiceBySlug(slug) {
  console.log("REQUESTING:", slug);


  const data = await apiFetch(
    `/services/${slug}/`
  );

  console.log("RETURNED:", data);

  if (data && data.slug) {

    return data;

  }


  return FALLBACK_SERVICES.find(
    service => service.slug === slug
  ) || null;


}
