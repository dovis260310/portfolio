import { build } from 'esbuild';
import { readFileSync } from 'node:fs';
// Ship just the two effects used by this theme.
const result = await build({
  stdin:{contents:"export { createShader } from 'shaders/js';",resolveDir:process.cwd()},
  outfile:'heat.js', format:'esm', bundle:true, minify:true, target:'es2022',
  metafile:true,
  plugins:[{name:'ember-layers',setup(builder){
    builder.onLoad({filter:/core\/shaderRegistry\.js$/},({path})=>{
      const lines=readFileSync(path,'utf8').split('\n');
      const contents=lines.filter(line=>!/(^import .*from "\.\/shaders\/|^\s*\w+: componentDefinition)/.test(line)||/ImageTexture|FlowField/.test(line)).join('\n');
      return {contents};
    });
  }}]
});
console.log([...new Set(Object.keys(result.metafile.inputs).map(k=>k.split('/')[1]))]);
