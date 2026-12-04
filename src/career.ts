// First commercial job: Kokos Group (HardCode Bitrix), 11/2021.
export const CAREER_START = new Date(2021, 10, 1);

const MS_PER_YEAR = 365.25 * 24 * 60 * 60 * 1000;

export const YEARS_OF_EXPERIENCE = Math.floor(
  (Date.now() - CAREER_START.getTime()) / MS_PER_YEAR,
);
