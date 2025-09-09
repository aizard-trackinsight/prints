import { Markdown } from './Markdown.jsx';
import { Codeblock } from './Codeblock.jsx';
import { Table } from './Table.jsx';
import { Screenshot } from './Screenshot.jsx';
import { PageBreak } from './PageBreak.jsx';
import { Header } from './Header.jsx';
import { Figure } from './Figure.jsx';

export function ContentFlow ({parts}) {
  
  let currentLevels = {

  };

  return <>
  
    {parts.map(part => {
      
      if (part.type=='header')  return <Header name={part.name||part.payload} content={part.payload} level={part.level}></Header>
      else if (part.type=='markdown') return <Markdown content={part.payload} columns={part.columns}></Markdown>
      else if (part.type=='table') return  <Figure title={part.figure}><Table rows={part.payload.rows} fields={part.payload.fields} ></Table></Figure>
      else if (part.type=='screenshot') return  <Figure title={part.figure}><Screenshot name={part.payload.name} ></Screenshot></Figure>
      else if (part.type=='code') return  <Figure title={part.figure}><Codeblock content={part.payload} ></Codeblock></Figure>
      else if (part.type=='pagebreak') return <PageBreak></PageBreak>
    }).map(e => {
      return <div className='my-2'>{e}</div>
    })}
  </>

}