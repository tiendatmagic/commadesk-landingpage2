export interface ModuleTheme {
  id: 'brand';
  accentHex: string;
  softBg: string;
  softBorder: string;
  softText: string;
  dotClass: string;
}

const BRAND_THEME: ModuleTheme = {
  id: 'brand',
  accentHex: '#FF4D38',
  softBg: 'bg-[#FFF5F3]',
  softBorder: 'border-[#FF4D38]/20',
  softText: 'text-[#C83220]',
  dotClass: 'bg-[#FF4D38]',
};

export function getModuleTheme(_pathname?: string | null): ModuleTheme {
  return BRAND_THEME;
}
