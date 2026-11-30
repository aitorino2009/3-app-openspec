import {elemento} from './tarjetas.js';
export function filtros(caja,cambiar){
 const form=elemento('form');form.id='filtros';
 const buscar=elemento('input');buscar.type='search';buscar.placeholder='Buscar videojuegos';buscar.maxLength=100;buscar.setAttribute('aria-label','Buscar por nombre');
 function selector(nombre,opciones){const s=elemento('select');s.setAttribute('aria-label',nombre);for(const [valor,texto] of opciones){const o=elemento('option',texto);o.value=valor;s.append(o);}return s;}
 const genero=selector('Género',[['','Todos los géneros'],['action','Acción'],['adventure','Aventura'],['role-playing-games-rpg','Rol'],['strategy','Estrategia'],['sports','Deportes'],['racing','Carreras']]);
 const plataforma=selector('Plataforma',[['','Todas las plataformas'],['4','PC'],['187','PlayStation 5'],['186','Xbox Series'],['7','Nintendo Switch']]);
 const aplicar=elemento('button','Buscar');aplicar.type='submit';form.append(buscar,genero,plataforma,aplicar);caja.replaceWith(form);
 const enviar=()=>cambiar({search:buscar.value.trim(),genres:genero.value,platforms:plataforma.value});form.addEventListener('submit',e=>{e.preventDefault();enviar();});genero.addEventListener('change',enviar);plataforma.addEventListener('change',enviar);
}
