// D:\digitaizecraft\frontend\src\lib\api\client.js
/**
 * Centralized API Client for Django REST API Integration
 */

import { API_BASE_URL } from "./config";


export async function apiFetch(endpoint, options = {}) {

  const {
    revalidate = 3600,
    headers = {},
    ...rest
  } = options;


  try {

    const url = endpoint.startsWith("http")
      ? endpoint
      : `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;


    const res = await fetch(url, {

      ...rest,

      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...headers,
      },


      next: {
        revalidate,
      },


      cache: revalidate === 0
        ? "no-store"
        : "force-cache",

    });



    if (!res.ok) {

      console.warn(
        `[API Warning] ${res.status} ${res.statusText} ${url}`
      );

      return null;
    }



    if (res.status === 204) {
      return null;
    }



    const json = await res.json();



    console.log(
      "[API RESPONSE]",
      url,
      json
    );



    /*
      Django custom response:

      {
        success:true,
        data:{}
      }

      return only data object
    */

    if (
      json &&
      json.success === true &&
      json.data !== undefined
    ) {

      return json.data;

    }



    /*
      DRF pagination
    */

    if (
      json &&
      Array.isArray(json.results)
    ) {

      return json.results;

    }



    return json;


  } catch(error) {


    console.error(
      `[API Error] ${endpoint}`,
      error
    );


    return null;

  }

}


export default apiFetch;