
export function Header({name,content,level=1}) {
  let classNames =[];
  classNames.push({
    "1":"text-2xl my-4",
    "2":"text-xl mt-4 mb-2",
    "3":"text-l mt-4 mb-2 font-bold"
  }[level])
  let className = classNames.join((' '))
  return <div className={className}>
    <a name={name}>{content}</a>
  </div>
}
