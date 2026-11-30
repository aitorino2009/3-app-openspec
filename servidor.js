import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {consultar} from './api/juegos.js';
const archivos=new Map([['/',['index.html','text/html']],['/estilos.css',['estilos.css','text/css']],...['aplicacion','tarjetas','filtros'].map(n=>['/src/'+n+'.js',['src/'+n+'.js','text/javascript']])]);
createServer(async(req,res)=>{
 const ruta=new URL(req.url,'http://localhost').pathname;
 if(req.method!=='GET'){res.writeHead(405);return res.end();}
 if(ruta==='/api/juegos'){const [codigo,datos]=await consultar(req.url);res.writeHead(codigo,{'Content-Type':'application/json','Cache-Control':'no-store'});return res.end(JSON.stringify(datos));}
 const archivo=archivos.get(ruta);if(!archivo){res.writeHead(404);return res.end('No encontrado');}
 try{res.writeHead(200,{'Content-Type':archivo[1]+'; charset=utf-8','X-Content-Type-Options':'nosniff'});res.end(await readFile(new URL(archivo[0],import.meta.url)));}catch{res.end();}
}).listen(3000,'127.0.0.1',()=>console.log('http://localhost:3000'));
