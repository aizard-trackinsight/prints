
export function Splash ({children, config={}, name, title='Title', subtitle='Subtitle'}) {
  
  if (config.reverse) {
    return <div className="my-96 splash">
      <a name={name}>&nbsp;</a>
    <h2 className="text-3xl">{subtitle}</h2>
    <h1 className="text-6xl">{title}</h1>
    {children}
  </div>
  }
  else return <div className="my-96 splash">
    <a name={name}>&nbsp;</a>
    <h1 className="text-6xl">{title}</h1>
    <h2 className="text-3xl">{subtitle}</h2>
    {children}
  </div>
 
  
}