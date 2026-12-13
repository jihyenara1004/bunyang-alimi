# 분양알리미 나인반포 상가 추가 및 출처 표시 정리 — 2026-12-13

- 운영 사이트: https://bunyang-alimi.com/
- 나인반포: https://bunyang-alimi.com/properties/?site=ninebanpo
- 기준 커밋: 991842fc85e9ca3554ba3b5bfb0f8e0649a1211e
- 구현 커밋: 96118efea460a7b972dc9bd7b14f0674acef9244, b6c67ddc949b5ae0f6876912a5cfaba0106ef92f, 83d97acaedfc8f846a35a9d35543ca897707d435

## 변경
- 나인반포 상가를 상가·서울 목록과 검색, 지도 목록, 관심고객 대상에 추가. 전체 54곳 / 상가 3곳 / 서울 22곳.
- 분양알리미 기존 와인색·골드 로고, 대표번호 1688-5650, 기존 상담 접수 연결 유지.
- 깨끗한 사업개요·입지·상품 특화·층별 콘셉트·1~5층 도면·CG 이미지 25장을 원본 그대로 자체 자산으로 저장.
- 태복플래닝 로고·전화번호·워터마크가 있는 사진과 영상은 사용하지 않음. 원본 홈페이지 스크립트·광고 추적·폼은 복사하지 않음.
- 사업 및 연결·시설 계획은 계획으로 표시. 상가 총 422실/일반분양 160실을 배후 주거단지 2,091세대와 구분, 잔여물량으로 오인하지 않도록 설명.
- 공통 가격표의 자료 기준, 추가 이미지 출처, 평면도 출처, 가이드의 아파트갤러리 작성자·원문 출처 표시 제거.
- 가이드의 원래 상담번호·관심고객 링크를 분양알리미로 연결. 기사 제목·본문 핵심 내용·그림·공적 참고자료 유지.
- 자동 생성 템플릿과 생성기를 수정하여 동기화 후 표시가 다시 붙지 않도록 처리.
- 모든 사용 중인 상세페이지와 GD 단일 원본의 공통 스크립트 URL 버전을 갱신하여 기존 브라우저 캐시 문제 해결.

## 검증
- node scripts/test-shared-build.mjs, build-quick-actions.mjs, check-boraware.mjs 통과. k390 보존.
- scripts/test-content.py 통과: 뉴스82건·가이드9건, 청약 공고 데이터와 원래 본문 구조 보존, 생성 멱등성, 표시 정리 검사.
- GD 단일 원본 테스트 및 생성 검증 통과. 두 사이트와 호환 경로 동일 원본.
- 전체54/상가3/서울22, 상가+서울2곳 필터와 나인반포 상세 연결 실제 브라우저 확인.
- 나인반포 1~5층 버튼과 5층 이미지 로딩, PC·390px 모바일(가로 넘침 없음), 대표번호·현장명 지정 폼 확인. 실제 개인정보 제출은 하지 않음.
- 덕계역 지웰 엘리움 가격표와 무순위 청약 가이드의 실제 화면에서 아파트갤러리 표시 없음 확인.
- 이미지25개 모두 S3 크기 및 MD5 일치.
- GitHub Actions 49117877771, publish job 151092288555: S3 갱신 및 공개 URL 45개 바이트 일치 확인.
- CloudFront E32LEWGSB3SNIZ / IALYLS14EY0V9ORQYRDIUSL9GI, GD E3M5DDZ45DY2F9 / I3VCSGFL18MLW38ABQHZ6JDAKZ 캐시 갱신 완료.
- 최초 이미지 다량 배포에서 wildcard invalidation 개수 제한으로 캐시 단계 실패. 업로드 파일은 유지됐으며 수동 한정 경로 갱신으로 복구, 이후 배포 코드가 이미지 경로를 묶고 15개 초과 시 전체 캐시 경로 하나로 처리하도록 수정. 두 경계 사례 검사와 후속 실제 배포 통과.

## 파일
- 상세 원본: properties/index.html
- 현장 데이터: outputs/portal/map-config.js
- 공통 표시: outputs/portal/site-tools-20261203.js
- 자동 생성: scripts/editorial-template.html, scripts/sync-content.py
- 이미지 출처/해시 기록: docs/ninebanpo-assets-20261213.json (운영 화면에 표시하지 않는 관리용 기록)

백업: https://drive.google.com/file/d/1FMggbUg1UURIiL56yjVeMW08Ipr0oruC/view
