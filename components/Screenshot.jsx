

export function Screenshot({name, folder}) {

  folder = folder || process.env.screenshotFolder || "./screenshots/";
  return <div className="py-3">
     <img src={folder+name}></img>  
  </div>
}
