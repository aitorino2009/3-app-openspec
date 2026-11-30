import {elemento,tarjeta,ficha} from './tarjetas.js';
import {filtros} from './filtros.js';
const catalogo=document.querySelector('#catalogo'),estado=document.querySelector('#estado'),nav=document.querySelector('#paginacion'),dialogo=document.querySelector('#detalle'),detalle=document.querySelector('#contenido-detalle');
let pagina=1,criterios={},peticion,peticionDetalle;
async function consultar(params,signal){
 const r=await fetch('/api/juegos?'+new URLSearchParams(params),{signal});const datos=await r.json();if(!r.ok)throw new Error(datos.error||'Error de consulta');return datos;
}
async function abrir(id){
 peticionDetalle?.abort();const actual=new AbortController();peticionDetalle=actual;
 detalle.replaceChildren(elemento('p','Cargando ficha…'));if(!dialogo.open)dialogo.showModal();
 try{const juego=await consultar({id},actual.signal);if(!actual.signal.aborted)detalle.replaceChildren(ficha(juego));}catch(e){if(!actual.signal.aborted)detalle.replaceChildren(elemento('p',e.message));}
}
document.querySelector('#cerrar').onclick=()=>dialogo.close();dialogo.addEventListener('close',()=>peticionDetalle?.abort());
async function cargar(){
 peticion?.abort();const actual=new AbortController();peticion=actual;estado.textContent='Cargando videojuegos…';nav.replaceChildren();catalogo.replaceChildren();
 try{const datos=await consultar({...criterios,page:pagina},actual.signal);if(actual.signal.aborted)return;
 catalogo.replaceChildren(...datos.juegos.map(j=>tarjeta(j,abrir)));estado.textContent=datos.juegos.length?'Página '+pagina:'No se encontraron videojuegos.';
 const anterior=elemento('button','Anterior'),siguiente=elemento('button','Siguiente');anterior.disabled=!datos.anterior;siguiente.disabled=!datos.siguiente;
 anterior.onclick=()=>{pagina--;cargar();};siguiente.onclick=()=>{pagina++;cargar();};nav.append(anterior,siguiente);
 }catch(e){if(!actual.signal.aborted)estado.textContent=e.message;}
}
filtros(document.querySelector('#filtros'),nuevos=>{criterios=nuevos;pagina=1;cargar();});cargar();
