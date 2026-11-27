import { AtencionApi } from '../dto/atencion-api';
import { AtencionesMapper } from './atenciones-mapper';

const origen: AtencionApi = {
  id: 'AT-101',
  pacienteRut: '19876543-2',
  pacienteNombre: 'Constanza',
  pacienteApellido: 'Valenzuela',
  medicoNombre: 'Roberto',
  medicoApellido: 'Munoz',
  especialidad: 'CARDIOLOGIA',
  fechaHora: '2026-12-01T09:30:00Z',
  prevision: 'FONASA',
  valorConsulta: 45000,
  estado: 'CONFIRMADA',
  boxAtencion: 'Box 304',
  observacionesInternas: 'Nota interna',
  sucursal: 'Viña del Mar',
  codigoArancelario: 'CARD-01-FON',
};

describe(AtencionesMapper.name, () => {
  const mapper = new AtencionesMapper();

  it.each([
    ['FONASA', 45000, 9000],
    ['ISAPRE', 60000, 18000],
    ['PARTICULAR', 50000, 50000],
  ])('calcula el copago de %s', (prevision, valorConsulta, copago) => {
    expect(
      mapper.toAtencion({ ...origen, prevision, valorConsulta }).copago,
    ).toBe(copago);
  });

  it('formatea nombres y especialidad y solo devuelve los campos públicos', () => {
    const entrada = Object.freeze({ ...origen });
    expect(mapper.toAtencion(entrada)).toStrictEqual({
      id: 'AT-101',
      paciente: 'C. Valenzuela',
      medico: 'R. Munoz',
      especialidad: 'cardiologia',
      fechaHora: '2026-12-01T09:30:00Z',
      prevision: 'FONASA',
      copago: 9000,
      estado: 'CONFIRMADA',
    });
    expect(entrada).toStrictEqual(origen);
  });
});
