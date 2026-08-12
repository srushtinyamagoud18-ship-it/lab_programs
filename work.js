const http=require("http");
const server=http.createServer((req,resp)=>{
    resp.writeHead(200,{"content-type":"text/html"})
    if(req.url==="/"){
    resp.write(`<h1>BLDEAS COM BHS ARTS TGP Science clg</h1>`)
    resp.write(`<h2>started year 1963 <h2>`)
    resp.write(`<h3>located in JKD<h3>`)
    }
    else if(req.url==="/courses"){
    resp.write(`<h1>Courses</h1>`)
    resp.write(`<h2>BCA</h2>`)
    resp.write(`<h2>BBA</h2>`)
    resp.write(`<h2>B.COM</h2>`)
    resp.write(`<h2>B.Sc</h2>`)
    resp.write(`<h2>B.A</h2>`)
    }
    else{
        resp.write(`<h1>404 Page Not Found</h1>`)   
    }
    resp.end()
});
server.listen(3000,()=>{console.log("server started")})