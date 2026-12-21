const normalizar = (texto) =>
    String(texto || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

// ¿El nombre contiene todas las palabras buscadas? No importan el orden, las mayúsculas ni los acentos.
export const coincideNombre = (nombre, apellido, busqueda) => {
    const completo = normalizar(`${nombre} ${apellido}`)
    return normalizar(busqueda).split(/\s+/).every((palabra) => completo.includes(palabra))
}
