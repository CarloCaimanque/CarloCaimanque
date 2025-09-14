import { getStore } from "@netlify/blobs";

export const handler = async () => {
  // Configura las opciones para el entorno local
  const options = {};
  if (process.env.NETLIFY_SITE_ID && process.env.NETLIFY_BLOBS_TOKEN) {
    options.siteID = process.env.NETLIFY_SITE_ID;
    options.token = process.env.NETLIFY_BLOBS_TOKEN;
  }

  const store = getStore("datos-matriz", options);
  const datos = await store.get("estado-actual", { type: "json" });

  return {
    statusCode: 200,
    body: JSON.stringify(datos || {}), // Devuelve {} si no hay nada guardado aún
  };
};