// D:\digitaizecraft\frontend\src\lib\api\locations.js
import { apiFetch } from "./client";


export const FALLBACK_LOCATIONS = [];


export async function getLocations() {

  console.log("GET LOCATIONS START");

  const data = await apiFetch("/locations/", {
    revalidate: 0,
  });

  console.log("GET LOCATIONS DATA =", data);
  console.log("IS ARRAY =", Array.isArray(data));


  return Array.isArray(data)
    ? data
    : FALLBACK_LOCATIONS;

}



export async function getLocationBySlug(slug) {

  console.log("REQUESTING LOCATION:", slug);


  const data = await apiFetch(
    `/locations/${slug}/`,
    {
      revalidate: 0,
    }
  );


  console.log("LOCATION RESPONSE:", data);


  if (data && data.slug) {
    return data;
  }


  return FALLBACK_LOCATIONS.find(
    location => location.slug === slug
  ) || null;

}