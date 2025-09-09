import { Markdown } from "./Markdown.jsx";
import {PageBreak} from './PageBreak.jsx';

import * as _ from 'lodash';

function TablePart ({lineNumber=false, rows, fields, tableClasses, tdClasses}) {

  let _fields = [{key:'lineNumber',label:'#'}].concat(fields);

  return <table className={tableClasses.join(' ')}>
      <thead>
        <tr>{_fields.map(f => <th style={{background:"rgb(247, 243, 252)"}} className="p-2 text-xs border text-left">{f.label||f.key}</th>)}</tr>
      </thead>
      <tbody>
      {rows.map((row,i) => {
        row.lineNumber = i+1;
        return <tr>
          {_fields.map(f => {
            
            let baseClass = ['border','border-gray-200','align-top'];
            let moreClass = [].concat(tdClasses);
            
            if (['codename','rule','freqRule'].indexOf(f.key)!=-1) moreClass.push('text-nowrap')
            let v = row[f.key];
            if (v) {
              if (f.format=='markdown') {
                v = <Markdown compressed={true} content={v}></Markdown>
              }
            }
            if (f.classes) {
              moreClass = f.classes;
            }

            let classes = baseClass.concat(moreClass);

            return <td className={classes.join(' ')}>{v}</td>
          })}
        </tr>
      })}
      </tbody>
    </table>
}

export function Table ({rows,fields, fullWidth=false, breakOn=100, tdClasses=["p-2","text-xs"]}) {

  let tableClasses = [];
  if (fullWidth) {
    tableClasses.push('w-full');
  }

  let part1 = rows.filter((r,i) => i <= breakOn);
  let part2 = rows.filter((r,i) => i > breakOn);
  
  return <div className="my-4">
      <TablePart rows={part1} fields={fields}  tableClasses={tableClasses} tdClasses={tdClasses}></TablePart>
      {part2.length ==0 ? "" :
        <>
          <PageBreak></PageBreak>
          <TablePart rows={part2} fields={fields} tableClasses={tableClasses}  tdClasses={tdClasses}></TablePart>
        </>
      }
  </div>
}