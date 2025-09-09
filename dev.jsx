
// import {Print} from './print'
// import {Document} from './Document'
import { Document, Print } from './index';
import { PageBreak } from './components/PageBreak';
import { ContentFlow } from './components/ContentFlow';

Print(
  <Document title={'Doc'}>
    <div className='text-6xl mt-96'>My Document</div>
    <PageBreak></PageBreak>
    <ContentFlow parts={
      [
        {type:'markdown',columns: 2, payload:`Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum`},
        {type:'table', payload:{rows:[{name:'Arnaud'}], fields:[{key:'name',label:'Name'}]}}
      ]

    }></ContentFlow>
    
    </Document>
,'tmp/doc.html');