export async function consultar(url, clave = process.env.RAWG_API_KEY, pedir = fetch) {
  if (!clave) return [503,{error:'Falta configurar la clave del servidor.'}];
  const q = new URL(url, 'http://localhost').searchParams;
  const id = q.get('id');
  const pagina = q.get('page') || '1';
  const busqueda = q.get('search') || '';
  const genero = q.get('genres') || '';
  const plataforma = q.get('platforms') || '';
  if ((id !== null && !/^\d{1,9}$/.test(id)) || !/^\d{1,3}$/.test(pagina) || Number(pagina)<1 || busqueda.length>100 || !/^[a-z0-9-]{0,40}$/.test(genero) || !/^\d{0,6}$/.test(plataforma)) return [400,{error:'Parámetros inválidos.'}];
  const destino = new URL('https://api.rawg.io/api/games'+(id ? '/'+id : ''));
  destino.searchParams.set('key',clave);
  if (!id) {
    for (const [k,v] of Object.entries({page:pagina,page_size:'20',ordering:'-added',search:busqueda,genres:genero,platforms:plataforma})) if(v) destino.searchParams.set(k,v);
  }
  try {
    const respuesta = await pedir(destino,{signal:AbortSignal.timeout(8000),redirect:'error'});
    if (respuesta.status===401 || respuesta.status===403) return [503,{error:'Credenciales de RAWG no válidas.'}];
    if (respuesta.status===429) return [429,{error:'Límite de consultas alcanzado. Inténtalo más tarde.'}];
    if (!respuesta.ok) return [respuesta.status===404?404:502,{error:'No se pudo consultar RAWG.'}];
    const datos=await respuesta.json();
    const limpiar=g=>({id:g.id,nombre:g.name,portada:g.background_image,metacritic:g.metacritic,plataformas:(g.platforms||[]).map(p=>p.platform.name),descripcion:g.description_raw||'',fecha:g.released});
    return [200,id?limpiar(datos):{juegos:datos.results.map(limpiar),siguiente:Boolean(datos.next),anterior:Boolean(datos.previous)}];
  } catch {return [502,{error:'Servicio de videojuegos no disponible.'}];}
}
export default async function controlador(req,res){
  if(req.method!=='GET'){res.setHeader('Allow','GET');return res.status(405).json({error:'Método no permitido.'});}
  const [estado,datos]=await consultar(req.url);
  res.setHeader('Cache-Control',estado===200?'public, s-maxage=60':'no-store');
  return res.status(estado).json(datos);
}
