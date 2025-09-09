import { renderToString } from 'react-dom/server';
import * as fs from 'node:fs';

export function Print (Root,path) {
  
  const html = renderToString(Root);
  fs.writeFileSync(path,html);
}

export {Document, Footer} from './Document.jsx';
export {ContentFlow} from './components/ContentFlow.jsx';
export {Codeblock} from './components/Codeblock.jsx';
export {Figure} from './components/Figure.jsx';
export {Header} from './components/Header.jsx';
export {Markdown} from './components/Markdown.jsx';
export {PageBreak} from './components/PageBreak.jsx';
export {Diagram} from './components/Diagram.jsx';
export {Screenshot} from './components/Screenshot.jsx';
export {Splash} from './components/Splash.jsx';
export {KVTable} from './components/KVTable.jsx'
export {Table} from './components/Table.jsx'