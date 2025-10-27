const productos = [
    {
        nombre: 'Pastel Red velvet',
        descripcion: 'Pastel de red velvet con betun de queso crema.',
        precio: 249.99,
        imagen: 'img1.jpg'
    },
    {
        nombre: 'Pastel 3 leches',
        descripcion: 'Pastel tres leches mojado con betun relleno de frutas.',
        precio: 299.99,
        imagen: 'img2.jpg'
    },
    {
        nombre: 'Pastel de chocolate',
        descripcion: 'pastel de chocolate con betun de nutella.',
        precio: 499.99,
        imagen: 'img3.jpg'
    },
    {
        nombre: 'Pastel de zanahoria',
        descripcion: 'pastel de zanahoria con betun de queso crema.',
        precio: 399.99,
        imagen: 'img4.jpg'
    }
];
const catalogo= document.getElementById('catalogo');
function crearTarjetaProducto(producto){
    const card = document.createElement('div');
    card.className = 'producto-card';

    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

const titulo = document.createElement('h2');
titulo.textContent = producto.nombre;

const descripcion = document.createElement('p');
descripcion.textContent = producto.descripcion

const precio = document.createElement('span');
precio.className = 'precio';
precio.textContent = `$${producto.precio.toFixed(2)}`;

const boton = document.createElement('button');
boton.className = 'btn-comprar';
boton.textContent = 'Comprar';

card.appendChild(imagen);
card.appendChild(titulo);
card.appendChild(descripcion);
card.appendChild(precio);
card.appendChild(boton);

return card;
}
function renderizarCatalogo(){
    productos.forEach(producto=> {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);

    });
}
window.onload = renderizarCatalogo;
