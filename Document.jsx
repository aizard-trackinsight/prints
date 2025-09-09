import * as path from 'node:path';
import * as fs from 'node:fs';

const __dirname = import.meta.dirname;
const pagedInterfaceCss = fs.readFileSync(path.join(__dirname, 'css/pagedjs-interface.css'),'utf-8');
const allCss = fs.readFileSync(path.join(__dirname, 'css/all.css'),'utf-8');
const printCss = fs.readFileSync(path.join(__dirname, 'css/print.css'),'utf-8');
const polyfill = fs.readFileSync(path.join(__dirname, 'js/paged.polyfill.js'),'utf-8');
const tocJS = fs.readFileSync(path.join(__dirname, 'js/toc.js'),'utf-8');

function DefaultHeader ({}) {
  // return <div className="header text-slate-800"> My Header </div>
  return  <div  className="header">
    <div className="inline-block text-right">
      {/* <img src="https://www.trackinsight.com/assets/trackinsight-black-embellishment-kepler-cheuvreux.a54543.webp" width="155" height="32"></img> */}
      <img src="../images/logo-light.webp" width="155" height="32"></img>
    </div>
  </div>
}

function DefaultFooter ({title}) {
  // return <div className="header text-slate-800"> My Header </div>
  return  <div  className="footer">
    {title}
  </div>
}

export function Footer ({title,children}) {
  return   <div  className="footer">
    {children ? children({title}):""}
  </div>
}

export function Document ({title, Header, Footer, children}) {
  
  if (Header == null) Header = DefaultHeader;
  if (Footer == null) Footer = DefaultFooter;
  
  return <html lang="en">
    <head>
      <meta charset="utf-8" />
      
      <script>{`
        window.PagedConfig = {
            auto: false
        };
      `}</script>
      
      <script type="text/x-mathjax-config">{`
        MathJax.Hub.Config({
          tex2jax: {
            inlineMath: [ ['$','$'] ],
            processEscapes: true
          }
        });
    `}</script>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/mathjax/2.7.5/MathJax.js?config=TeX-MML-AM_CHTML"></script>
    <script>{polyfill}</script>
    <script>{`
      MathJax.Hub.Queue(function () {
        window.PagedPolyfill.preview();
      });`}
    </script>
    <script>{tocJS}</script>

      <script src="https://cdn.tailwindcss.com"></script> 
      <link href='http://fonts.googleapis.com/css?family=Roboto' rel='stylesheet' type='text/css'></link>
      <title>{title}</title>
      <style>{pagedInterfaceCss}</style>
      <style>{allCss}</style>
      <style>{printCss}</style>
      <style>
        {`
.header {
  position: running(titleRunning);
}

.left-header {
  position: running(leftTitleRunning);
}

.footer {
  position: running(footerContent);
}
        `}
      </style>
      <script>{`
  class handlers extends Paged.Handler {
    constructor(chunker, polisher, caller) {
      super(chunker, polisher, caller);
    }

    beforeParsed(content) {
      createToc({
        content: content,
        tocElement: "#toc-content",
        titleElements: [".mw-content-ltr h2", "h3"],
      });
    }
  }
  Paged.registerHandlers(handlers);
  `}</script>

      
      
    </head>
    <body className='text-sm'>
      
      <Header></Header>
      <Footer className="footer"title={title}></Footer>
      {children}
    </body>
  </html>
}
