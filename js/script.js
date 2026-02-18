const API_URL = "https://69944f6efade7a9ec0f4faa9.mockapi.io/contactos/api/contactos";

document.addEventListener('DOMContentLoaded', cargarContactos); 
const form = document.getElementById('contacto-form');

async function cargarContactos() {
    try {
        const res = await fetch(API_URL);
        const contactos = await res.json();
        renderizarTabla(contactos);
    } catch (error) {
        console.error("Error al cargar:", error);
    }
}

function renderizarTabla(contactos) {
    const tabla = document.getElementById('lista-contactos');
    tabla.innerHTML = '';
    contactos.forEach(c => {
        tabla.innerHTML += `
            <tr>
                <td>${c.nombre}</td>
                <td>${c.email}</td>
                <td>${c.telefono}</td>
                <td>${c.fechaNac}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="prepararEdicion('${c.id}', '${c.nombre}', '${c.email}', '${c.telefono}', '${c.fechaNac}')">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarContacto('${c.id}')">Eliminar</button>
                </td>
            </tr>
        `;
    });
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const id = document.getElementById('contacto-id').value;
    const contacto = {
        nombre: document.getElementById('nombre').value,
        email: document.getElementById('email').value,
        telefono: document.getElementById('telefono').value,
        fechaNac: document.getElementById('fechaNac').value
    };

    if (!contacto.nombre || !contacto.email) return;

    if (id) {
        await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(contacto)
        });
        Swal.fire('¡Actualizado!', 'Contacto actualizado con éxito', 'success');
    } else {
        // Crear nuevo con ID automático
        contacto.id = Date.now().toString();
        await fetch(API_URL, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(contacto)
        });
        Swal.fire('¡Guardado!', 'Contacto agregado con éxito', 'success');
    }
// Actualizar lista y limpiar formulario
    form.reset();
    document.getElementById('contacto-id').value = '';
    cargarContactos(); 
});

// delete
async function eliminarContacto(id) {
    const confirmacion = await Swal.fire({
        title: '¿Estás seguro?',
        text: "Esta acción no se puede deshacer",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
    });

    if (confirmacion.isConfirmed) {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        Swal.fire('Eliminado', 'El contacto ha sido borrado', 'success');
        cargarContactos();
    }
}

// edicion 
function prepararEdicion(id, nombre, email, tel, fecha) {
    document.getElementById('contacto-id').value = id;
    document.getElementById('nombre').value = nombre;
    document.getElementById('email').value = email;
    document.getElementById('telefono').value = tel;
    document.getElementById('fechaNac').value = fecha;
    document.getElementById('btn-guardar').innerText = "Actualizar Contacto";
}