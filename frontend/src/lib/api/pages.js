// D:\digitaizecraft\frontend\src\lib\api\pages.js

import { apiFetch } from "./client";


export async function getPages() {
  const response = await apiFetch("/pages/");

  if (!response) return [];

  return response.data || [];
}


export async function getPage(slug) {
  const response = await apiFetch(`/pages/${slug}/`);

  if (!response) return null;

  return response.data || response;
}


export async function getHomePageData() {
  return await getPage("home");
}


export async function getIndustryBySlug(slug) {
  const response = await apiFetch(`/pages/${slug}/`);

  if (!response) return null;

  return response.data || response;
}


export async function getLocationServicePage(locationSlug, serviceSlug) {
  const response = await apiFetch(
    `/pages/${locationSlug}/${serviceSlug}/`
  );

  if (!response) return null;

  return response.data || response;
}

export async function getIndustries() {
  const response = await apiFetch("/pages/?type=industry");

  if (!response) return [];

  return response.data || [];
}


