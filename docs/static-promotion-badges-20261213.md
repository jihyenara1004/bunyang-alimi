# 현장 카드 빨간 안내 배지 움직임 제거

날짜: 2026-12-13

- 변경: .property-promotion 배지의 animation 및 transform을 none으로 설정했습니다. 표시 문구와 빨간 버튼 모양, 상세 페이지 연결은 유지됩니다.
- 적용 주소: https://bunyang-alimi.com/
- 코드 커밋: 54389430aa284d143c0b6e478697e09a02d15fd0
- 생성된 CSS 번들 커밋: a0c42fdcf80987a5a5f7dc6dacbe8619b4b68bf4
- 두 메인 HTML의 스타일 버전을 261213-static-badges로 변경하여 기존 브라우저 캐시도 갱신합니다.
- GitHub Actions 실행 49122989560, publish job 151108364428 성공. 원본 CSS, 생성 번들, 메인 HTML의 공개 URL 바이트 비교 검증 완료.
- 실제 브라우저에서 안내 배지 68개 중 애니메이션/변환이 활성화된 배지 0개임을 확인했습니다.
- 수정 소스 Drive 백업: https://drive.google.com/file/d/1C5Lvu3gmPSyrbF5H0_AnhfWKzYx3f6Cm/view?usp=drivesdk
- ZIP MD5: 4b14d4bbc6c6b927f95f8408432bd87a
