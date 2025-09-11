import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

type Country = {
    Name: string;
    Code: string;
};

// Either type Country[] or null and then we initialize the variable to null
let cachedCountries: Country[] | null = null;

export function loadCountries(): Country[] {
    if (cachedCountries) return cachedCountries;

    const filePath = path.resolve(process.cwd(), 'src/server/data/isoCountryCodes.csv');
    const fileContent = fs.readFileSync(filePath, 'utf-8');

    cachedCountries = parse(fileContent, {
        columns: true, // uses the CSV header row as keys
        skip_empty_lines: true,
    }) as Country[];

    return cachedCountries;
}