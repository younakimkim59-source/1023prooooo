# 아이콘 및 파비콘 가이드

이 폴더에는 웹사이트의 아이콘과 파비콘 파일들이 저장됩니다.

## 📋 필요한 파일 목록

### 파비콘 (Favicon)
- `favicon.ico` - 16x16, 32x32 (다중 크기)
- `favicon-16x16.png` - 16x16
- `favicon-32x32.png` - 32x32
- `apple-touch-icon.png` - 180x180 (Apple 기기용)

### PWA 아이콘
- `icon-72x72.png` - 72x72
- `icon-96x96.png` - 96x96
- `icon-128x128.png` - 128x128
- `icon-144x144.png` - 144x144
- `icon-152x152.png` - 152x152
- `icon-192x192.png` - 192x192
- `icon-384x384.png` - 384x384
- `icon-512x512.png` - 512x512

## 🎨 디자인 가이드라인

### 색상
- 배경: #FFF8F3 (크림톤) 또는 투명
- 주요 색상: #A8E6CF (민트) 또는 #FFA6A6 (코랄)
- 텍스트: 'flipTURN' 로고 또는 이니셜 'fT'

### 스타일
- 심플하고 모던한 디자인
- 둥근 모서리 (선택사항)
- 플랫 디자인 또는 약간의 그라데이션

## 🛠 아이콘 생성 도구

### 온라인 도구
1. **Favicon Generator**: https://favicon.io/
2. **RealFaviconGenerator**: https://realfavicongenerator.net/
3. **Canva**: https://www.canva.com/ (디자인 후 내보내기)

### 디자인 소프트웨어
- Figma (무료)
- Adobe Illustrator
- Sketch
- Inkscape (무료, 오픈소스)

## 📝 사용 방법

### 1. 아이콘 디자인
- 512x512 크기로 마스터 아이콘 디자인
- PNG 형식, 투명 배경 권장
- 심플하고 인식하기 쉬운 디자인

### 2. 다양한 크기로 리사이징
- 온라인 도구 사용 또는
- Photoshop/GIMP 등으로 수동 리사이징

### 3. 파일 저장
- 이 폴더(`assets/icons/`)에 저장
- 파일명은 위의 목록대로 정확히 작성

### 4. HTML 연결 확인
`index.html`의 `<head>` 섹션에 다음이 포함되어 있는지 확인:

```html
<link rel="icon" type="image/png" sizes="32x32" href="assets/icons/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="assets/icons/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="assets/icons/apple-touch-icon.png">
<link rel="manifest" href="manifest.json">
```

## 💡 빠른 시작 (임시 파비콘)

개발 중에 임시로 사용할 수 있는 방법:

1. **Favicon.io**에서 텍스트 파비콘 생성
   - 텍스트: "fT" 또는 "flipTURN"
   - 배경색: #A8E6CF
   - 폰트: 본인 선호
   - 다운로드 후 이 폴더에 압축 해제

2. **에모지 파비콘** (가장 빠름)
   - Favicon.io의 Emoji Favicon 기능 사용
   - 적절한 에모지 선택 (💚, 🌱, ⭐ 등)
   - 다운로드 후 이 폴더에 저장

## ✅ 체크리스트

- [ ] 마스터 아이콘 디자인 완료 (512x512)
- [ ] 파비콘 생성 (16x16, 32x32)
- [ ] Apple Touch Icon 생성 (180x180)
- [ ] PWA 아이콘 생성 (72, 96, 128, 144, 152, 192, 384, 512)
- [ ] 모든 파일이 올바른 위치에 저장됨
- [ ] HTML에 링크 추가됨
- [ ] 브라우저에서 테스트 완료

---

**Tip**: 프로덕션 배포 전에 반드시 모든 아이콘을 생성하세요!

