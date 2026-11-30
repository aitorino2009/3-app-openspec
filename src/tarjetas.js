export function elemento(etiqueta,texto,clase){
 const e=document.createElement(etiqueta);if(texto!=null)e.textContent=String(texto);if(clase)e.className=clase;return e;
}
export function portada(juego){
 const caja=elemento('div',null,'portada');
 try{const u=new URL(juego.portada);if(u.protocol==='https:'&&u.hostname==='media.rawg.io'){const img=elemento('img');img.src=u.href;img.alt='';img.loading='lazy';img.referrerPolicy='no-referrer';caja.append(img);}}catch{}
 return caja;
}
export function tarjeta(juego,abrir){
 const a=elemento('article',null,'tarjeta');const cuerpo=elemento('div',null,'cuerpo');
 cuerpo.append(elemento('h2',juego.nombre),elemento('p','Metacritic: '+(juego.metacritic??'Sin nota'),'nota'),elemento('p',(juego.plataformas||[]).join(' · ')||'Sin plataformas'));
 const boton=elemento('button','Ver ficha');boton.addEventListener('click',()=>abrir(juego.id));cuerpo.append(boton);a.append(portada(juego),cuerpo);return a;
}
export function ficha(juego){const f=elemento('section');f.append(portada(juego),elemento('h2',juego.nombre),elemento('p','Lanzamiento: '+(juego.fecha||'Sin fecha')),elemento('p','Metacritic: '+(juego.metacritic??'Sin nota')),elemento('p',(juego.plataformas||[]).join(' · ')),elemento('p',juego.descripcion||'Sin descripción'));return f;}
