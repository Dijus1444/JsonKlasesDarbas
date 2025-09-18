// const ingrediants=require("./app.js");
// const makePizza=require("./beta.js");
// makePizza(ingrediants);

// const parts2=require("./tires.js");
// const parts=require("./CarParts.js");
// const put=require("./frame.js");
// put(parts, parts2);


// const path = require("path");
// console.log(__dirname);
// console.log(__filename);

// const myPath=path.join(__dirname, "myPath", "text.txt");
// console.log(myPath);

// const filename = path.pathname("C:\Users\moksleivis\Desktop\js\index.js");
// console.log(filename);


// const fs = require("fs");
// fs.readFile("song.js", "utf8", (err, data) => {
//     if (err) {
//         console.log("klaida", err);
//         return;
//     }
//     console.log(data, "Siandien mokinuosi NodeJS modulius");
// });

const http = require("http");
const server = http.createServer((req, res) => {
    if(req.url === "/") {
        res.writeHead(200, {"Content-type": "text/plane" });
        res.end("sveiki, HOMEPAGE");
    } else if (req.url === "/contracts"){
        res.end("email jonas@gmail.com, tel.: +370 454 88544")
    } else if (req.url === "/masinos"){
        res.end("kebulas, lempos, tepalai")
    } else {
        res.end("PUSLAPIS NERASTAS");
    }
});

server.listen(3000, () => {
    console.log("serveris paleistas and 3OOO porto");
});