import { createServer } from 'node:http';
import { readFile,createReadStream } from 'node:fs';
import console from 'node:console';

const hostname = 'localhost';
const port = 8080;
const path = {
    'about':'./directory/about.html',
    'contact-me':'./directory/contact-me.html',
    'index':'./directory/index.html',
    '404':'./directory/404.html',
}

const server = createServer((req, res) => {
  
  res.setHeader('Content-Type', 'text/html');

  const display = (page,code)=>{
    res.statusCode = code;
    getHtml(path[page]).then((data)=>{
        res.write(data)
        res.end()
    }) 
  }


  if(req.url==='/') display('index',200)
  else if(req.url==='/about') display('about',200)
  else if(req.url==='/contact-me') display('contact-me',200)
  else display('404',404);
  
});

server.listen(port, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});


async function getHtml(path){
    const fileStream = createReadStream(path,{ encoding: 'utf8' })
    let file = ""

    for await(const chunk of fileStream){
        file+=chunk
    }
    
    return file
}

