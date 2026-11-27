import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { AtencionApi } from '../dto/atencion-api';
import { Atencion } from '../dto/atencion';

const tasasCopago = new Map([
  ['FONASA', 0.2],
  ['ISAPRE', 0.3],
  ['PARTICULAR', 1],
]);

@Injectable()
export class AtencionesMapper {
  toAtencion(origen: AtencionApi): Atencion {
    const tasa = tasasCopago.get(origen.prevision);
    if (tasa === undefined) {
      throw new InternalServerErrorException(
        'Previsión de salud no reconocida',
      );
    }

    return {
      id: origen.id,
      paciente: `${origen.pacienteNombre.charAt(0)}. ${origen.pacienteApellido}`,
      medico: `${origen.medicoNombre.charAt(0)}. ${origen.medicoApellido}`,
      especialidad: origen.especialidad.toLowerCase(),
      fechaHora: origen.fechaHora,
      prevision: origen.prevision,
      copago: origen.valorConsulta * tasa,
      estado: origen.estado,
    };
  }
}
