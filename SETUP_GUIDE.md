# 🚀 flipTURN Portfolio 설정 가이드

이 가이드는 포트폴리오 웹사이트를 처음 설정하는 방법을 단계별로 안내합니다.

## 📋 사전 준비사항

- [ ] 웹 브라우저 (Chrome, Firefox, Safari, Edge 등)
- [ ] 텍스트 에디터 (VS Code 권장)
- [ ] Git (선택사항, 버전 관리용)
- [ ] Google 계정 (Firebase 사용)

## 🎯 단계별 설정

### Step 1: 프로젝트 파일 준비

1. **프로젝트 폴더 구조 확인**
```
flipTURN-portfolio/
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── main.js
│   └── firebase-config.js
├── assets/
│   ├── projects/
│   ├── blog/
│   └── resume.pdf
└── firebase.json
```

2. **에셋 폴더 생성**
   - `assets/projects/` 폴더에 프로젝트 이미지 추가
   - `assets/blog/` 폴더에 블로그 이미지 추가
   - `assets/` 폴더에 이력서 PDF 파일 추가

### Step 2: 개인 정보 수정

#### 2-1. Contact 정보 수정 (`index.html`)

Line 412-438 부근에서 연락처 정보를 본인의 정보로 변경:

```html
<div class="contact-card">
    <div class="contact-icon">
        <i class="fas fa-user"></i>
    </div>
    <h3>이름</h3>
    <p>본인의 이름</p>
</div>

<div class="contact-card">
    <div class="contact-icon">
        <i class="fas fa-phone"></i>
    </div>
    <h3>전화</h3>
    <p>본인의 전화번호</p>
</div>

<div class="contact-card">
    <div class="contact-icon">
        <i class="fas fa-envelope"></i>
    </div>
    <h3>이메일</h3>
    <p><a href="mailto:your-email@example.com">your-email@example.com</a></p>
</div>

<div class="contact-card">
    <div class="contact-icon">
        <i class="fab fa-instagram"></i>
    </div>
    <h3>Instagram</h3>
    <p><a href="https://www.instagram.com/your_username" target="_blank" rel="noopener">@your_username</a></p>
</div>
```

#### 2-2. 자기소개 수정 (`index.html`)

Line 67-81 부근에서 자기소개 내용을 수정:

```html
<h1 class="intro-greeting">안녕하세요! 👋</h1>
<h2 class="intro-title">
    <span class="flip-text">본인의 철학</span>에서<br>
    <span class="turn-text">본인의 목표</span>로
</h2>
<p class="intro-description">
    저는 <strong>본인의 이름</strong>입니다.<br>
    본인의 소개와 관심사를 작성하세요.<br>
    본인의 목표와 비전을 작성하세요.
</p>
```

### Step 3: 프로젝트 추가/수정

`index.html`의 프로젝트 섹션(Line 94-166)에서 본인의 프로젝트로 변경:

```html
<div class="project-card">
    <div class="project-thumbnail">
        <img src="assets/projects/your-project.jpg" alt="프로젝트 설명" loading="lazy">
    </div>
    <div class="project-info">
        <h3 class="project-title">프로젝트 이름</h3>
        <p class="project-description">프로젝트 설명을 작성하세요.</p>
        <div class="project-tags">
            <span class="tag">기술1</span>
            <span class="tag">기술2</span>
            <span class="tag">기술3</span>
        </div>
        <a href="#" class="project-link">자세히 보기 →</a>
    </div>
</div>
```

### Step 4: 이미지 준비

#### 4-1. 프로젝트 이미지
- **크기**: 가로 1200px × 세로 900px (4:3 비율)
- **형식**: JPG 또는 WebP 권장
- **저장 위치**: `assets/projects/`
- **파일명 예시**: `project1.jpg`, `project2.jpg`

#### 4-2. 블로그 이미지
- **크기**: 가로 1600px × 세로 900px (16:9 비율)
- **형식**: JPG 또는 WebP 권장
- **저장 위치**: `assets/blog/`
- **파일명 예시**: `post1.jpg`, `post2.jpg`

#### 4-3. 이력서 PDF
- **저장 위치**: `assets/resume.pdf`

### Step 5: Firebase 설정 (댓글 기능용)

#### 5-1. Firebase 프로젝트 생성

