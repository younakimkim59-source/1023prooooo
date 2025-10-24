# 🚀 배포 가이드

이 가이드는 flipTURN 포트폴리오를 Firebase Hosting에 배포하는 방법을 안내합니다.

## 📋 사전 준비사항

- [x] Node.js 설치 (v14 이상 권장)
- [x] npm 또는 yarn 설치
- [x] Google 계정
- [x] Firebase 프로젝트 생성 완료
- [x] Firebase 구성 완료 (`js/firebase-config.js`)

## 🔥 Firebase CLI 설치

### 1. Firebase Tools 전역 설치

```bash
npm install -g firebase-tools
```

### 2. 설치 확인

```bash
firebase --version
```

정상 설치되면 버전 번호가 표시됩니다 (예: `13.0.0`).

## 🔐 Firebase 로그인

### 1. 로그인 명령 실행

```bash
firebase login
```

### 2. 브라우저 인증
- 자동으로 브라우저가 열립니다
- Google 계정으로 로그인
- Firebase CLI 접근 권한 허용

### 3. 로그인 확인

```bash
firebase projects:list
```

본인의 Firebase 프로젝트 목록이 표시되면 성공!

## ⚙️ Firebase 프로젝트 초기화

### 1. 프로젝트 폴더로 이동

```bash
cd 경로/flipTURN-portfolio
```

### 2. Firebase 초기화

```bash
firebase init
```

### 3. 대화형 설정

#### 3-1. 사용할 Firebase 기능 선택
```
? Which Firebase features do you want to set up for this directory?
  ◯ Realtime Database
  ◉ Firestore
  ◉ Hosting
  ◯ Storage
  ◯ Functions
```
**선택**: Firestore, Hosting (스페이스바로 선택, 엔터로 확인)

#### 3-2. 프로젝트 선택
```
? Please select an option:
  ❯ Use an existing project
    Create a new project
    Add Firebase to an existing Google Cloud Platform project
    Don't set up a default project
```
**선택**: Use an existing project → 본인의 프로젝트 선택

#### 3-3. Firestore 규칙 파일
```
? What file should be used for Firestore Rules?
```
**입력**: `firestore.rules` (이미 존재하면 덮어쓰기 No)

#### 3-4. Firestore 인덱스 파일
```
? What file should be used for Firestore indexes?
```
**입력**: `firestore.indexes.json` (이미 존재하면 덮어쓰기 No)

#### 3-5. Public 디렉토리
```
? What do you want to use as your public directory?
```
**입력**: `.` (현재 디렉토리)

#### 3-6. SPA 설정
```
? Configure as a single-page app (rewrite all urls to /index.html)?
```
**선택**: Yes

#### 3-7. GitHub 자동 배포
```
? Set up automatic builds and deploys with GitHub?
```
**선택**: No (나중에 설정 가능)

#### 3-8. 기존 index.html 덮어쓰기
```
? File index.html already exists. Overwrite?
```
**선택**: No (절대로 Yes 선택하지 마세요!)

### 4. 초기화 완료 확인

다음 파일들이 생성/업데이트됩니다:
- `.firebaserc` - 프로젝트 설정
- `firebase.json` - 호스팅 설정 (이미 존재)
- `firestore.rules` - Firestore 규칙 (이미 존재)
- `firestore.indexes.json` - Firestore 인덱스 (이미 존재)

## 🎯 배포 전 체크리스트

### 필수 확인 사항

- [ ] Firebase 구성 완료 (`js/firebase-config.js`에 본인의 설정)
- [ ] 개인 정보 수정 완료 (이름, 연락처, 이메일)
- [ ] 프로젝트 이미지 추가 완료
- [ ] 블로그 이미지 추가 완료
- [ ] 이력서 PDF 추가 (선택사항)
- [ ] 파비콘 추가 (선택사항)
- [ ] 로컬 테스트 완료
- [ ] `sitemap.xml`의 URL 업데이트
- [ ] `robots.txt`의 URL 업데이트

### sitemap.xml 업데이트

배포 전에 `sitemap.xml`의 모든 URL을 본인의 Firebase 호스팅 URL로 변경:

```xml
<!-- 변경 전 -->
<loc>https://your-project-id.web.app/</loc>

<!-- 변경 후 -->
<loc>https://flipturn-portfolio.web.app/</loc>
```

### robots.txt 업데이트

`robots.txt`의 Sitemap URL도 업데이트:

```
Sitemap: https://flipturn-portfolio.web.app/sitemap.xml
```

## 🚀 배포 실행

### 1. 전체 배포 (Hosting + Firestore)

```bash
firebase deploy
```

### 2. Hosting만 배포

```bash
firebase deploy --only hosting
```

### 3. Firestore 규칙만 배포

```bash
firebase deploy --only firestore:rules
```

### 4. 배포 진행 상황

```
=== Deploying to 'flipturn-portfolio'...

i  deploying firestore, hosting
i  firestore: checking firestore.rules for compilation errors...
✔  firestore: rules file firestore.rules compiled successfully
i  hosting[flipturn-portfolio]: beginning deploy...
i  hosting[flipturn-portfolio]: found 15 files in .
✔  hosting[flipturn-portfolio]: file upload complete
i  hosting[flipturn-portfolio]: finalizing version...
✔  hosting[flipturn-portfolio]: version finalized
i  hosting[flipturn-portfolio]: releasing new version...
✔  hosting[flipturn-portfolio]: release complete

✔  Deploy complete!

Project Console: https://console.firebase.google.com/project/flipturn-portfolio/overview
Hosting URL: https://flipturn-portfolio.web.app
```

