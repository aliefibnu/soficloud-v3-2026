import { languageForCountry, pickLanguage } from './languages';

describe('Default language', () => {
  it('follows the visitor country, English for every other country', () => {
    expect(languageForCountry('ID').code).toBe('id');
    expect(languageForCountry('cn').code).toBe('zh');
    expect(languageForCountry('KR').code).toBe('ko');
    expect(languageForCountry('JP').code).toBe('ja');
    for (const other of ['US', 'SG', 'MY', 'DE', '', null, undefined]) {
      expect(languageForCountry(other).code).toBe('en');
    }
  });

  it('uses the country language when the visitor has not picked one', async () => {
    const lookup = vi.fn(async () => 'ko');
    expect((await pickLanguage(null, lookup)).code).toBe('ko');
    expect(lookup).toHaveBeenCalledOnce();
  });

  it("keeps the visitor's own pick, without a country lookup", async () => {
    const lookup = vi.fn(async () => 'id');
    expect((await pickLanguage('en', lookup)).code).toBe('en');
    expect((await pickLanguage('ja', lookup)).code).toBe('ja');
    expect(lookup).not.toHaveBeenCalled();
  });

  it('ignores an unknown stored value and falls back to the country language', async () => {
    expect((await pickLanguage('xx', async () => 'id')).code).toBe('id');
    expect((await pickLanguage(null, async () => 'en')).code).toBe('en');
  });
});
