import sum from "@utils/sum.js"
import "@styles/styles.css"
import("@images/imagenParaProyecto.png")
    .then((module) => {
        const geminiImage = module.default;
        const img = document.createElement("img");
        img.src = geminiImage;
        img.alt = "Gemini Generated Image";
        img.style.maxWidth = "100%";
        img.style.borderRadius = "8px";
        document.body.appendChild(img);
    })
    .catch((error) => {
        console.error("Error al cargar la imagen de manera lazy:", error);
    });

const hello = 'Hello'
console.log(hello);
console.log(sum(1, 2, 3, 4, 5));

console.log("Tu API KEY es:", process.env.API_KEY);