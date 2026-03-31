import { describe, it, expect } from 'vitest';
import { translations } from './translations';

describe('translations', () => {
    it('should have the same keys for all languages', () => {
        const languages = Object.keys(translations) as Array<keyof typeof translations>;
        const enKeys = Object.keys(translations.en).sort();

        languages.forEach(lang => {
            const currentKeys = Object.keys(translations[lang]).sort();
            expect(currentKeys).toEqual(enKeys);
        });
    });

    it('should have all expected languages', () => {
        expect(translations).toHaveProperty('en');
        expect(translations).toHaveProperty('es');
        expect(translations).toHaveProperty('ca');
    });
});
