# SansanSalud BFF

Backend for Frontend en NestJS y TypeScript. Consulta la API hospitalaria simulada con Axios, reduce los datos al modelo público, abrevia los nombres y calcula el copago según la previsión.

- `src/atenciones/`: módulo, controlador REST y servicio Axios.
- `src/dto/`: modelos de la API hospitalaria y del BFF.
- `src/utils/`: transformación de atenciones.
- `swagger.yaml`: contrato de la API hospitalaria.
- `sansansalud-mockoon.json`: entorno de Mockoon.

## Ejecutar

Abre `sansansalud-mockoon.json` con **File → Open environment** en Mockoon Desktop 9.5.0 y pulsa **Start**. Mockoon escucha en el puerto 3001. También puedes iniciarlo desde la raíz con:

```sh
npx --yes @mockoon/cli@9.5.0 start --data ./sansansalud-mockoon.json
```

En otra terminal, desde la raíz:

```sh
npm ci
npm run start:dev
```

El BFF escucha en el puerto 3000 con CORS habilitado. La variable de entorno opcional `MOCKOON_BASE_URL` permite cambiar la URL base hospitalaria (por defecto `http://localhost:3001`).

## Endpoints

- `GET http://localhost:3000/api/atenciones` devuelve un arreglo de tres atenciones.
- `GET http://localhost:3000/api/atenciones/AT-101` devuelve la atención solicitada.

Ejemplo de detalle (HTTP 200):

```json
{
  "id": "AT-101",
  "paciente": "C. Valenzuela",
  "medico": "R. Munoz",
  "especialidad": "cardiologia",
  "fechaHora": "2026-12-01T09:30:00Z",
  "prevision": "FONASA",
  "copago": 9000,
  "estado": "CONFIRMADA"
}
```

Un ID inexistente devuelve HTTP 404 con `{"statusCode":404,"message":"Atención médica no encontrada","error":"Not Found"}`. Una falla hospitalaria devuelve HTTP 500 con `{"statusCode":500,"message":"No se pudo consultar el sistema hospitalario","error":"Internal Server Error"}`.

## Compilar y probar

```sh
npm run build
npm test -- --runInBand
npm run test:e2e -- --runInBand
```
