import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import axios from 'axios';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';

describe('API de atenciones (e2e)', () => {
  let app: INestApplication<App>;
  let get: jest.SpiedFunction<ReturnType<typeof axios.create>['get']>;
  const ruta = '/api/atenciones';
  const registro = {
    id: 'AT-101',
    pacienteNombre: 'Constanza',
    pacienteApellido: 'Valenzuela',
    medicoNombre: 'Roberto',
    medicoApellido: 'Munoz',
    especialidad: 'CARDIOLOGIA',
    fechaHora: '2026-12-01T09:30:00Z',
    prevision: 'FONASA',
    valorConsulta: 45000,
    estado: 'CONFIRMADA',
    pacienteRut: '19876543-2',
  };
  const publico = {
    id: 'AT-101',
    paciente: 'C. Valenzuela',
    medico: 'R. Munoz',
    especialidad: 'cardiologia',
    fechaHora: '2026-12-01T09:30:00Z',
    prevision: 'FONASA',
    copago: 9000,
    estado: 'CONFIRMADA',
  };

  beforeAll(async () => {
    const cliente = axios.create();
    get = jest.spyOn(cliente, 'get');
    jest.spyOn(axios, 'create').mockReturnValue(cliente);

    const modulo = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = modulo.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
    jest.restoreAllMocks();
  });

  it('devuelve 200 y transforma el listado y el detalle', async () => {
    get.mockResolvedValueOnce({ data: [registro] });
    await request(app.getHttpServer()).get(ruta).expect(200, [publico]);
    expect(get).toHaveBeenLastCalledWith(ruta);

    get.mockResolvedValueOnce({ data: registro });
    await request(app.getHttpServer())
      .get(ruta + '/AT-101')
      .expect(200, publico);
    expect(get).toHaveBeenLastCalledWith(ruta + '/AT-101');
  });

  it('devuelve 500 controlado si la API externa responde con un error interno', async () => {
    get.mockRejectedValueOnce(
      new axios.AxiosError('Falla interna', undefined, undefined, undefined, {
        data: {},
        status: 500,
        statusText: 'Internal Server Error',
        headers: {},
        config: { headers: new axios.AxiosHeaders() },
      }),
    );
    await request(app.getHttpServer()).get(ruta).expect(500, {
      statusCode: 500,
      message: 'No se pudo consultar el sistema hospitalario',
      error: 'Internal Server Error',
    });
  });
});
