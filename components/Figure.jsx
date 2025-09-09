export function FigureTitle ({children}) {
  return <div className="inline-block rounded-md text-xs p-1 bg-gray-100 border border-gray-100 text-gray-500">{children}</div>
}

export function Figure({children, title}) {
  return <div className="py-3">
    <div className='border-l-8 border-gray-100 pl-2'>
    {children}
    {title ? <FigureTitle>{title}</FigureTitle>:""}
    </div>
  </div>
}