## 🎉 배포 완료!

### 1. 사이트 접속

제공된 Hosting URL로 접속:
```
https://your-project-id.web.app
또는
https://your-project-id.firebaseapp.com
```

### 2. 배포 확인

- [ ] 모든 섹션이 정상 표시되는지 확인
- [ ] 이미지가 모두 로드되는지 확인
- [ ] 댓글 작성 기능 테스트
- [ ] 반응형 디자인 확인 (모바일, 태블릿)
- [ ] 네비게이션 링크 작동 확인
- [ ] 연락처 정보 확인

### 3. Firebase Console 확인

[Firebase Console](https://console.firebase.google.com/) 접속하여:
- Hosting 탭에서 배포 내역 확인
- Firestore 탭에서 댓글 데이터 확인

## 🔄 재배포 (업데이트)

파일을 수정한 후 다시 배포하려면:

```bash
# 1. 변경사항 확인
# 2. 로컬 테스트
# 3. 재배포
firebase deploy
```

## 🌐 커스텀 도메인 연결 (선택사항)

### 1. Firebase Console 접속
- Hosting 섹션 > "도메인 추가" 클릭

### 2. 도메인 입력
- 소유한 도메인 입력 (예: `flipturn.com`)

### 3. DNS 설정
- Firebase가 제공하는 DNS 레코드를 도메인 등록 업체에서 설정
- A 레코드 또는 TXT 레코드 추가

### 4. SSL 인증서 자동 발급
- Firebase가 자동으로 SSL 인증서 발급 (무료)
- 최대 24시간 소요

## 🛠 유용한 Firebase CLI 명령어

### 로컬 호스팅 미리보기
```bash
firebase serve
```
로컬에서 `http://localhost:5000`으로 접속하여 배포 전 테스트

### 배포 내역 확인
```bash
firebase hosting:channel:list
```

### 이전 버전으로 롤백
```bash
firebase hosting:rollback
```

### 프로젝트 정보 확인
```bash
firebase projects:list
firebase use
```

### 로그 확인
```bash
firebase functions:log
```

## ⚠️ 주의사항

### 1. API 키 보안
- `js/firebase-config.js`의 API 키는 공개되어도 괜찮습니다
- Firebase 보안 규칙으로 보호됩니다
- 그래도 `.env` 파일 사용을 원하면 빌드 도구 필요

### 2. Firestore 보안 규칙
- 프로덕션 배포 전 반드시 보안 규칙 설정
- 테스트 모드로 배포하지 마세요
- `firestore.rules` 파일 검토 필수

### 3. 비용 관리
- Firebase 무료 티어 한도 확인
- Hosting: 10GB 저장소, 360MB/day 전송
- Firestore: 50,000 읽기, 20,000 쓰기/day

### 4. 캐싱
- 정적 파일은 자동으로 캐싱됩니다
- 캐시 무효화: `firebase.json`의 headers 설정 참고

## 🐛 문제 해결

### 배포가 실패하는 경우

```bash
# 1. Firebase CLI 업데이트
npm update -g firebase-tools

# 2. 로그아웃 후 재로그인
firebase logout
firebase login

# 3. 프로젝트 재선택
firebase use --add
```

### 404 에러가 발생하는 경우
- `firebase.json`의 rewrites 설정 확인
- SPA 설정이 되어있는지 확인

### 이미지가 표시되지 않는 경우
- 이미지 경로가 올바른지 확인
- 대소문자 구분 확인
- 이미지 파일이 실제로 존재하는지 확인

### Firestore 연결 실패
- Firebase 구성이 올바른지 확인
- Firestore Database가 생성되었는지 확인
- 브라우저 콘솔에서 에러 메시지 확인

## 📊 배포 후 분석

### Google Analytics 연동 (선택사항)

1. Firebase Console > Analytics
2. Google Analytics 연결
3. `index.html`에 Analytics 코드 추가

### 성능 모니터링

1. Firebase Console > Performance
2. Performance Monitoring SDK 설치
3. 성능 지표 확인

## ✅ 최종 체크리스트

- [ ] Firebase CLI 설치 및 로그인 완료
- [ ] Firebase 프로젝트 초기화 완료
- [ ] 배포 전 체크리스트 확인
- [ ] `sitemap.xml` URL 업데이트
- [ ] `robots.txt` URL 업데이트
- [ ] 첫 배포 성공
- [ ] 웹사이트 정상 작동 확인
- [ ] 모바일/태블릿 테스트 완료
- [ ] 댓글 기능 테스트 완료
- [ ] Firestore 보안 규칙 설정 완료
- [ ] 커스텀 도메인 연결 (선택사항)
- [ ] Google Analytics 연동 (선택사항)

## 🎓 추가 학습 자료

- [Firebase Hosting 공식 문서](https://firebase.google.com/docs/hosting)
- [Firestore 보안 규칙](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase CLI Reference](https://firebase.google.com/docs/cli)

---

**축하합니다! 🎉**

flipTURN 포트폴리오가 성공적으로 배포되었습니다!
이제 전 세계 누구나 본인의 포트폴리오를 볼 수 있습니다.

© 2025 flipTURN All Rights Reserved.

