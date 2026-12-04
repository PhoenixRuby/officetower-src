import {rmSync} from 'node:fs';
rmSync(new URL('../site',import.meta.url),{recursive:true,force:true});console.log('site removed; model cache retained');
