// Clase Estudiante usando POO
class Estudiante {
    constructor(nombre, edad, curso, calificacion) {
        this.id = Date.now() + Math.random(); // ID único
        this.nombre = nombre;
        this.edad = edad;
        this.curso = curso;
        this.calificacion = calificacion;
        this.fechaRegistro = new Date();
    }

    // Método para obtener la letra de calificación
    obtenerLetraCalificacion() {
        if (this.calificacion >= 90) return 'A';
        if (this.calificacion >= 80) return 'B';
        if (this.calificacion >= 70) return 'C';
        return 'D';
    }

    // Método para obtener el estado del estudiante
    obtenerEstado() {
        const letra = this.obtenerLetraCalificacion();
        switch (letra) {
            case 'A': return 'Excelente';
            case 'B': return 'Bueno';
            case 'C': return 'Regular';
            case 'D': return 'Deficiente';
            default: return 'Sin calificar';
        }
    }

    // Método para verificar si está aprobado
    estaAprobado() {
        return this.calificacion >= 70;
    }

    // Método para mostrar información completa
    mostrarInfo() {
        return `${this.nombre} - ${this.curso} - ${this.calificacion}% (${this.obtenerLetraCalificacion()})`;
    }
}

//-------------------------------------------------------------------------------------
//--------------------Crear la clase SistemaGestion------------------------------------
//-------------------------------------------------------------------------------------

// Clase para gestionar el sistema
class SistemaGestion {
    constructor() {
        this.estudiantes = this.cargarEstudiantes();
        this.cursos = ["JavaScript Básico", "JavaScript Avanzado", "React", "Node.js", "Python"];
        this.nombreAleatorios = [
            "Ana García", "Luis Rodríguez", "María López", "Carlos Martínez", "Sofia Hernández",
            "Diego Silva", "Laura Morales", "Andrés Castro", "Valentina Ruiz", "Santiago Torres",
            "Isabella Vargas", "Mateo Jiménez", "Camila Romero", "David Restrepo", "Daniela Mejía"
        ];
    }

    // Método para agregar estudiante
    agregarEstudiante(nombre, edad, curso, calificacion) {
        // Validaciones
        if (!nombre.trim()) {
            throw new Error("El nombre no puede estar vacío");
        }
        if (edad < 15 || edad > 100) {
            throw new Error("La edad debe estar entre 15 y 100 años");
        }
        if (calificacion < 0 || calificacion > 100) {
            throw new Error("La calificación debe estar entre 0 y 100");
        }

        const estudiante = new Estudiante(nombre, edad, curso, calificacion);
        this.estudiantes.push(estudiante);
        this.guardarEstudiantes();
        return estudiante;
    }

    // Método para eliminar estudiante
    eliminarEstudiante(id) {
        const index = this.estudiantes.findIndex(estudiante => estudiante.id === id);
        if (index !== -1) {
            this.estudiantes.splice(index, 1);
            this.guardarEstudiantes();
            return true;
        }
        return false;
    }

    // Método para obtener estudiantes filtrados
    obtenerEstudiantesFiltrados(curso = '', letra = '') {
        return this.estudiantes.filter(estudiante => {
            const cumpleCurso = !curso || estudiante.curso === curso;
            const cumpleLetra = !letra || estudiante.obtenerLetraCalificacion() === letra;
            return cumpleCurso && cumpleLetra;
        });
    }

    // Método para ordenar estudiantes
    ordenarEstudiantes(criterio) {
        this.estudiantes.sort((a, b) => {
            if (criterio === 'name') {
                return a.nombre.localeCompare(b.nombre);
            } else if (criterio === 'grade') {
                return b.calificacion - a.calificacion; // Descendente
            }
            return 0;
        });
        this.guardarEstudiantes();
    }

    // Método para obtener estadísticas
    obtenerEstadisticas() {
        const total = this.estudiantes.length;
        const promedio = total > 0 ? 
            this.estudiantes.reduce((sum, est) => sum + est.calificacion, 0) / total : 0;
        const destacados = this.estudiantes.filter(est => est.obtenerLetraCalificacion() === 'A').length;

        return {
            total,
            promedio: promedio.toFixed(1),
            destacados
        };
    }

    // Método para generar estudiante aleatorio
    generarEstudianteAleatorio() {
        const nombre = this.nombreAleatorios[Math.floor(Math.random() * this.nombreAleatorios.length)];
        const edad = Math.floor(Math.random() * 20) + 18; // 18-37 años
        const curso = this.cursos[Math.floor(Math.random() * this.cursos.length)];
        const calificacion = Math.floor(Math.random() * 41) + 60; // 60-100

        return this.agregarEstudiante(nombre, edad, curso, calificacion);
    }

    // Métodos para persistencia de datos (opcional con localStorage)
    guardarEstudiantes() {
        try {
            localStorage.setItem('estudiantes', JSON.stringify(this.estudiantes));
        } catch (error) {
            console.log('No se pudo guardar en localStorage');
        }
    }

    cargarEstudiantes() {
        try {
            return JSON.parse(localStorage.getItem('estudiantes') || '[]');
        } catch (error) {
            return [];
        }
    }

    // Método para limpiar todos los estudiantes
    limpiarTodos() {
        this.estudiantes = [];
        this.guardarEstudiantes();
    }
}

//-------------------------------------------------------------------------------------
//-------------Variables globales y funciones principales------------------------------
//-------------------------------------------------------------------------------------

