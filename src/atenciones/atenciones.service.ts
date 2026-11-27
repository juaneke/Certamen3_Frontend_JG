import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import axios from 'axios';
import { AtencionApi } from '../dto/atencion-api';

@Injectable()
export class AtencionesService {
  private readonly api = axios.create({
    baseURL: process.env.MOCKOON_BASE_URL || 'http://localhost:3001',
    timeout: 5000,
  });

  async getAtenciones(): Promise<AtencionApi[]> {
    return this.consultar<AtencionApi[]>('/api/atenciones');
  }

  async getAtencion(id: string): Promise<AtencionApi> {
    return this.consultar<AtencionApi>(
      `/api/atenciones/${encodeURIComponent(id)}`,
      true,
    );
  }

  private async consultar<T>(ruta: string, esDetalle = false): Promise<T> {
    try {
      const { data } = await this.api.get<T>(ruta);
      return data;
    } catch (error) {
      if (
        esDetalle &&
        axios.isAxiosError(error) &&
        error.response?.status === 404
      ) {
        throw new NotFoundException('Atención médica no encontrada');
      }

      throw new InternalServerErrorException(
        'No se pudo consultar el sistema hospitalario',
      );
    }
  }
}
