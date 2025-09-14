export const handler = async (event) => {
  // Solo se aceptan peticiones de tipo POST para más seguridad
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    // Extrae la contraseña que el usuario envió desde el navegador
    const { password } = JSON.parse(event.body);
    
    // Compara de forma segura la contraseña enviada con la variable de entorno
    // process.env.APP_PASSWORD es como Netlify le da acceso a la función al secreto
    if (password === process.env.APP_PASSWORD) {
      // Si la contraseña es correcta, envía una respuesta de éxito (código 200)
      return {
        statusCode: 200,
        body: JSON.stringify({ success: true }),
      };
    } else {
      // Si es incorrecta, envía una respuesta de "No Autorizado" (código 401)
      return {
        statusCode: 401,
        body: JSON.stringify({ success: false, message: 'Contraseña incorrecta' }),
      };
    }
  } catch (error) {
    // Si algo sale mal en el servidor, envía un error genérico
    return { statusCode: 500, body: JSON.stringify({ error: 'Error interno del servidor' }) };
  }
};