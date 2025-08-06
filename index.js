const http = require("http");
const path = require("path");
const fs = require("fs");
const { Console } = require("console");

const server = http.createServer((req, res) => {
    // Build file path
    let fileToServe;
    switch (req.url) {
        case "/":
            fileToServe = "index.html";
            break;
        case "/about":
            fileToServe = "about.html";
            break;
        case "/contact-me":
            fileToServe = "contact-me.html";
            break;
        default:
            fileToServe = req.url;
    }
    let filepath = path.join(__dirname, "public", fileToServe);

    // extension of file
    let extname = path.extname(filepath);

    // Initial content type.
    let contentType = "text/html";

    // Check ext and set content type
    switch (extname) {
        case ".js":
            contentType = "text/javascript";
            break;
        case ".json":
            contentType = "appplication/json";
            break;
        case ".css":
            contentType = "text/css";
            break;
        case ".png":
            contentType = "image/png";
            break;
        case ".jpg":
            contentType = "image/jpg";
            break;
    }

    // Read File
    fs.readFile(filepath, (err, content) => {
        if (err) {
            if ((err.code = "ENOENT")) {
                // Page not found
                fs.readFile(
                    path.join(__dirname, "public", "404.html"),
                    (err, content) => {
                        res.writeHead(200, { "Content-Type": "text/html" });
                        res.end(content, "utf8");
                    }
                );
            } else {
                // Some server error
                res.writeHead(500);
                res.end(`Server Error: ${err.code}`);
            }
        } else {
            // Success
            res.writeHead(200, { "Content-Type": contentType });
            res.end(content, "utf8");
        }
    });
});

const PORT = process.env.PORT || 8080;

server.listen(PORT, () => console.log(`Server running on ${PORT}`));
