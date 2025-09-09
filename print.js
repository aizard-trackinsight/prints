import { renderToString } from 'react-dom/server';
import * as fs from 'fs';

export function Print (Root,path) {
  
  const html = renderToString(Root);
  fs.writeFileSync(path,html);

}