import { getStore } from "@netlify/blobs";

export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }
  
  const datosImportados = JSON.parse(event.body);
  
  // Configura las opciones para el entorno local
  const options = {};
  if (process.env.NETLIFY_SITE_ID && process.env.NETLIFY_BLOBS_TOKEN) {
    options.siteID = process.env.NETLIFY_SITE_ID;
    options.token = process.env.NETLIFY_BLOBS_TOKEN;
  }
  
  const store = getStore("datos-matriz", options);

  // Guarda los datos importados, sobreescribiendo lo que haya
  await store.setJSON("estado-actual", datosImportados);

  return {
    statusCode: 200,
    body: JSON.stringify({ message: "¡Datos importados con éxito a Netlify Blobs!" }),
  };
};