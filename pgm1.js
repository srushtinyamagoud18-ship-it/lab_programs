/*1.write node js program to create basic http server about college*/
//step1:import http madule
const http=require("http");
//step2:create server using createServer()function of http madule
const server=http.createServer((req,resp)=>{
    /*step4 write the response header using writeHead()function with status cade 200 and content-type as text/html as object literal*/
    resp.writeHead(200,{"content-type":"text/html"})
    //step:5
    resp.write(`<h1>BLDEAS COM BHS ARTS TGP Science clg</h1>`)
    resp.write(`<h2>started year 1963 <h2>`)
    resp.write(`<h3>located in JKD<h3>`)
    //responce end
    resp.end()
    
});
//step3:listen server request on port number 3000
server.listen(3000,()=>{console.log("server started")})