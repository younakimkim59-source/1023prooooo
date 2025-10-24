# 프로젝트 이미지 가이드

이 폴더에는 포트폴리오에 표시될 프로젝트 이미지들을 저장합니다.

## 📐 이미지 사양

### 권장 크기
- **해상도**: 1200px × 900px (4:3 비율)
- **최소 크기**: 800px × 600px
- **최대 파일 크기**: 500KB 이하 (최적화 권장)

### 파일 형식
- **1순위**: WebP (최적의 압축률과 품질)
- **2순위**: JPG (호환성 좋음)
- **비권장**: PNG (파일 크기가 큼)

### 파일명 규칙
```
project1.jpg
project2.jpg
project3.jpg
heartnote.jpg
portfolio-website.jpg
```

## 🎨 이미지 내용 가이드

### 포함하면 좋은 요소
1. **프로젝트 스크린샷**
   - 메인 화면 또는 대표 화면
   - 깔끔하고 정돈된 레이아웃
   - 실제 콘텐츠가 담긴 상태

2. **목업 이미지**
   - 다양한 디바이스에서 보이는 모습
   - 브라우저 프레임 안의 스크린샷
   - 휴대폰, 태블릿, 데스크탑 목업

3. **디자인 컨셉**
   - UI/UX 디자인 시안
   - 컬러 팔레트
   - 타이포그래피 예시

### 피해야 할 것
- ❌ 흐릿하거나 저화질 이미지
- ❌ 개인정보가 노출된 스크린샷
- ❌ 저작권이 불분명한 이미지
- ❌ 너무 어둡거나 대비가 낮은 이미지

## 🛠 이미지 최적화 도구

### 온라인 도구
1. **TinyPNG**: https://tinypng.com/
   - JPG/PNG 압축
   - 무료, 간편

2. **Squoosh**: https://squoosh.app/
   - Google 제공
   - WebP 변환 가능
   - 미리보기 제공

3. **Canva**: https://www.canva.com/
   - 목업 생성
   - 이미지 편집

### 데스크탑 소프트웨어
- Adobe Photoshop (유료)
- GIMP (무료)
- XnConvert (무료)

## 📝 이미지 추가 방법

### 1. 이미지 준비
```bash
# 이 폴더에 이미지 저장
assets/projects/project1.jpg
assets/projects/project2.jpg
assets/projects/project3.jpg
```

### 2. HTML 수정
`index.html`의 프로젝트 카드 섹션에서 이미지 경로 수정:

```html
<div class="project-card">
    <div class="project-thumbnail">
        <img src="assets/projects/your-project.jpg" 
             alt="프로젝트 이름 - 간단한 설명" 
             loading="lazy">
    </div>
    <!-- ... 나머지 내용 ... -->
</div>
```

### 3. Alt 텍스트 작성
- 이미지를 설명하는 간결한 텍스트
- SEO에 도움
- 접근성 향상

예시:
```html
alt="HeartNote 앱 메인 화면 - 일기 목록 뷰"
alt="포트폴리오 웹사이트 반응형 디자인 목업"
alt="교육 자료 PPT 디자인 - 깔끔한 레이아웃"
```

## 🎯 목업 생성 팁

### 무료 목업 리소스
1. **Mockup World**: https://www.mockupworld.co/
2. **Freepik Mockups**: https://www.freepik.com/mockups
3. **Smartmockups**: https://smartmockups.com/ (무료 플랜 있음)

### 직접 목업 만들기
```
1. 스크린샷 촬영 (Ctrl+Shift+S 또는 Cmd+Shift+4)
2. 불필요한 부분 크롭
3. 브라우저 프레임 추가 (선택사항)
4. 배경색 추가 또는 투명 배경
5. 리사이징 (1200x900)
6. 최적화 압축
```

## 🌟 추천 구성 (3개 프로젝트 기준)

### Project 1: HeartNote
```
파일명: heartnote.jpg
내용: 앱 메인 화면 또는 모바일 목업
크기: 1200x900px
```

### Project 2: Portfolio Website
```
파일명: portfolio.jpg
내용: 이 포트폴리오 웹사이트의 스크린샷
크기: 1200x900px
```

### Project 3: Design Work
```
파일명: design-work.jpg
내용: 디자인 작업물 또는 교육 자료
크기: 1200x900px
```

## ⚡ 빠른 시작 (Placeholder)

개발 중 임시로 사용할 이미지가 필요하다면:

1. **Unsplash**: https://unsplash.com/ (무료 고화질 이미지)
2. **Placeholder 서비스**:
   ```html
   <img src="https://via.placeholder.com/1200x900/A8E6CF/FFFFFF?text=Project+1" 
        alt="프로젝트 1">
   ```

## ✅ 체크리스트

- [ ] 모든 프로젝트 이미지 준비 완료
- [ ] 이미지 크기: 1200x900px 또는 4:3 비율
- [ ] 파일 크기: 500KB 이하로 최적화
- [ ] WebP 또는 JPG 형식으로 저장
- [ ] 파일명이 명확하고 일관성 있음
- [ ] Alt 텍스트 작성 완료
- [ ] `index.html`에 경로 연결 완료
- [ ] 브라우저에서 표시 확인

---

**Tip**: 고화질 원본은 별도 폴더에 백업하고, 웹용으로 최적화된 버전을 사용하세요!

