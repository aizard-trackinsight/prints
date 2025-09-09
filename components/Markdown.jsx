import { marked } from "marked";

export function Markdown({div=true, columns=1, compressed=false,content}) {
  
  let mc = marked.parse(content);
  let classes = ["markdown",`columns-${columns}`]
  if (compressed) classes.push("compressed")

  if (div) {
    return <div className={classes.join(' ')} dangerouslySetInnerHTML={{ __html:mc}}></div>
  } else {
    return <span className={classes.join(' ')} dangerouslySetInnerHTML={{ __html:mc}}></span>
  }
    
}