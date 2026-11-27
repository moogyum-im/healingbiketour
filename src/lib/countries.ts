// ISO 3166-1 alpha-2 국가 코드 → 한국어 표기. 방문자 통계 국가별 집계에 사용.
export const COUNTRY_NAMES: Record<string, string> = {
  KR: '대한민국',
  US: '미국',
  JP: '일본',
  CN: '중국',
  TW: '대만',
  HK: '홍콩',
  MO: '마카오',
  VN: '베트남',
  TH: '태국',
  SG: '싱가포르',
  MY: '말레이시아',
  ID: '인도네시아',
  PH: '필리핀',
  IN: '인도',
  GB: '영국',
  DE: '독일',
  FR: '프랑스',
  CA: '캐나다',
  AU: '호주',
  RU: '러시아',
  BR: '브라질',
  MN: '몽골',
  AE: '아랍에미리트',
}

export function countryLabel(code: string | null | undefined): string {
  if (!code) return '알 수 없음'
  return COUNTRY_NAMES[code] ?? code
}
