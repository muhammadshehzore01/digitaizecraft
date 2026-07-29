// D:\digitaizecraft\frontend\src\app\locations\[slug]\page.jsx
import LocationPageClient from "./LocationPageClient";


export default function Page({ params }) {

  return (
    <LocationPageClient
      slug={params.slug}
    />
  );

}