// Base de datos simulada de productos
const productos = [
  { id: 1, nombre: "Pintura Vinílica Azul", precio: 450, color: "#2980b9" },
  { id: 2, nombre: "Pintura Acrílica Roja", precio: 520, color: "#c0392b" },
  { id: 3, nombre: "Pintura Mate Verde", precio: 480, color: "#27ae60" },
  { id: 4, nombre: "Pintura Satinada Amarilla", precio: 500, color: "#f1c40f" },
  { id: 5, nombre: "Juego de Brochas (3 pzs)", precio: 150, color: "#7f8c8d" },
  { id: 6, nombre: "Rodillo Profesional", precio: 120, color: "#d35400" }
];

let carrito = [];

// Función para cambiar de ventana (Navegación)
function mostrarSeccion(idSeccion) {
  const secciones = document.querySelectorAll('.seccion');
  const botones = document.querySelectorAll('.nav-btn');

  secciones.forEach(sec => sec.classList.remove('active'));
  botones.forEach(btn => btn.classList.remove('active'));

  document.getElementById(idSeccion).classList.add('active');
  
  // Resaltar botón activo
  const btnActivo = Array.from(botones).find(b => b.getAttribute('onclick').includes(idSeccion));
  if(btnActivo) btnActivo.classList.add('active');
}

// Cargar catálogo en la interfaz
function cargarCatalogo() {
  const container = document.getElementById('productos-container');
  container.innerHTML = '';

  productos.forEach(prod => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-color" style="background-color: ${prod.color};"></div>
      <h3>${prod.nombre}</h3>
      <p>$${prod.precio}.00 MXN</p>
      <button class="btn-primary" onclick="agregarAlCarrito(${prod.id})">Agregar al Pedido</button>
    `;
    container.appendChild(card);
  });
}

// Agregar producto al carrito
function agregarAlCarrito(idProducto) {
  const producto = productos.find(p => p.id === idProducto);
  carrito.push(producto);
  actualizarCarrito();
  alert(`${producto.nombre} agregado al pedido.`);
}

// Actualizar vista del pedido y contador
function actualizarCarrito() {
  document.getElementById('cart-count').innerText = carrito.length;
  
  const lista = document.getElementById('lista-carrito');
  const totalElem = document.getElementById('total-precio');
  lista.innerHTML = '';

  let total = 0;

  if (carrito.length === 0) {
    lista.innerHTML = '<li>El carrito está vacío.</li>';
  } else {
    carrito.forEach((prod, index) => {
      total += prod.precio;
      const li = document.createElement('li');
      li.innerHTML = `
        <span>${prod.nombre}</span>
        <span>$${prod.precio}.00</span>
      `;
      lista.appendChild(li);
    });
  }

  totalElem.innerText = total.toFixed(2);
}

// Procesar el pedido final
function procesarPedido(event) {
  event.preventDefault();

  if (carrito.length === 0) {
    alert("Por favor agrega al menos un producto a tu pedido.");
    return;
  }

  const nombre = document.getElementById('nombre').value;
  alert(`¡Gracias por tu compra, ${nombre}!\nTu pedido de $${document.getElementById('total-precio').innerText} ha sido registrado exitosamente.`);

  // Limpiar carrito y formulario
  carrito = [];
  actualizarCarrito();
  document.getElementById('form-pedido').reset();
  mostrarSeccion('inicio');
}

// Inicializar catálogo al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  cargarCatalogo();
  actualizarCarrito();
});