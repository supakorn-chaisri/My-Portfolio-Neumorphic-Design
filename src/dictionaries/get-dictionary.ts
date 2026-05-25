// src/dictionaries/get-dictionary.ts
import path from 'path';
import { promises as fs } from 'fs';

/**
 * Load a dictionary JSON file for the given locale.
 * This function runs on the server side (e.g., inside Server Components or API routes).
 * It lazily reads the JSON file from the file system only when needed.
 */
export async function getDictionary(locale: 'en' | 'th'): Promise<Record<string, string>> {
  const dictionaryPath = path.join(process.cwd(), 'src', 'dictionaries', `${locale}.json`);
  const fileContent = await fs.readFile(dictionaryPath, { encoding: 'utf-8' });
  return JSON.parse(fileContent) as Record<string, string>;
}
