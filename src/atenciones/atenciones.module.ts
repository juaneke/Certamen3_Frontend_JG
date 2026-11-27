import { Module } from '@nestjs/common';
import { AtencionesMapper } from '../utils/atenciones-mapper';
import { AtencionesController } from './atenciones.controller';
import { AtencionesService } from './atenciones.service';

@Module({
  controllers: [AtencionesController],
  providers: [AtencionesService, AtencionesMapper],
})
export class AtencionesModule {}
