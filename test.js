const https = require("https");

const options = {
  method: "GET",
  hostname: "axesso-axesso-amazon-data-service-v1.p.rapidapi.com",
  port: null,
  path: "/amz/amazon-review-details?asin=B08N5WRWNW&domainCode=com", // example params
  headers: {
    "x-rapidapi-host": "axesso-axesso-amazon-data-service-v1.p.rapidapi.com",
    "x-rapidapi-key": "YOUR_API_KEY_HERE", // 🔑 Add your RapidAPI key here
  },
};

const req = https.request(options, function (res) {
  const chunks = [];

  res.on("data", function (chunk) {
    chunks.push(chunk);
  });

  res.on("end", function () {
    const body = Buffer.concat(chunks);
    console.log(body.toString());
  });
});

req.end();
