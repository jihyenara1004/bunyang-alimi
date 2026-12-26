# 작업 기준과 저장 위치

## 분양알리미 AWS 콘솔 접속 — 2026-12-26

- 개인 PC와 회사 노트북 모두 기존 Chrome에서 분양알리미 Google 계정의 로그인 상태를 먼저 확인한다. 기존 AWS 콘솔이 운영 계정 8011-7876-8218이면 그 탭을 사용한다.
- 세션 만료 또는 잘못된 계정으로 연결됐을 때는 사용자에게 재로그인을 요청하기 전에 직접 https://settings.aws.com/projects 를 연다. 필요한 경우 기존 Google 로그인으로 진행한다.
- 프로젝트 표에서 Idea Incubator 행의 AWS Console을 직접 선택하고, 열린 콘솔의 계정 번호가 8011-7876-8218인지 확인한다. 창이 좁으면 최대화하고 아래로 스크롤한다. 조직 관리 계정과 Identity Delegated Admin은 홈페이지 운영에 사용하지 않는다.
- 본인 인증이 필요할 때만 해당 단계에서 사용자에게 요청한다. 루트 로그인이나 비밀번호 재설정을 시작하지 않는다. 인증 정보와 임시 로그인 링크를 저장하지 않는다.

## DK밸리뷰 용산 — 2026-12-26

- 전용 페이지 dk/index.html의 세대안내에 기존 오피스텔과 도시형생활주택 A~E 아이소 10개를 연결했다. 독립 사이트 dkvalleyview.co.kr의 index.html, units.html, floor-ui.js와 타입별 이미지 및 면적을 대조한다.

## 보라웨어 코드 보존 — 2026-12-03

- 분양알리미 공통 보라웨어 원본은 `outputs/portal/boraware-protection.js`다. `k390`을 다른 사이트 ID로 변경하지 않는다.
- `node scripts/build-quick-actions.mjs`는 메뉴와 보라웨어를 공통 `lead-form.js`에 함께 생성하며, 생성 구간 밖의 코드를 보존해야 한다.
- 공용 JS 수정·배포 전 `node scripts/test-shared-build.mjs`와 `node scripts/check-boraware.mjs`를 통과시킨다. 코드 누락·중복·빌드 불일치 시 배포를 중단한다.
- 이번 복구는 `python3 scripts/deploy-boraware.py`로 운영본을 읽고, `--apply`로 운영 공용 JS에 코드만 덧붙인다. 전체 사이트나 저장소의 오래된 공용 JS로 운영본을 덮어쓰지 않는다.
- GitHub 검사 통과만으로 운영 배포 완료라고 보고하지 않는다. S3·공개 파일 및 보라웨어의 새 접속 수집까지 확인한다. 서초 PH1603 독립사이트의 k419 설정은 별개이며 변경하지 않는다.

사용자 확인: 2026-11-22

- 최신 소스는 GitHub `jihyenara1004/bunyang-alimi`의 최신 브랜치/커밋과 Google Drive `분양알리미_최신` 폴더에서 확인한다.
- Drive: https://drive.google.com/drive/folders/1xLmpDHF7CzomAdjtFQ3DcRrnWzqsZx-I
- 집 노트북의 기존 로컬 폴더는 최신본이 아니다. 회사 컴퓨터 폴더의 최신 작업을 집 컴퓨터에 있다고 가정하지 않는다.
- 새 작업 전 GitHub와 Drive의 최신 상태를 확인한다. 클라우드 자료 간 차이가 있으면 커밋/수정일과 실제 내용을 비교하고 오래된 파일로 덮어쓰지 않는다.
- 완료한 변경과 작업 기록은 GitHub와 위 Drive 폴더에 저장한다. 로컬 임시 파일을 최종본으로 취급하지 않는다.
- bunyang-alimi.com 운영은 AWS S3/CloudFront다. GitHub 병합만으로 실제 운영 배포 완료라고 판단하지 않는다. 배포 시 운영 현황과 대상 파일을 확인하고 배포 후 공개 URL을 검증한다.
- GitHub와 운영 서버에는 팝업과 관계없는 차이가 있을 수 있다. 요청 범위의 변경만 적용하고 전체 사이트를 오래된 사본으로 덮어쓰지 않는다.

