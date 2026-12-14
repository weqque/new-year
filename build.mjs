import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8')
const standalone=read('index.html').replace(/<link rel="stylesheet" href="([^"]+)">/,(_,path)=>'<style>'+read(path)+'</style>')
.replace(/<script src="([^"]+)"><\/script>/g,(_,path)=>'<script>'+read(path).replace(/<\/script/ig,'<\\/script')+'</script>')
mkdirSync(new URL('dist/',import.meta.url),{recursive:true})
writeFileSync(new URL('dist/Наш год.html',import.meta.url),standalone)
