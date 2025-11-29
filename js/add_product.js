document.addEventListener('DOMContentLoaded', () => {
    // Verificar autenticación
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    const productImageInput = document.getElementById('productImage');
    const imagePreview = document.getElementById('imagePreview');
    const messageElement = document.getElementById('message');
    const addProductForm = document.getElementById('addProductForm');

    // ==========================================================
    // 1. LÓGICA DE PREVISUALIZACIÓN DE IMAGEN
    // ==========================================================
    productImageInput.addEventListener('change', function() {
        if (this.files && this.files[0]) {
            const reader = new FileReader();

            reader.onload = function(e) {
                // Muestra la imagen y actualiza la fuente (src)
                imagePreview.src = e.target.result;
                imagePreview.classList.remove('hidden');
                
                // Muestra el mensaje de éxito
                messageElement.textContent = 'Previsualización de imagen cargada.';
                messageElement.style.color = '#27ae60';
                messageElement.classList.remove('hidden');
            };

            // Lee el archivo de imagen como una URL de datos
            reader.readAsDataURL(this.files[0]);
        } else {
            // Oculta la previsualización si no hay archivo seleccionado
            imagePreview.src = '#';
            imagePreview.classList.add('hidden');
            
            messageElement.textContent = 'Por favor, selecciona una imagen.';
            messageElement.style.color = '#e74c3c';
            messageElement.classList.remove('hidden');
        }
    });

    // ==========================================================
    // 2. LÓGICA DE ENVÍO Y GUARDADO DEL PRODUCTO
    // ==========================================================
    addProductForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Evita que el formulario se envíe de forma tradicional

        // Recolectar datos del formulario
        const name = document.getElementById('productName').value;
        const price = parseFloat(document.getElementById('productPrice').value);
        const category = document.getElementById('productCategory').value;
        const description = document.getElementById('productDescription').value;
        const imageBase64 = imagePreview.src === '#' ? '' : imagePreview.src;

        if (!imageBase64 || imageBase64 === window.location.href) {
            alert('¡ERROR! Por favor, sube una imagen del producto.');
            return;
        }

        // Cargar productos existentes
        let products = JSON.parse(localStorage.getItem('products')) || [];

        // Generar nuevo id (compatible con el sistema existente)
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;

        // Crear el nuevo producto con la estructura compatible
        const newProduct = {
            id: newId,
            name: name,
            price: price,
            category: category,
            description: description,
            seller: currentUser.firstname + ' ' + currentUser.lastname,
            sellerEmail: currentUser.email,
            image: imageBase64, // Imagen en base64
            rating: 0,
            reviews: 0
        };

        // Guardar en localStorage
        products.push(newProduct);
        localStorage.setItem('products', JSON.stringify(products));

        // Mostrar mensaje de éxito
        messageElement.textContent = `¡Producto "${name}" guardado con éxito!`;
        messageElement.style.color = '#2980b9';
        messageElement.classList.remove('hidden');
        
        // Limpiar formulario
        addProductForm.reset();
        imagePreview.classList.add('hidden');
        imagePreview.src = '#';

        // Redirigir al perfil después de 2 segundos
        setTimeout(() => {
            window.location.href = 'profile.html';
        }, 2000);

        // Mostrar en consola para debugging
        console.log("Nuevo Producto Añadido:", newProduct);
        console.log("Todos los productos en localStorage:", products);
    });
});