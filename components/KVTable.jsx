export function KVTable ({keys, values}) {

  return <div className="py-3">
    <table className='w-full'>
      <tbody>
        {keys.map( (k,i) => {
          return <tr>
            <td style={{background:"rgb(247, 243, 252)"}} className='font-bold p-2 border border-gray-200'>{k}</td>
            <td className='p-2 border border-gray-200'>{values[i]}</td>
          </tr>
        })}
      </tbody>
    </table>
    </div>
    
}