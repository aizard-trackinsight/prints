

export function Diagram({name, folder}) {

  folder = folder || process.env.diagramFolder || "./diagrams/outputs/";
  return <div className="">
     <img src={folder+name+".svg"}></img>  
  </div>
}
