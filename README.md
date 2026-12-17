# 조립디자인스튜디오

디자인 스튜디오와 프리랜서를 위한 포트폴리오 홈페이지 템플릿입니다. 작업 사례와 제작 과정을 소개하고 프로젝트 문의를 받으세요.

미리보기: https://studio-noll.joripspace.run

## 구성

- 스튜디오 소개
- 작업 사례
- 작업 과정
- 프로젝트 문의

홈페이지 내용과 게시판, 신청 양식은 JoripCMS 관리자(`/admin`)에서 수정합니다.

## 시작하기

```sh
npm ci
npm run verify
```

JoripSpace 템플릿 마켓에서 설치하면 프로젝트에 이 저장소의 코드와 `migrations/`가 함께 들어갑니다. 배포하기 전에 D1 마이그레이션을 적용하세요.

최초 관리자를 만들려면 프로젝트 Secret에 32~128자 영문·숫자·밑줄·하이픈으로 구성한 `ADMIN_SETUP_TOKEN`을 등록하고 `/admin/setup`에서 입력합니다. 첫 계정을 만든 뒤에는 Secret을 삭제해도 됩니다.

## 파일 구조

- `frontend/`: 공개 홈페이지 HTML·CSS·JS와 이미지
- `cms/`: 프로젝트 설정과 CMS 확장
- `src/`: JoripCMS 관리 코드 (템플릿 업데이트로 관리)
- `migrations/`: D1 스키마와 초기 콘텐츠
