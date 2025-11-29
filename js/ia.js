document.addEventListener("DOMContentLoaded", () => {

    const aiBtn = document.getElementById("aiBtn");
    if (aiBtn) {
        aiBtn.addEventListener("click", askAI);
    }

});
async function askAI() {
    const API_KEY = "AIzaSyDg7IYwzd3Ndj0sJRpDkzZhpf7x831n5fw";
    const MODEL_NAME = "gemini-2.5-flash";
    const input = document.getElementById('aiInput').value.trim();
    const resultBox = document.getElementById('aiResult');
    const descripcion = document.getElementById('descripcion');
    const loading = document.getElementById('aiLoading');
    const productsJSON = localStorage.getItem('products');
    if (!input) {
        alert("Por favor escribe una consulta para la IA.");
        return;
    }

    /*  resultBox.style.display = "none"; */
    loading.style.display = "block";

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: input + " " + productsJSON + "la descripcion debe ser vendiendome uno o mas productos segun tu respuesta, pero solo los producto(s) en una propiedad productos: y aparte de la lista la descripcion sea descripcion: JSON" }]
                    }]
                })
            }
        );

        const data = await response.json();
        const output = data.candidates?.[0]?.content?.parts?.[0]?.text.replace(/```json/g, "").replace(/```/g, "").trim() || "No se pudo generar una respuesta.";
    

        let product = JSON.parse(output);

        resultBox.innerHTML = product.productos.map(p => `
                    <div class="product-card">
                <div class="product-image">
                    ${p.image?.startsWith("data:image")
                ? `<img src="${p.image}" alt="${p.name}" style="width:100%; height:200px; object-fit: cover;">`
                : `<div style="font-size:60px; display:flex; align-items:center; justify-content:center; height:200px;">${p.image || "📦"}</div>`
            }
                </div>

                <div class="product-info">
                    <h3 class="product-title">${p.name}</h3>
                    <p class="product-description">${p.description}</p>
                    <p class="product-price">$${p.price}</p>

                    <button class="add-to-cart" onclick="addToCart(${p.id})">
                        Agregar al Carrito
                    </button>

                    <button class="btn-primary" onclick="buyNow(${p.id})" style="margin-top: 10px; width: 100%;">
                        Comprar Ahora
                    </button>
                </div>
            </div>
            `).join('');
       
            descripcion.textContent =`${product.descripcion}`



    } catch (error) {
        console.log(error)
        resultBox.textContent = "Error al conectar con la IA.";
        resultBox.style.display = "block";
    }

    loading.style.display = "none";
}