1. [Firebase Console](https://console.firebase.google.com/) 접속
2. "프로젝트 추가" 클릭
3. 프로젝트 이름 입력 (예: `flipTURN-portfolio`)
4. Google Analytics 설정 (선택사항)
5. 프로젝트 생성 완료 대기

#### 5-2. 웹 앱 등록

1. Firebase 프로젝트 개요 페이지에서 웹 아이콘(`</>`) 클릭
2. 앱 닉네임 입력 (예: `Portfolio Website`)
3. Firebase Hosting 설정 체크박스는 선택 해제 (나중에 설정)
4. "앱 등록" 클릭
5. Firebase SDK 구성 정보가 표시됨 - **복사해두기!**

```javascript
// 이런 형태로 표시됩니다
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

#### 5-3. Firestore Database 설정

1. 왼쪽 메뉴에서 "Firestore Database" 선택
2. "데이터베이스 만들기" 클릭
3. **보안 규칙 모드 선택**:
   - **프로덕션 모드**: 보안은 강화되나 수동으로 규칙 설정 필요 (권장)
   - **테스트 모드**: 30일간 누구나 읽기/쓰기 가능 (개발용)
4. **위치 선택**: `asia-northeast3` (Seoul) 권장
5. "사용 설정" 클릭

#### 5-4. Firebase 구성 정보 입력

1. `js/firebase-config.js` 파일 열기
2. `firebaseConfig` 객체를 5-2에서 복사한 정보로 교체:

```javascript
const firebaseConfig = {
    apiKey: "여기에_본인의_API_KEY",
    authDomain: "여기에_본인의_AUTH_DOMAIN",
    projectId: "여기에_본인의_PROJECT_ID",
    storageBucket: "여기에_본인의_STORAGE_BUCKET",
    messagingSenderId: "여기에_본인의_SENDER_ID",
    appId: "여기에_본인의_APP_ID"
};
```

#### 5-5. Firestore 보안 규칙 설정

1. Firebase Console > Firestore Database > 규칙 탭
2. 아래 규칙을 복사하여 붙여넣기:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /comments/{comment} {
      allow read: if true;
      allow create: if request.resource.data.keys().hasAll(['name', 'text', 'timestamp'])
                    && request.resource.data.name is string
                    && request.resource.data.text is string
                    && request.resource.data.name.size() > 0
                    && request.resource.data.name.size() <= 50
                    && request.resource.data.text.size() > 0
                    && request.resource.data.text.size() <= 500;
      allow update, delete: if false;
    }
  }
}
```

3. "게시" 클릭

### Step 6: 로컬 테스트

#### 방법 1: VS Code Live Server (권장)

1. VS Code에서 프로젝트 폴더 열기
2. Live Server 확장 프로그램 설치 (아직 없다면)
3. `index.html` 파일을 우클릭
4. "Open with Live Server" 선택
5. 브라우저가 자동으로 열림

#### 방법 2: Python 간단 서버

```bash
# 프로젝트 폴더로 이동
cd 경로/flipTURN-portfolio

# Python 3
python -m http.server 8000

# 브라우저에서 http://localhost:8000 접속
```

#### 방법 3: 직접 열기 (제한적)

- `index.html` 파일을 더블클릭하여 브라우저에서 열기
- ⚠️ Firebase 기능이 제대로 작동하지 않을 수 있음

### Step 7: 댓글 기능 테스트

1. 로컬 서버 실행
2. Blog 섹션으로 스크롤
3. 댓글 작성 폼에 이름과 댓글 입력
4. "댓글 작성" 버튼 클릭
5. Firebase Console > Firestore Database에서 데이터 확인

✅ 댓글이 표시되면 성공!

### Step 8: Firebase Hosting으로 배포 (선택사항)

#### 8-1. Firebase CLI 설치

```bash
npm install -g firebase-tools
```

#### 8-2. Firebase 로그인

```bash
firebase login
```

브라우저가 열리면 Google 계정으로 로그인

#### 8-3. Firebase 초기화

```bash
cd 경로/flipTURN-portfolio
firebase init
```

대화형 설정:
1. **어떤 기능을 사용하시겠습니까?**
   - [x] Hosting
   - [x] Firestore (이미 설정했다면 선택 안 해도 됨)

2. **기존 프로젝트를 사용하시겠습니까?**
   - Use an existing project 선택
   - 본인이 만든 프로젝트 선택

3. **public directory는?**
   - `.` (현재 디렉토리) 입력

4. **SPA(Single Page Application)인가요?**
   - Yes

5. **GitHub 자동 배포를 설정하시겠습니까?**
   - No (선택사항)

#### 8-4. 배포

```bash
firebase deploy
```

배포 완료 후 제공되는 URL로 접속:
```
✔  Deploy complete!

Hosting URL: https://your-project-id.web.app
```

## ✅ 체크리스트

완료 여부를 확인하세요:

- [ ] 프로젝트 파일 다운로드/복사 완료
- [ ] 개인 정보 수정 (이름, 연락처, 이메일)
- [ ] 자기소개 내용 수정
- [ ] 프로젝트 정보 수정
- [ ] 프로젝트 이미지 추가
- [ ] 블로그 이미지 추가
- [ ] 이력서 PDF 추가
- [ ] Firebase 프로젝트 생성
- [ ] Firebase 구성 정보 입력
- [ ] Firestore 보안 규칙 설정
- [ ] 로컬 테스트 완료
- [ ] 댓글 기능 테스트 완료
- [ ] Firebase Hosting 배포 (선택사항)

## 🆘 문제 해결

### 문제: 댓글이 작성되지 않아요

**해결 방법:**
1. 브라우저 개발자 도구 (F12) > Console 탭 확인
2. Firebase 구성 정보가 올바른지 확인
3. Firestore Database가 생성되었는지 확인
4. Firestore 보안 규칙이 설정되었는지 확인

### 문제: 이미지가 표시되지 않아요

**해결 방법:**
1. 이미지 파일 경로가 올바른지 확인
2. 이미지 파일 이름의 대소문자 확인
3. 이미지 파일이 실제로 존재하는지 확인
4. 브라우저 개발자 도구 > Network 탭에서 404 에러 확인

### 문제: CSS 스타일이 적용되지 않아요

**해결 방법:**
1. CSS 파일 경로가 올바른지 확인 (`css/style.css`, `css/responsive.css`)
2. 브라우저 캐시 삭제 (Ctrl+F5 또는 Cmd+Shift+R)
3. 브라우저 개발자 도구 > Network 탭에서 CSS 파일 로드 확인

### 문제: Firebase 배포가 실패해요

**해결 방법:**
1. Firebase CLI가 최신 버전인지 확인: `firebase --version`
2. 로그인 상태 확인: `firebase login`
3. 프로젝트가 올바르게 선택되었는지 확인: `firebase use --add`
4. `firebase.json` 파일이 존재하는지 확인

## 📞 추가 도움

더 많은 정보는 다음을 참고하세요:

- [Firebase 공식 문서](https://firebase.google.com/docs)
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS-Tricks](https://css-tricks.com/)

---

설정을 완료하셨나요? 축하합니다! 🎉

이제 본인만의 멋진 포트폴리오를 세상에 공유하세요!

