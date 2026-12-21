const MESES = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
]

// Meses anteriores impagos ('YYYY-MM'), del más viejo al más nuevo
export const mesesAdeudados = (user) => [...(user?.mesesAdeudados || [])].sort()

// '2026-11' → 'noviembre 2026'
export const nombreMes = (clave) => {
    const [anio, mes] = clave.split('-')
    return `${MESES[Number(mes) - 1]} ${anio}`
}

// Mismo criterio que el servidor: quien debe un mes anterior está bloqueado hasta pagarlo;
// la cuota del mes en curso se exige a partir del día 12.
export const debeAbonar = (user, fecha = new Date()) => {
    if (!user || user.role === 'admin') return false
    if (mesesAdeudados(user).length > 0) return true
    return fecha.getDate() >= 12 && !user.pago
}

// Mes que cubre un pago: { mes: 0-11, anio }. Los pagos viejos sólo tienen la fecha.
export const mesDePago = (pago) => {
    if (pago.mes) {
        const [anio, mes] = pago.mes.split('-').map(Number)
        return { mes: mes - 1, anio }
    }
    const fecha = new Date(pago.fecha)
    return { mes: fecha.getMonth(), anio: fecha.getFullYear() }
}
