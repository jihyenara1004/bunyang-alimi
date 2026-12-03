# 2026-12-03 공용 메뉴·GD 사진·보라웨어 표시 위치

- 사용자 요청: PC 메인·모든 상세 오른쪽 관심고객 등록/1688-5650/카카오톡/TOP. 모바일은 기존 전화하기·문의하기를 보존하며 TOP 화살표 숨김, 카카오톡만 오른쪽 12px 및 하단 문의하기 위로 이동.
- 공용 lead-form.js는 실제 운영 8605바이트 접수 코드를 보존한 채 생성 구간을 추가했다. 운영 파일이 다시 과거 버전으로 덮인 사실이 확인되어 보라웨어 k390도 함께 복원했다. 독립 PH1603 k419는 변경하지 않았다.
- 보라웨어 공식 표시 요소 #bora-message-check의 위치를 left:12px/top:96px로 지정했다. 실제 관리자 환경설정은 좌측상단·PC/모바일 모두노출이 선택되어 있었지만 사용동의 및 사용설정이 꺼져 있었다. 테스트 모드는 잠깐 켜서 확인 후 원래 꺼짐으로 복구했다. 사용동의는 사용자 확인 전 체크하지 않았다.
- 관리 브라우저가 공용 JS 직접 열기를 ERR_BLOCKED_BY_CLIENT로 차단했고, 홈페이지에서 신규 메뉴/공식 배지의 실제 렌더링을 확인하지 못했다. HTTP 공개 파일은 신규 해시를 반환한다. 표시 활성화/실제 수집 완료로 보고하지 않는다.
- GD 포털 상세의 오래된 HTML을 기존 sites/gdmetro/source.html 단일 원본으로 재생성했다. 전용 홈페이지 자체의 HTML은 최신 원본과 일치하여 변경하지 않았다. 상담폼과 현장 정보는 보존했다.
- 메인·35개 현장 경로·GD 전용 총 37개에서 공용 스크립트 참조를 확인했다. 공개 공용 JS 원본 및 v=20261110-footer 쿼리 모두 SHA256 50eb4c54f6b68d29ece5a8d3d996f57dcb82d2d977de233b0d7f2570b6c4310a, 15068바이트.
- S3 변경: bunyang-alimi-site-801178768218 내 outputs/portal/lead-form.js, gdmetro/index.html, outputs/portal/properties/gdmetro.html만 조건부 업로드. 전체 sync/삭제 및 CloudFront 설정 변경 없음.
- CloudFront E32LEWGSB3SNIZ 무효화 I1C8G12EVOENUM2YCDA2UTJQ5E 및 쿼리 캐시 포함 I1VVY569KVLJIMZVFEHTJHLIZB 완료. 쿼리가 붙은 공용 JS/데이터는 파일명 뒤 *가 필요하다.
- 검증: scripts/test-shared-build.mjs, scripts/check-boraware.mjs, sites/gdmetro/test.mjs 통과. GD의 58개 사진 URL 및 순서가 전용 사이트와 동일한지 별도 공개 조회로 확인한다.
- 이전 DK 보정(개별창고·발렛 삭제, 원분양가 9억~10억원) 커밋 81c380b2f25d987cc311bc1e0cc0be599fdb1eb1을 기반으로 보존했다.

임의 수동 구버전 업로드까지 서버에서 막는 장치는 이번 변경에 포함되지 않는다. 배포 전 운영 ETag와 최신 원본을 대조하고 생성 검사를 통과시켜야 한다.
