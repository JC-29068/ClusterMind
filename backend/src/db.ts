import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = path.join(__dirname, '../../../data');

export const readDB = async <T>(filename: string): Promise<T[]> => {
  try {
    const data = await fs.readFile(path.join(DATA_DIR, filename), 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

export const writeDB = async <T>(filename: string, data: T[]): Promise<void> => {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(path.join(DATA_DIR, filename), JSON.stringify(data, null, 2));
};
