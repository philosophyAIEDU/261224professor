# 경영학과 교수 연구 홈페이지 (Next.js + Tailwind CSS)

모던 아카데믹 스타일(화이트/네이비 + 골드 포인트)로 제작된 경영학과 교수 개인 연구 사이트입니다.
UI 코드를 건드리지 않고 `src/data/` 폴더의 데이터 파일만 수정하여 프로필, 논문, 강의, 연구실 소식을 간편하게 관리할 수 있으며, GitHub 연동 후 Vercel에서 무료로 자동 배포할 수 있습니다.

## 주요 구성

- **프로필 & 약력 (`#about`, `/cv`)**: 교수 소개, 학력, 경력·학회 활동, 수상 내역, 인쇄/PDF 저장 가능한 전용 CV 페이지
- **연구 분야 & 논문 목록 (`#research`)**: 4대 연구 분야 카드, 국제학술지(SSCI)/국내학술지(KCI)/Working Paper/저서 필터, 분야별 필터, 키워드 검색, 초록 펼치기, BibTeX 원클릭 복사
- **강의 소개 (`#teaching`)**: 학부 / 대학원·MBA 구분 필터, 과목 코드·학기·강의 시간·주요 주제
- **연구실 & 최근 소식 (`#lab`)**: 연구실 소개, 지도학생(박사/석사) 및 졸업생 진로, 대학원생 모집 안내, 학술·수상·언론 소식
- **연락처 & 면담 안내 (`#contact`)**: 이메일 원클릭 복사, 연구실 위치, 전화번호, Office Hours

---

## 1. 교수님 정보 수정 방법

아래 4개 파일의 내용만 교수님 실제 정보로 교체하시면 됩니다.

| 수정할 항목 | 파일 경로 |
| --- | --- |
| 성함, 소속, 소개, 학력, 경력, 수상, 연락처, 학술 링크 | `src/data/profile.ts` |
| 연구 분야, 논문(SSCI/KCI/Working Paper), 저서, 초록, BibTeX | `src/data/publications.ts` |
| 학부 및 대학원·MBA 담당 강의 | `src/data/courses.ts` |
| 연구실 소개, 지도학생, 졸업생, 최근 소식 | `src/data/lab.ts` |

### 프로필 사진 넣기
1. 교수님 프로필 사진 파일을 `public/professor.jpg` 경로에 저장합니다.
2. `src/components/HeroSection.tsx`의 프로필 카드 주석 안내에 따라 플레이스홀더 영역을 `<img src="/professor.jpg" ... />`로 교체합니다.

### CV PDF 파일 직접 연결하기 (선택)
- 기본값은 웹사이트 내 인쇄/PDF 저장 가능한 `/cv` 페이지로 연결됩니다.
- 기존에 작성해 두신 PDF 파일이 있다면 `public/cv.pdf`에 넣고 `src/data/profile.ts`의 `cvPdfUrl`을 `"/cv.pdf"`로 지정하세요.

---

## 2. 로컬에서 미리보기

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 에 접속하여 확인할 수 있습니다.

---

## 3. GitHub에 올리고 Vercel로 배포하기

### 1단계: GitHub 저장소 생성 및 푸시
1. [GitHub](https://github.com/new)에서 새 저장소(예: `professor-research-site`)를 생성합니다. (README/gitignore는 추가하지 않고 빈 저장소로 만듭니다.)
2. 터미널에서 아래 명령어를 실행합니다.

```bash
git remote add origin https://github.com/<본인-깃허브-아이디>/<저장소-이름>.git
git branch -M main
git push -u origin main
```

### 2단계: Vercel 배포
1. [Vercel](https://vercel.com)에 GitHub 계정으로 로그인합니다.
2. **Add New → Project**를 클릭하고 방금 올린 GitHub 저장소를 **Import**합니다.
3. Framework Preset이 `Next.js`로 자동 인식됩니다. 별도 설정 없이 **Deploy** 버튼을 누릅니다.
4. 약 1~2분 후 `https://<프로젝트명>.vercel.app` 주소로 사이트가 배포됩니다.
5. 이후 `src/data/` 파일을 수정해 GitHub에 `git push`할 때마다 Vercel이 자동으로 최신 버전을 재배포합니다.
