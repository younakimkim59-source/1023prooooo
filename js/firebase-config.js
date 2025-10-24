// ===================================
// Firebase Configuration
// ===================================

// Firebase 설정
// 실제 사용 시 Firebase Console에서 프로젝트를 생성하고
// 아래의 설정값을 본인의 Firebase 프로젝트 설정으로 교체하세요.

const firebaseConfig = {
    apiKey: "YOUR_API_KEY_HERE",
    authDomain: "your-project-id.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Firebase 초기화
let db;

try {
    // Firebase가 로드되었는지 확인
    if (typeof firebase !== 'undefined') {
        // Firebase 앱 초기화
        firebase.initializeApp(firebaseConfig);
        
        // Firestore 데이터베이스 참조
        db = firebase.firestore();
        
        console.log('✅ Firebase initialized successfully!');
    } else {
        console.warn('⚠️ Firebase SDK not loaded. Comment system will not work.');
    }
} catch (error) {
    console.error('❌ Firebase initialization error:', error);
    console.log('💡 Tip: Firebase 설정을 확인하고 firebaseConfig를 업데이트하세요.');
}

// ===================================
// Firebase 설정 가이드
// ===================================

/*
Firebase 설정 방법:

1. Firebase Console 접속
   https://console.firebase.google.com/

2. 새 프로젝트 생성
   - 프로젝트 이름 입력 (예: flipTURN-portfolio)
   - Google Analytics 설정 (선택사항)

3. 웹 앱 추가
   - 프로젝트 설정 > 일반 > 내 앱 섹션
   - </> (웹) 아이콘 클릭
   - 앱 닉네임 입력
   - Firebase SDK 구성 정보 복사

4. Firestore Database 설정
   - Firestore Database 메뉴 선택
   - 데이터베이스 만들기
   - 프로덕션 모드 또는 테스트 모드 선택
   
5. 보안 규칙 설정 (Firestore)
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
       }
     }
   }

6. Firebase Hosting 설정 (배포 시)
   - Terminal에서 실행:
     npm install -g firebase-tools
     firebase login
     firebase init hosting
     firebase deploy

7. 이 파일의 firebaseConfig 객체를 본인의 설정으로 교체

8. 테스트
   - 웹사이트를 열고 댓글 작성 기능 테스트
   - Firebase Console의 Firestore에서 데이터 확인
*/

// ===================================
// Export (필요시)
// ===================================

// ES6 모듈로 사용하려면:
// export { db, firebase };

