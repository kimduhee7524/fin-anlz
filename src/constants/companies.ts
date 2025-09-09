export interface Company {
  name: string;
  code: string;
  gradient: string;
  logoUrl?: string; // 로고 이미지 URL (옵셔널)
}

export const companies: Company[] = [
  { name: '삼성전자', code: '005930', gradient: 'from-blue-600 to-blue-800' },
  { name: 'SK하이닉스', code: '000660', gradient: 'from-red-600 to-red-800' },
  {
    name: 'LG에너지솔루션',
    code: '373220',
    gradient: 'from-green-600 to-green-800',
  },
  {
    name: '삼성바이오로직스',
    code: '207940',
    gradient: 'from-purple-600 to-purple-800',
  },
  {
    name: '현대자동차',
    code: '005380',
    gradient: 'from-indigo-600 to-indigo-800',
  },
  {
    name: 'NAVER',
    code: '035420',
    gradient: 'from-emerald-600 to-emerald-800',
  },
  { name: 'Kakao', code: '035720', gradient: 'from-yellow-600 to-yellow-800' },
  { name: 'LG화학', code: '051910', gradient: 'from-pink-600 to-pink-800' },
  { name: '기아', code: '000270', gradient: 'from-cyan-600 to-cyan-800' },
  {
    name: '포스코홀딩스',
    code: '005490',
    gradient: 'from-orange-600 to-orange-800',
  },
];
