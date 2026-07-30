import { MEDIA_BASE_URL } from "./config";


export function getMediaUrl(path) {

  if (!path) {
    return null;
  }


  if (path.startsWith("http")) {
    return path;
  }


  return `${MEDIA_BASE_URL}${path}`;

}


export default getMediaUrl;