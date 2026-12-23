import * as fs from 'fs';
import * as path from 'path';
import { parse } from 'csv-parse/sync';

const carpetaDatos = path.join(__dirname, '..', 'data');

// Lee un archivo JSON de la carpeta api/data
export function leerJson(archivo: string) {
  return JSON.parse(fs.readFileSync(path.join(carpetaDatos, archivo), 'utf-8'));
}

// Lee un CSV de api/data: cada fila es un objeto con las columnas como claves
export function leerCsv(archivo: string): Record<string, string>[] {
  return parse(fs.readFileSync(path.join(carpetaDatos, archivo), 'utf-8'), {
    columns: true,
    skip_empty_lines: true,
  });
}
