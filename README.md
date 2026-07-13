# 🔍 School Lost & Found AI Detective 🕵️‍♂️
> **인공지능 탐정이 해결하는 우리 학교 분실물 미스터리**

학교 내에서 발생하는 수많은 분실물 문제, 이제 AI 탐정에게 맡기세요! 
**AI Lost & Found Detective**는 정형화되지 않은 사용자의 제보 텍스트를 Google Gemini AI가 정밀 분석하여 핵심 키워드 추출, 장소 추론, 그리고 행동 지침까지 제공하는 풀스택 웹 애플리케이션입니다.

---

## ✨ Key Features (주요 기능)

- **🕵️ AI Case Analysis**: 분실/습득 상황을 자유롭게 입력하면 AI가 물건의 카테고리, 특징, 예상 장소를 즉시 분석합니다.
- **🎙️ Detective Briefing (TTS)**: 브라우저 내장 Web Speech API를 활용하여 AI 탐정의 수사 결과를 음성으로 들려줍니다.
- **🎨 Modern Mystery UI**: 다크 모드 기반의 사이버펑크 스타일 디자인과 부드러운 애니메이션(Animate.css)으로 몰입감을 높였습니다.
- **⚡ Serverless Architecture**: Vercel Serverless Functions를 사용하여 별도의 서버 유지비 없이 효율적으로 동작합니다.

---

## 🛠 Tech Stack (기술 스택)

### Frontend
- **HTML5 / JavaScript (ES6+)**
- **Tailwind CSS**: 유틸리티 우선 CSS 프레임워크를 이용한 고속 디자인
- **Font Awesome**: 직관적인 수사관 테마 아이콘
- **SweetAlert2**: 세련된 사용자 알림창
- **Animate.css**: UI 요소의 부드러운 등장 효과

### Backend
- **Node.js**: Vercel 서버리스 환경 운영
- **Google Generative AI (Gemini 1.5 Flash)**: 고성능 AI 언어 모델 연동

---

## 📂 Project Structure (파일 구조)

```text
├── api/
│   └── generate.js     # AI API 통신 및 데이터 처리를 담당하는 서버리스 함수
├── index.html          # 애플리케이션 메인 UI 화면
├── script.js           # 프론트엔드 비즈니스 로직 및 TTS 구현
├── vercel.json         # Vercel 배포 및 라우팅 설정
└── README.md           # 프로젝트 문서