import { Controller, Get, Param } from '@nestjs/common';
import { Atencion } from '../dto/atencion';
import { AtencionesMapper } from '../utils/atenciones-mapper';
import { AtencionesService } from './atenciones.service';

@Controller('api/atenciones')
export class AtencionesController {
  constructor(
    private readonly atencionesService: AtencionesService,
    private readonly mapper: AtencionesMapper,
  ) {}

  @Get()
  async getAtenciones(): Promise<Atencion[]> {
    const atenciones = await this.atencionesService.getAtenciones();
    return atenciones.map((atencion) => this.mapper.toAtencion(atencion));
  }

  @Get(':id')
  async getAtencion(@Param('id') id: string): Promise<Atencion> {
    const atencion = await this.atencionesService.getAtencion(id);
    return this.mapper.toAtencion(atencion);
  }
}