// Instancia global del sistema
const sistema = new SistemaGestion();

// Event Listeners y funciones de UI
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('studentForm');
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        try {
            // Simular proceso asíncrono
            await procesarFormulario();
            mostrarMensaje('Estudiante agregado exitosamente', 'success');
            form.reset();
            actualizarUI();
        } catch (error) {
            mostrarMensaje(error.message, 'error');
        }
    });

    // Poblar cursos en filtros
    poblarFiltros();
    actualizarUI();
});

// Función asíncrona para procesar formulario
async function procesarFormulario() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const nombre = document.getElementById('name').value.trim();
                const edad = parseInt(document.getElementById('age').value);
                const curso = document.getElementById('course').value;
                const calificacion = parseInt(document.getElementById('grade').value);

                sistema.agregarEstudiante(nombre, edad, curso, calificacion);
                resolve();
            } catch (error) {
                reject(error);
            }
        }, 500); // Simular delay de procesamiento
    });
}

//-------------------------------------------------------------------------------------
//--------------------Funciones de la interfaz de usuario------------------------------
//-------------------------------------------------------------------------------------

// Función para generar estudiante aleatorio
function generateRandomStudent() {
    try {
        sistema.generarEstudianteAleatorio();
        mostrarMensaje('Estudiante aleatorio generado', 'success');
        actualizarUI();
    } catch (error) {
        mostrarMensaje(error.message, 'error');
    }
}

// Función para actualizar toda la UI
function actualizarUI() {
    actualizarEstadisticas();
    mostrarEstudiantes();
}

// Función para actualizar estadísticas
function actualizarEstadisticas() {
    const stats = sistema.obtenerEstadisticas();
    
    document.getElementById('totalStudents').textContent = stats.total;
    document.getElementById('avgGrade').textContent = stats.promedio;
    document.getElementById('topStudents').textContent = stats.destacados;
}

// Función para mostrar estudiantes
function mostrarEstudiantes() {
    const container = document.getElementById('studentsContainer');
    const filteredStudents = obtenerEstudiantesFiltrados();

    if (filteredStudents.length === 0) {
        container.innerHTML = '<div class="no-students">No hay estudiantes que coincidan con los filtros.</div>';
        return;
    }

    let html = '';
    filteredStudents.forEach(estudiante => {
        const letraGrade = estudiante.obtenerLetraCalificacion().toLowerCase();
        html += `
            <div class="student-card">
                <div class="student-info">
                    <div><strong>Nombre:</strong> ${estudiante.nombre}</div>
                    <div><strong>Edad:</strong> ${estudiante.edad} años</div>
                    <div><strong>Curso:</strong> ${estudiante.curso}</div>
                    <div><strong>Calificación:</strong> ${estudiante.calificacion}% 
                        <span class="grade-badge grade-${letraGrade}">${estudiante.obtenerLetraCalificacion()}</span>
                    </div>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span><strong>Estado:</strong> ${estudiante.obtenerEstado()} 
                        ${estudiante.estaAprobado() ? '✅' : '❌'}
                    </span>
                    <button class="btn btn-danger" onclick="eliminarEstudiante(${estudiante.id})">
                        Eliminar
                    </button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

// Función para obtener estudiantes filtrados
function obtenerEstudiantesFiltrados() {
    const curso = document.getElementById('filterCourse').value;
    const letra = document.getElementById('filterGrade').value;
    return sistema.obtenerEstudiantesFiltrados(curso, letra);
}

// Función para filtrar estudiantes
function filterStudents() {
    mostrarEstudiantes();
}

// Función para ordenar estudiantes
function sortStudents(criterio) {
    sistema.ordenarEstudiantes(criterio);
    mostrarEstudiantes();
}

// Función para eliminar estudiante
function eliminarEstudiante(id) {
    if (confirm('¿Estás seguro de que quieres eliminar este estudiante?')) {
        if (sistema.eliminarEstudiante(id)) {
            mostrarMensaje('Estudiante eliminado exitosamente', 'success');
            actualizarUI();
        }
    }
}

// Función para limpiar todos los estudiantes
function clearAllStudents() {
    if (confirm('¿Estás seguro de que quieres eliminar TODOS los estudiantes?')) {
        sistema.limpiarTodos();
        mostrarMensaje('Todos los estudiantes han sido eliminados', 'info');
        actualizarUI();
    }
}

// Función para poblar filtros
function poblarFiltros() {
    const filterCourse = document.getElementById('filterCourse');
    sistema.cursos.forEach(curso => {
        const option = document.createElement('option');
        option.value = curso;
        option.textContent = curso;
        filterCourse.appendChild(option);
    });
}

// Función para mostrar mensajes
function mostrarMensaje(mensaje, tipo) {
    // Crear elemento de mensaje
    const messageDiv = document.createElement('div');
    messageDiv.textContent = mensaje;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: bold;
        z-index: 1000;
        animation: slideIn 0.3s ease;
        ${tipo === 'success' ? 'background: #10b981;' : ''}
        ${tipo === 'error' ? 'background: #ef4444;' : ''}
        ${tipo === 'info' ? 'background: #3b82f6;' : ''}
    `;

    document.body.appendChild(messageDiv);

    // Remover después de 3 segundos
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(messageDiv)) {
                document.body.removeChild(messageDiv);
            }
        }, 300);
    }, 3000);
}