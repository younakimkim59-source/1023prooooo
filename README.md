# 📘 flipTURN Portfolio

**flipTURN**의 개인 포트폴리오 웹사이트입니다.

## 🎯 프로젝트 개요

"보는 사람에게 나에 대한 긍정적인 인상과 웹 제작의 잠재 역량을 함께 전달하는 포트폴리오"

따뜻함과 감각을 바탕으로, 나라는 사람의 시선과 가능성을 시각적으로 표현하는 개인 웹사이트입니다.

## ✨ 주요 기능

- 📝 **Intro** - 자기소개 및 인사말
- 💼 **Projects** - 작업물 포트폴리오 (3열 그리드 레이아웃)
- 🛠 **Skills** - 기술 스택 및 도구
- 📚 **Experience** - 경력 타임라인
- 💭 **Philosophy** - flipTURN의 비전과 철학
- 📰 **Blog** - 블로그 포스트 및 갤러리
- 💬 **Comments** - Firebase 기반 실시간 댓글 시스템
- 📧 **Contact** - 연락처 정보

## 🎨 디자인 시스템

### 컬러 팔레트
- **배경색**: #FFF8F3 (크림톤)
- **포인트 컬러**: 
  - 코랄 #FFA6A6
  - 민트 #A8E6CF
  - 소프트블루 #AEDFF7

### 폰트
- **제목**: Pretendard Bold / Poppins SemiBold
- **본문**: Noto Sans KR Regular / Inter

### 스타일
- 알록달록한 플랫 일러스트
- 둥근 윤곽선
- 따뜻하고 긍정적인 분위기

## 🛠 기술 스택

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Firebase Firestore
- **Hosting**: Firebase Hosting
- **Tools**: Git, VS Code

### 특징
- ✅ 순수 코드 기반 (프레임워크 없음)
- ✅ 완전 반응형 디자인 (PC/태블릿/모바일)
- ✅ 시맨틱 HTML 마크업
- ✅ SEO 최적화
- ✅ 접근성 고려
- ✅ 이미지 Lazy Loading
- ✅ 부드러운 스크롤 애니메이션

## 📁 프로젝트 구조

```
flipTURN-portfolio/
├── index.html              # 메인 HTML 파일
├── css/
│   ├── style.css          # 메인 스타일시트
│   └── responsive.css     # 반응형 디자인
├── js/
│   ├── main.js            # 메인 JavaScript
│   └── firebase-config.js # Firebase 설정
├── assets/
│   ├── projects/          # 프로젝트 이미지
│   ├── blog/              # 블로그 이미지
│   └── resume.pdf         # 이력서 PDF
├── firebase.json          # Firebase 설정
├── firestore.rules        # Firestore 보안 규칙
├── firestore.indexes.json # Firestore 인덱스
└── README.md
```

## 🚀 로컬 실행 방법

### 1. 프로젝트 클론
```bash
git clone https://github.com/yourusername/flipTURN-portfolio.git
cd flipTURN-portfolio
```

### 2. 로컬 서버 실행

**방법 1: Live Server (VS Code 확장)**
- VS Code에서 `index.html` 파일을 우클릭
- "Open with Live Server" 선택

**방법 2: Python 간단 서버**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**방법 3: Node.js http-server**
```bash
npx http-server
```

### 3. 브라우저에서 열기
```
http://localhost:8000
```

## 🔥 Firebase 설정 방법

### 1. Firebase 프로젝트 생성
1. [Firebase Console](https://console.firebase.google.com/) 접속
2. "프로젝트 추가" 클릭
3. 프로젝트 이름 입력 (예: flipTURN-portfolio)
4. Google Analytics 설정 (선택사항)

### 2. 웹 앱 추가
1. 프로젝트 설정 > 일반 > 내 앱
2. 웹 아이콘(`</>`) 클릭
3. 앱 닉네임 입력
4. Firebase SDK 구성 정보 복사

### 3. Firestore Database 설정
1. Firestore Database 메뉴 선택
2. "데이터베이스 만들기" 클릭
3. 위치 선택 (asia-northeast3 권장)
4. 테스트 모드로 시작

### 4. Firebase 구성 업데이트
`js/firebase-config.js` 파일을 열고 본인의 Firebase 설정으로 교체:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "your-app-id"
};
```

### 5. Firestore 보안 규칙 배포
```bash
firebase deploy --only firestore:rules
```

## 📦 Firebase 배포 방법

### 1. Firebase CLI 설치
```bash
npm install -g firebase-tools
```

### 2. Firebase 로그인
```bash
firebase login
```

### 3. Firebase 초기화
```bash
firebase init
```
- Hosting 선택
- 기존 프로젝트 사용
- public directory: `.` (현재 디렉토리)
- SPA 설정: Yes
- GitHub 자동 배포: No (선택사항)

### 4. 배포
```bash
firebase deploy
```

배포 완료 후 제공되는 URL로 접속하여 확인:
```
https://your-project-id.web.app
```

## 📝 커스터마이징 가이드

### 1. 개인 정보 변경
`index.html`에서 다음 정보를 수정:
- 이름
- 전화번호
- 이메일
- SNS 링크

### 2. 프로젝트 추가/수정
`index.html`의 프로젝트 섹션에서 `.project-card` 복사하여 수정

### 3. 색상 변경
`css/style.css`의 `:root` 변수 수정:
```css
:root {
    --bg-cream: #FFF8F3;
    --color-coral: #FFA6A6;
    --color-mint: #A8E6CF;
    --color-blue: #AEDFF7;
}
```

### 4. 이미지 추가
- `assets/projects/` - 프로젝트 이미지
- `assets/blog/` - 블로그 이미지
- `assets/resume.pdf` - 이력서 PDF

## 🎯 SEO 최적화

- ✅ 시맨틱 HTML 태그 사용
- ✅ Meta 태그 설정 (description, keywords, author)
- ✅ Open Graph 설정
- ✅ 이미지 alt 속성
- ✅ 구조화된 데이터 마크업 (추가 가능)

## 📱 반응형 브레이크포인트

- **Mobile**: 0 - 480px
- **Tablet**: 481px - 768px
- **Desktop**: 769px - 1400px
- **Large Desktop**: 1400px+

## 🔧 브라우저 지원

- ✅ Chrome (최신)
- ✅ Firefox (최신)
- ✅ Safari (최신)
- ✅ Edge (최신)
- ⚠️ IE11 (제한적 지원)

## 📄 라이선스

이 프로젝트는 개인 포트폴리오 용도로 제작되었습니다.

## 👤 제작자

**flipTURN**
- 📧 Email: danny229@naver.com
- 📱 Phone: 010-3889-2259
- 📷 Instagram: [@younakimkim](https://www.instagram.com/younakimkim)

## 🙏 감사의 말

이 포트폴리오를 방문해주셔서 감사합니다! 함께 멋진 프로젝트를 만들어가고 싶습니다. 💌

---

© 2025 flipTURN All Rights Reserved.

