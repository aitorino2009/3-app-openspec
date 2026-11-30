import {test} from 'node:test';
import assert from 'node:assert/strict';
import {consultar} from '../api/juegos.js';
test('No devuelve enlaces con secretos',async()=>{
 const [estado,dato]=await consultar('/api/juegos','secreto-de-prueba',async url=>{
 assert.equal(url.searchParams.get('key'),'secreto-de-prueba');
 return {ok:true,json:async()=>({results:[],next:'https://rawg.io/?key=secreto-de-prueba'})};
 });
 assert.equal(estado,200);assert.equal(dato.siguiente,true);assert.ok(!JSON.stringify(dato).includes('secreto-de-prueba'));
});
test('Gestiona 401 y 429',async()=>{
 for(const [codigo,esperado] of [[401,503],[429,429]]) assert.equal((await consultar('/api/juegos','prueba',async()=>({status:codigo})))[0],esperado);
});
test('Rechaza parámetros inválidos y clave ausente',async()=>{
 assert.equal((await consultar('/api/juegos?id=../../','prueba'))[0],400);
 assert.equal((await consultar('/api/juegos',''))[0],503);
});
