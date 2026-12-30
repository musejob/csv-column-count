import{readFileSync}from'fs';
const s=readFileSync(process.argv[2]||0,'utf8');
const lines=s.split('\n');
if(lines.at(-1)==='')lines.pop();
const out=lines.map(raw=>{
  const line=raw.endsWith('\r')?raw.slice(0,-1):raw;
  let quoted=false,count=1;
  for(let i=0;i<line.length;i++){
    const ch=line[i];
    if(ch==='"'){
      if(quoted&&line[i+1]==='"')i++;
      else quoted=!quoted;
    }else if(ch===','&&!quoted)count++;
  }
  return count;
});
if(out.length)process.stdout.write(out.join('\n')+'\n');
