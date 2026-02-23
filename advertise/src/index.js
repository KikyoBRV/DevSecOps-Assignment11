const express = require("express");
const path = require("path");
const app = express();

const PORT = process.env.PORT || 80;

// Serve static images
app.use("/images", express.static(path.join(__dirname, "../public/images")));

// Return ad data — img is just the filename
app.get("/ads", (req, res) => {
    res.json([
        { name: "Shopee",  url: "https://shopee.co.th",      img: "shopee.png"  },
        { name: "Lazada",  url: "https://www.lazada.co.th",  img: "lazada.png"  },
        { name: "Kaidee",  url: "https://www.kaidee.com",    img: "kaidee.png"  }
    ]);
});

app.listen(PORT, () => {
    console.log(`Advertise microservice online on port ${PORT}`);
});