// D:\digitaizecraft\frontend\src\lib\api\services.js
import { apiFetch } from "./client";


export const FALLBACK_SERVICES = [];


export async function getServices() {

  console.log("GET SERVICES START");

  const data = await apiFetch("/services/", {
    revalidate: 0,
  });

  console.log("GET SERVICES DATA =", data);
  console.log("IS ARRAY =", Array.isArray(data));


  return Array.isArray(data)
    ? data
    : FALLBACK_SERVICES;

}



export async function getServiceBySlug(slug) {

  console.log("REQUESTING SERVICE:", slug);


  const data = await apiFetch(
    `/services/${slug}/`,
    {
      revalidate: 0,
    }
  );


  console.log("SERVICE RESPONSE:", data);


  if (data && data.slug) {
    return data;
  }


  return FALLBACK_SERVICES.find(
    service => service.slug === slug
  ) || null;

}