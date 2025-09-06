const http = require("http");
const url = require("url");
const fs = require("fs");
const slugify = require("slugify");
const replaceTemplate = require("./modules/replaceTemplates");
const tempCard = fs.readFileSync(
  `${__dirname}/templates/template-card.html`,
  "utf-8"
);
const tempOverview = fs.readFileSync(
  `${__dirname}/templates/template-overview.html`,
  "utf-8"
);
const tempProduct = fs.readFileSync(
  `${__dirname}/templates/template-product.html`,
  "utf-8"
);

const data = fs.readFileSync(`${__dirname}/dev-data/data.json`, "utf-8");
const dataOBJ = JSON.parse(data);
dataOBJ.forEach((el) => {
  el.slug = slugify(el.productName, { lower: true });
});
const server = http.createServer((req, res) => {
  const pathname = req.url;
  if (pathname === "/" || pathname === "/overview") {
    res.writeHead(200, { "content-type": "text/html" });
    const card = dataOBJ.map((el) => replaceTemplate(tempCard, el)).join("");
    const output = tempOverview.replace("{%PRODUCT_CARDS%}", card);
    res.end(output);
  } else if (pathname.startsWith("/product")) {
    res.writeHead(200, { "content-type": "text/html" });

    const slug = pathname.split("/product/")[1];

    const product = dataOBJ.find((el) => el.slug === slug);

    const output = replaceTemplate(tempProduct, product);
    res.end(output);
  } else if (pathname === "/api") {
    res.writeHead(200, {
      "content-type": "application/json",
    });
    console.log(dataOBJ);
    res.end(data);
  } else {
    res.writeHead(404, { "content-type": "text/html" });
    res.end("<h1>Page Not Found</h1>");
  }
});
server.listen(8000, "192.168.1.3", () => {
  console.log("Lisinig on port 8000 ✨");
});
