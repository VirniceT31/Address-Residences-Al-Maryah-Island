import {readFile,writeFile,mkdir,cp} from 'node:fs/promises';
await mkdir('dist',{recursive:true});await cp('public','dist',{recursive:true});
const host=process.env.VERCEL_ENV==='production'?(process.env.VERCEL_PROJECT_PRODUCTION_URL||process.env.VERCEL_URL):process.env.VERCEL_URL;
if(host){for(const name of ['index','presentation']){const file=`dist/${name}.html`;const html=await readFile(file,'utf8');await writeFile(file,html.replaceAll(/https:\/\/raw\.githubusercontent\.com\/[^"<>]+\/public\/img\/share\.jpg/g,`https://${host}/img/share.jpg`));}}
