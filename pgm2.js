/*2: write a pgm node js to demonstratebhttp get and post request of studentdate*/
//step1:import http madule
const http=require("http");
//step2:create server using createServer()function of http madule
const server=http.createServer((req,resp)=>{
    //step3: check the request mtd is get
    if(req.method=="GET"){
        //step4 write the responce header
        resp.writeHead(200,{"Content-Type":"text/html"});
        //step5 generate blank html form using write()function
        resp.write(`<form method="post">`)
        resp.write(`Rollno<input type="text" name="rno"/><br>`)
        resp.write(`Name<input type="text"name="name"/><br>`)
        resp.write(`<button type="submit">Submit</button>`)
        resp.write(`</form>`)
        resp.end()
    }
else if(req.method=="POST"){
    let body=``;
    req.on("data",(chunk)=>{
        body=body+chunk;
    });
req.on("end",()=>{
    let data=new URLSearchParams(body)
    console.log(`Rollno=${data.get("rno")}`)
    console.log(`name=${data.get("name")}`)
    resp.writeHead(200,{"Content-Type":"text/html"});
    resp.write(`<h1>your information received</h1>`)
    resp.end()
})
}
})
server.listen(3000,()=>{console.log("server started")})