import { debeAbonar, mesDePago, mesesAdeudados, nombreMes } from './cuota'
import { coincideNombre } from './buscar'

const dic = (dia) => new Date(2026, 11, dia)

test('debeAbonar: la deuda de un mes anterior bloquea cualquier día', () => {
    expect(debeAbonar({ pago: true, mesesAdeudados: ['2026-11'] }, dic(1))).toBe(true)
    expect(debeAbonar({ pago: false }, dic(11))).toBe(false)
    expect(debeAbonar({ pago: false }, dic(12))).toBe(true)
    expect(debeAbonar({ pago: true, mesesAdeudados: [] }, dic(12))).toBe(false)
    expect(debeAbonar({ role: 'admin', mesesAdeudados: ['2026-11'] }, dic(12))).toBe(false)
    expect(debeAbonar(null)).toBe(false)
})

test('meses: orden, nombre y mes que cubre un pago', () => {
    expect(mesesAdeudados({ mesesAdeudados: ['2027-01', '2026-11'] })).toEqual(['2026-11', '2027-01'])
    expect(nombreMes('2026-11')).toBe('noviembre 2026')
    expect(mesDePago({ mes: '2026-11', fecha: dic(3) })).toEqual({ mes: 10, anio: 2026 })
    expect(mesDePago({ fecha: dic(3) })).toEqual({ mes: 11, anio: 2026 })
})

test('coincideNombre: nombre y apellido en cualquier orden, sin acentos', () => {
    expect(coincideNombre('josé', 'pérez', 'Jose Perez')).toBe(true)
    expect(coincideNombre('josé', 'pérez', ' perez jo ')).toBe(true)
    expect(coincideNombre('josé', 'pérez', '')).toBe(true)
    expect(coincideNombre('josé', 'pérez', 'gomez')).toBe(false)
})
