export const BG_IMAGE_1 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260512_012043_9764f2d0-5c6e-4faa-94a6-a8253df08c5e.png&w=1280&q=85';

export const BG_IMAGE_2 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260512_012949_6b24738e-6e5f-4b6f-93d7-5772f4d32285.png&w=1280&q=85';

export const SPOTLIGHT_R = 260;
export const GRID_CELL = 48;

export type NavKey = 'Device' | 'Real Stories' | 'Science' | 'Plans' | 'Reach Us';

export const NAV_ITEMS: ReadonlyArray<{ key: NavKey; path: string }> = [
  { key: 'Device', path: '/' },
  { key: 'Real Stories', path: '/real-stories' },
  { key: 'Science', path: '/science' },
  { key: 'Plans', path: '/plans' },
  { key: 'Reach Us', path: '/reach-us' },
];
