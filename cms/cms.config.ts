export const cmsConfig = {
  id: 'studio-noll',
  name: 'Jorip Studio · JoripCMS',
  adminTitle: 'Jorip Studio · JoripCMS',
  adminDescription: '홈페이지 운영 및 콘텐츠 관리',
  adminBaseUrl: 'https://studio-noll.joripspace.run/admin',
  emailDomain: 'studio-noll.joripspace.run',
  lmsVideoProviders: ['youtube', 'vimeo', 'cloudflare-stream'],
  modules: [
    'dashboard',
    'users',
    'inquiries',
    'cases',
    'faqs',
    'posts',
    'forms',
    'shop',
    'lms',
    'media',
    'audit',
    'operations',
    'modules',
    'settings',
  ],
} as const;

export type CmsModuleId = (typeof cmsConfig.modules)[number];

