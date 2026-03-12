const inventario = document.getElementById('inventario');
const ventasSeccion = document.getElementById('ventas');

function mostrarSeccion(seccion){
    inventario.style.display='none';
    ventasSeccion.style.display='none';
    if(seccion==='inventario') inventario.style.display='block';
    if(seccion==='ventas') ventasSeccion.style.display='block';
}

const productoForm = document.getElementById('productoForm');
const tablaProductosBody = document.querySelector('#tablaProductos tbody');
const productosLista = document.getElementById('productosLista');
let productos = [];

function actualizarTablaProductos(){
    tablaProductosBody.innerHTML='';
    productosLista.innerHTML='';
    productos.forEach((p,index)=>{
        const fila=document.createElement('tr');
        fila.innerHTML=`
            <td>${p.nombre}</td>
            <td>${p.precio.toFixed(2)}</td>
            <td>
                <button class="editar" onclick="editarProducto(${index})">Editar</button>
                <button class="eliminar" onclick="eliminarProducto(${index})">Eliminar</button>
            </td>`;
        tablaProductosBody.appendChild(fila);

        const option=document.createElement('option');
        option.value=p.nombre;
        productosLista.appendChild(option);
    });
}

productoForm.addEventListener('submit',e=>{
    e.preventDefault();
    const nombre=document.getElementById('nombreProducto').value;
    const precio=parseFloat(document.getElementById('precioProducto').value);
    productos.push({nombre,precio});
    actualizarTablaProductos();
    productoForm.reset();
});

function editarProducto(index){
    const p=productos[index];
    const nuevoNombre=prompt("Nuevo nombre:",p.nombre);
    const nuevoPrecio=parseFloat(prompt("Nuevo precio:",p.precio));
    if(nuevoNombre && !isNaN(nuevoPrecio)){
        productos[index]={nombre:nuevoNombre,precio:nuevoPrecio};
        actualizarTablaProductos();
    }
}

function eliminarProducto(index){
    productos.splice(index,1);
    actualizarTablaProductos();
}

const ventaForm=document.getElementById('ventaForm');
const nombreVenta=document.getElementById('nombreVenta');
const precioVenta=document.getElementById('precioVenta');
const cantidadVenta=document.getElementById('cantidadVenta');
const totalVenta=document.getElementById('totalVenta');
const tablaVentasBody=document.querySelector('#tablaVentas tbody');
const totalDia=document.getElementById('totalDia');
const historial=document.getElementById('historial');
const listaHistorial=document.getElementById('listaHistorial');
const fechaHoy=document.getElementById('fechaHoy');
const verHistorialBtn=document.getElementById('verHistorial');

let ventas=[];
let historialDia=[];
const hoy=new Date().toLocaleDateString();
fechaHoy.textContent=hoy;

nombreVenta.addEventListener('input',()=>{
    const producto=productos.find(p=>p.nombre===nombreVenta.value);
    if(producto){
        precioVenta.value=producto.precio.toFixed(2);
        calcularTotal();
    } else precioVenta.value='';
});

cantidadVenta.addEventListener('input',calcularTotal);

function calcularTotal(){
    const precio=parseFloat(precioVenta.value);
    const cantidad=parseInt(cantidadVenta.value);
    if(!isNaN(precio) && !isNaN(cantidad)){
        totalVenta.value=(precio*cantidad).toFixed(2);
    } else totalVenta.value='';
}

ventaForm.addEventListener('submit',e=>{
    e.preventDefault();
    const nombre=nombreVenta.value;
    const precio=parseFloat(precioVenta.value);
    const cantidad=parseInt(cantidadVenta.value);
    const total=precio*cantidad;
    ventas.push({nombre,precio,cantidad,total});
    historialDia.push({nombre,precio,cantidad,total,fecha:hoy});
    actualizarTablaVentas();
    ventaForm.reset();
    precioVenta.value='';
    totalVenta.value='';
});

function actualizarTablaVentas(){
    tablaVentasBody.innerHTML='';
    let total=0;
    ventas.forEach(v=>{
        total+=v.total;
        const fila=document.createElement('tr');
        fila.innerHTML=`
            <td>${v.nombre}</td>
            <td>${v.precio.toFixed(2)}</td>
            <td>${v.cantidad}</td>
            <td>${v.total.toFixed(2)}</td>`;
        tablaVentasBody.appendChild(fila);
    });
    totalDia.textContent=total.toFixed(2);
}

verHistorialBtn.addEventListener('click',()=>{
    historial.style.display='block';
    listaHistorial.innerHTML='';
    historialDia.forEach(item=>{
        listaHistorial.innerHTML+=`<li>${item.fecha}: ${item.cantidad} x ${item.nombre} a Lps ${item.precio.toFixed(2)} = Lps ${item.total.toFixed(2)}</li>`;
    });
});

function cerrarHistorial(){historial.style.display='none';}