//constante para propiades en alquiler
const propiedades_alquiler = [
    {
    nombre: 'Cabaña en las montañas',
    src: 'assets/img/casa-montanas.jpg',
    descripcion: 'Una cabaña acogedora en las montañas con vistas impresionantes.',
    ubicacion: 'Antuco, Chile',
    habitaciones: 1,
    costo: '300.000',
    smoke: false,
    pets: true
    },
    {
    nombre: 'Casa en Vitacura',
    src: 'assets/img/casa-vitacura.jpg',
    descripcion: 'Hermosa casa en el corazón de Vitacura, cerca de tiendas y restaurantes.',
    ubicacion: 'Vitacura, Chile',
    habitaciones: 5,
    costo: '800.000',
    smoke: true,
    pets: false
    },
    {
    nombre: 'Departamento en Ñuñoa',
    src: 'assets/img/departamento-nunoa.jpg',
    descripcion: 'Hermoso departamento en Ñuñoa, cerca de parques y transporte público.',
    ubicacion: 'Ñuñoa, Chile',
    habitaciones: 3,
    costo: '600.000',
    smoke: false,
    pets: false
    },
    {
    nombre: 'Casa en Providencia',
    src: 'assets/img/casa-providencia.jpg',
    descripcion: 'Hermosa casa en Providencia, cerca de parques y transporte público.',
    ubicacion: 'Providencia, Chile',
    habitaciones: 3,
    costo: '700.000',
    smoke: true,
    pets: true
    }
]
//constante para propiades en venta
const propiedades_venta = [
    {
    nombre: 'Casa en Los Ángeles',
    src: 'assets/img/casa-losangeles.jpg',
    descripcion: 'Hermosa casa en Los Ángeles, cerca de parques y transporte público.',
    ubicacion: 'Los Ángeles, Chile',
    habitaciones: 3,
    costo: '110.000.000',
    smoke: true,
    pets: true
    },
    {
    nombre: 'Casa en Concepción',
    src: 'assets/img/casa-concepcion.jpg',
    descripcion: 'Hermosa casa en el corazón de Concepción, cerca de tiendas y restaurantes.',
    ubicacion: 'Concepción, Chile',
    habitaciones: 4,
    costo: '150.000.000',
    smoke: true,
    pets: true
    },
    {
    nombre: 'Departamento en San Pedro de la Paz',
    src: 'assets/img/departamento-sanpedro.jpg',
    descripcion: 'Hermoso departamento en San Pedro de la Paz, cerca de parques y transporte público.',
    ubicacion: 'San Pedro de la Paz, Chile',
    habitaciones: 3,
    costo: '130.000.000',
    smoke: true,
    pets: true
    },
    {
    nombre: 'Departamento en Talcahuano',
    src: 'assets/img/departamento-talcahuano.jpg',
    descripcion: 'Hermoso departamento en Talcahuano, cerca de parques y transporte público.',
    ubicacion: 'Talcahuano, Chile',
    habitaciones: 2,
    costo: '90.000.000',
    smoke: true,
    pets: true
    }
]

//funcion para obtener si se admiten mascotas
function obtenerMascotas(permitemascotas) {
    if (permitemascotas) {
        return `
            <p class="text-success">
                <i class="fas fa-paw"></i> Mascotas permitidas
            </p>`;
    } else {
        return `
            <p class="text-danger">
                <i class="fas fa-ban"></i> No se permiten mascotas
            </p>`;
    }
}

//funcion para obtener si se admiten fumadores
function obtenerFumadores(permitefumadores) {
    if (permitefumadores) {
        return `
            <p class="text-success">
                <i class="fas fa-smoking"></i> Permitido fumar
            </p>`;
    } else {
        return `
           <p class="text-danger">
                <i class="fas fa-smoking-ban"></i> No se permite fumar
            </p>`;
    }
}

//funcion para cargar propiedades
function cargarPropiedades(cantidad, tipo) {
    let htmlSection = '';
    let templatecards ='';
    let propiedades ='';

    //asignando seccion segun tipo de propiedad
    if (tipo === 'venta'){
        htmlSection = document.getElementById("venta");
    } else if (tipo === 'alquiler') {
        htmlSection = document.getElementById("alquiler");
    }

    //asignando arreglo segun tipo de propiedad
    if(tipo === 'venta'){
        propiedades = propiedades_venta;
    } else if(tipo === 'alquiler') {
        propiedades = propiedades_alquiler;
    }

    //si cantidad viene en 0 se muetran todos los objetos del arreglo
    if (cantidad === 0) {
        cantidad = propiedades.length;
    }

    for (let propiedad of propiedades.slice(0, cantidad)) {
    templatecards += `
        <div class="col-md-4 mb-4">
            <div class="card">
              <img
                src=${propiedad.src}
                class="card-img-top"
                alt="Imagen de la propiedad en ${tipo} "
              />
              <div class="card-body">
                <h5 class="card-title">
                  ${propiedad.nombre}
                </h5>
                <p class="card-text">
                  ${propiedad.descripcion}
                </p>
                <p>
                  <i class="fas fa-map-marker-alt"></i> ${propiedad.ubicacion}
                </p>
                <p>
                  <i class="fas fa-bed"></i> ${propiedad.habitaciones}
                </p>
                <p><i class="fas fa-dollar-sign"></i> ${propiedad.costo}</p>
                ${obtenerFumadores(propiedad.smoke)}
                ${obtenerMascotas(propiedad.pets)}
              </div>
            </div>
        </div>
    `;
    }
    let template = `
        <h2>Propiedades en ${tipo} </h2>
        <div class="row">
            ${templatecards}  
        </div>
    `; 
    htmlSection.innerHTML = template; 
}