## GD메트로타워 동시 반영 — 2026-11-23

- GD 내용의 유일한 수정 원본은 `sites/gdmetro/source.html`이다. 먼저 `sites/gdmetro/README.md`를 읽는다.
- `gdmetro/index.html`, `outputs/portal/properties/gdmetro.html`, `sites/gdmetro/site/index.html`은 생성 파일이다. 직접 따로 수정하지 않는다. `production-source.html`은 과거 보관본이며 빌드 입력이 아니다.
- `python3 sites/gdmetro/deploy.py --apply`로 테스트·생성 후 GD HTML 세 개를 두 사이트에 일괄 배포한다. 캐시 갱신 완료 후 `node sites/gdmetro/verify.mjs`로 공개 URL의 같은 원본 해시와 실제 내용을 확인한다.
- 다른 현장 및 메인 페이지·공용 자산은 변경하지 않는다. 전체 사이트를 동기화하거나 삭제하지 않는다.
- 앞으로 GD 내용 수정 때문에 광고 그룹을 다시 만들거나 기존/새 그룹 실적을 비교하는 작업을 추가하지 않는다. 광고 변경은 사용자가 별도로 요청한 범위에서만 한다.
- 수정 후 원본·생성 파일·배포 해시와 검증 기록을 GitHub와 Google Drive `분양알리미_최신`에 같이 저장한다.


## 현장 10곳 전용 주소 — 2026-11-23

- 브라이튼/루카831/별내자이/르웨스트/DK밸리뷰/고촌자이/송파더그리드/인시그니아/PH1603/VL르웨스트는 `sites/dedicated/README.md`와 `sites/dedicated/sites.json`을 먼저 읽는다.
- 각 현장 루트 `<id>/index.html`이 전용 사이트의 유일한 HTML 수정 원본이다. 예전 상세 경로는 전용 주소로 301 이동한다. 과거 `outputs/portal/properties/` 사본을 별도 수정하지 않는다.
- PH1603 독립 도메인 `서초ph1603.org`는 이번 전환 대상이 아니다. 분양알리미에 있는 PH1603만 `ph1603.bunyang-alimi.com`으로 연결했다.
- 기존 GD 전용 사이트와 GD 단일 원본/배포 방식은 그대로 유지한다.



## 공통 고정 메뉴 — 2026-11-23 사용자 승인

- PC는 관심고객등록·카카오톡·TOP, 모바일은 카카오톡·TOP만 표시한다. 전화상담 고정 버튼은 제외한다.
- UI 원본은 `outputs/portal/quick-actions.js`; `node scripts/build-quick-actions.mjs`로 공통 `lead-form.js`의 생성 구간을 갱신한다. 예약 처리 코드는 그대로 둔다.
- 서초 PH1603 독립사이트는 사용자가 별도로 그대로 두라고 답변했으므로 이 공통 변경의 대상이 아니다.
- 브라이튼의 정확한 전용 주소는 `https://brighten.bunyang-alimi.com/`이다. `brighton`은 호환용 자동 이동 주소다.


## 2026-12-03 사용자 변경 — 고정 메뉴

- PC 메인·모든 현장 상세는 오른쪽 고정 메뉴: 관심고객 등록 / 대표전화 1688-5650 / 카카오톡 / TOP.
- 모바일은 위 PC 메뉴를 적용하지 않는다. 기존 전화하기·문의하기 하단 버튼은 보존한다.
- 모바일 TOP 화살표만 숨기고 카카오톡은 오른쪽 12px, 문의하기 버튼 위로 이동한다.
- 공용 스크립트는 실제 운영본을 읽어 생성 구간만 반영한다. 접수 코드나 보라웨어를 오래된 파일로 덮어쓰지 않는다.
