import axios, { AxiosError } from 'axios';
import { AtencionesService } from './atenciones.service';

describe(AtencionesService.name, () => {
  afterEach(() => jest.restoreAllMocks());

  function servicioConError(error: AxiosError) {
    const cliente = axios.create();
    jest.spyOn(cliente, 'get').mockRejectedValue(error);
    jest.spyOn(axios, 'create').mockReturnValue(cliente);
    return new AtencionesService();
  }

  it('traduce el 404 externo a un 404 de detalle', async () => {
    const error = new AxiosError('Mensaje interno');
    error.response = {
      data: {},
      status: 404,
      statusText: 'Not Found',
      headers: {},
      config: { headers: new axios.AxiosHeaders() },
    };
    const service = servicioConError(error);

    await expect(service.getAtencion('AT-999')).rejects.toMatchObject({
      status: 404,
      message: 'Atención médica no encontrada',
    });
    await expect(service.getAtenciones()).rejects.toMatchObject({
      status: 500,
    });
  });

  it.each(['ECONNREFUSED', 'ECONNABORTED'])(
    'controla %s en ambas operaciones',
    async (codigo) => {
      const service = servicioConError(
        new AxiosError('Mensaje interno', codigo),
      );
      const esperado = {
        status: 500,
        message: 'No se pudo consultar el sistema hospitalario',
      };

      await expect(service.getAtenciones()).rejects.toMatchObject(esperado);
      await expect(service.getAtencion('AT-101')).rejects.toMatchObject(
        esperado,
      );
    },
  );
});
