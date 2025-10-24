# 블로그 이미지 가이드

이 폴더에는 블로그 포스트의 썸네일 이미지들을 저장합니다.

## 📐 이미지 사양

### 권장 크기
- **해상도**: 1600px × 900px (16:9 비율)
- **최소 크기**: 1200px × 675px
- **최대 파일 크기**: 500KB 이하 (최적화 권장)

### 파일 형식
- **1순위**: WebP (최적의 압축률과 품질)
- **2순위**: JPG (호환성 좋음)
- **비권장**: PNG (파일 크기가 큼)

### 파일명 규칙
```
post1.jpg
post2.jpg
post3.jpg
2024-10-portfolio-making.jpg
2024-10-firebase-comments.jpg
2024-10-responsive-design.jpg
```

## 🎨 블로그 썸네일 디자인 가이드

### 포함하면 좋은 요소
1. **텍스트 오버레이**
   - 블로그 제목
   - 간단한 부제
   - 큰 폰트 사용

2. **관련 이미지**
   - 코드 스크린샷
   - 디자인 목업
   - 추상적 일러스트
   - 아이콘

3. **브랜딩**
   - flipTURN 로고 (작게)
   - 일관된 색상 (민트 #A8E6CF, 코랄 #FFA6A6)
   - 통일된 스타일

### 썸네일 디자인 템플릿 아이디어

#### 스타일 1: 미니멀
```
┌─────────────────────────────┐
│                             │
│     블로그 포스트 제목      │
│                             │
│     간단한 부제 또는        │
│     핵심 키워드             │
│                             │
│           [아이콘]          │
│                             │
└─────────────────────────────┘
배경: 단색 또는 그라데이션
```

#### 스타일 2: 이미지 + 텍스트
```
┌─────────────────────────────┐
│  [관련 배경 이미지]         │
│                             │
│  ┌───────────────────────┐  │
│  │  블로그 포스트 제목   │  │
│  │  간단한 설명          │  │
│  └───────────────────────┘  │
│                             │
└─────────────────────────────┘
배경: 이미지 + 오버레이
```

## 🛠 썸네일 제작 도구

### 온라인 도구 (무료)
1. **Canva**: https://canva.com/
   - 블로그 썸네일 템플릿 제공
   - 드래그 앤 드롭 인터페이스
   - 무료 플랜으로도 충분

2. **Figma**: https://figma.com/
   - 전문적인 디자인 도구
   - 무료 플랜 제공
   - 협업 가능

3. **Remove.bg**: https://remove.bg/
   - 배경 제거 도구
   - 이미지 합성에 유용

### 이미지 소스
1. **Unsplash**: https://unsplash.com/ (무료)
2. **Pexels**: https://pexels.com/ (무료)
3. **Pixabay**: https://pixabay.com/ (무료)
4. **unDraw**: https://undraw.co/ (무료 일러스트)
5. **Flaticon**: https://flaticon.com/ (아이콘)

## 📝 이미지 추가 방법

### 1. 이미지 준비
```bash
# 이 폴더에 이미지 저장
assets/blog/post1.jpg
assets/blog/post2.jpg
assets/blog/post3.jpg
```

### 2. HTML 수정
`index.html`의 블로그 카드 섹션에서 이미지 경로 수정:

```html
<div class="blog-card">
    <div class="blog-image">
        <img src="assets/blog/your-post.jpg" 
             alt="블로그 포스트 제목" 
             loading="lazy">
    </div>
    <div class="blog-content">
        <span class="blog-date">2025. 10. 24</span>
        <h3 class="blog-title">블로그 포스트 제목</h3>
        <p class="blog-excerpt">포스트 요약 내용...</p>
        <a href="#" class="blog-link">읽어보기 →</a>
    </div>
</div>
```

## 🎯 예시 블로그 포스트

### Post 1: 포트폴리오 웹사이트 제작기
```
제목: "포트폴리오 웹사이트 제작기"
날짜: 2025. 10. 20
썸네일: portfolio-making.jpg
내용: HTML, CSS, JS로 만든 과정
색상: 민트 그라데이션 배경 + 코드 스크린샷
```

### Post 2: Firebase 댓글 시스템
```
제목: "Firebase로 간단한 댓글 시스템 만들기"
날짜: 2025. 10. 15
썸네일: firebase-comments.jpg
내용: Firestore 활용법
색상: 코랄 그라데이션 배경 + Firebase 로고
```

### Post 3: 반응형 디자인
```
제목: "반응형 디자인의 중요성"
날짜: 2025. 10. 10
썸네일: responsive-design.jpg
내용: 다양한 디바이스 지원
색상: 블루 그라데이션 배경 + 디바이스 아이콘
```

## 🎨 Canva 템플릿 활용법

### 1. Canva 접속 및 템플릿 선택
```
1. Canva.com 접속
2. "Blog Banner" 또는 "Youtube Thumbnail" 검색
3. 16:9 비율 템플릿 선택
4. 사이즈 조정: 1600 x 900px
```

### 2. 커스터마이징
```
1. 배경색 변경: #A8E6CF, #FFA6A6, #AEDFF7 사용
2. 텍스트 추가: 블로그 제목 입력
3. 폰트 변경: Pretendard 또는 비슷한 폰트
4. 아이콘/이미지 추가
5. flipTURN 로고 추가 (작게, 모서리에)
```

### 3. 다운로드
```
1. "다운로드" 버튼 클릭
2. 파일 형식: JPG 또는 PNG
3. 품질: 표준 또는 고품질
4. 다운로드 후 TinyPNG로 압축
```

## ⚡ 빠른 시작 (Placeholder)

개발 중 임시로 사용할 이미지:

```html
<!-- 민트 배경 -->
<img src="https://via.placeholder.com/1600x900/A8E6CF/FFFFFF?text=Blog+Post+1" 
     alt="블로그 포스트 1">

<!-- 코랄 배경 -->
<img src="https://via.placeholder.com/1600x900/FFA6A6/FFFFFF?text=Blog+Post+2" 
     alt="블로그 포스트 2">

<!-- 블루 배경 -->
<img src="https://via.placeholder.com/1600x900/AEDFF7/FFFFFF?text=Blog+Post+3" 
     alt="블로그 포스트 3">
```

## 💡 프로 팁

### 일관성 유지
- 모든 썸네일에 같은 스타일 적용
- 동일한 폰트, 색상 팔레트 사용
- flipTURN 브랜드 정체성 유지

### 가독성
- 텍스트와 배경의 충분한 대비
- 큰 폰트 사용 (최소 48px)
- 간결한 제목 (한 줄 또는 두 줄)

### 최적화
- 파일 크기 500KB 이하 유지
- WebP 형식 우선 사용
- Lazy loading 적용됨 (이미 HTML에 포함)

## ✅ 체크리스트

- [ ] 모든 블로그 포스트 썸네일 준비
- [ ] 이미지 크기: 1600x900px (16:9 비율)
- [ ] 파일 크기: 500KB 이하로 최적화
- [ ] WebP 또는 JPG 형식
- [ ] 일관된 디자인 스타일
- [ ] 텍스트 가독성 확인
- [ ] Alt 텍스트 작성
- [ ] `index.html`에 경로 연결
- [ ] 브라우저에서 확인

---

**Tip**: 템플릿을 만들어두면 새 포스트 썸네일을 빠르게 만들 수 있어요!

