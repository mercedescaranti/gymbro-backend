/*

Carga backend/.env antes de que nadie lea process.env.

env.ts tiene que ejecutarse antes de que alguien lea process.env. 

Los archivos que lo necesitan lo importan en primera línea (import './env' en config.ts y import '../src/env' en seed.ts).

*/


try {
  process.loadEnvFile(); //  lee el archivo .env de la carpeta desde la que se ejecutó el comando y copia sus valores a process.env
} catch {
  // Sin archivo .env: se usan las variables que ya tenga el sistema.
}
