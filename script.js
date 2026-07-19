const images = document.querySelectorAll(".gallery img");

images.forEach((img) => {
    img.addEventListener("click", () => {
        const popup = window.open("", "_blank");
        popup.document.write(`
            <html>
            <head>
                <title>Image Preview</title>
                <style>
                    body{
                        margin:0;
                        display:flex;
                        justify-content:center;
                        align-items:center;
                        height:100vh;
                        background:#111;
                    }
                    img{
                        max-width:90%;
                        max-height:90%;
                        border-radius:10px;
                        box-shadow:0 0 20px white;
                    }
                </style>
            </head>
            <body>
                <img src="${img.src}">
            </body>
            </html>
        `);
    });
});
