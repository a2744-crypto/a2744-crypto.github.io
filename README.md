# 트렌드픽 — 건강·뷰티 쇼츠 추천템

유튜브 **건강트렌드픽**(@yojeumtrendpick) · **뷰티트렌드픽**(@beautytrendpick) 쇼츠에서 소개한
추천 아이템을 한곳에 모은 쇼핑 페이지입니다.

- 공개 주소: https://a2744-crypto.github.io/
- 구매 링크: 토스쇼핑 쉐어링크 · 쿠팡 파트너스

## 구조

| 경로 | 설명 |
| --- | --- |
| `index.html` | 메인 쇼핑 페이지 (상품 번호 리스트 20개 · 번호/키워드 검색 · 전체/인기/건강/뷰티 탭 · 1분 루틴 찾기 · 가이드 목록) |
| `tools/routine.html` | 「1분 몸·피부 루틴 찾기」 전용 페이지 |
| `guides/omega3-guide.html` | 오메가3 고르는 법 (EPA·DHA 함량, rTG 비교, 직구 차이) |
| `guides/abc-juice-routine.html` | ABC주스 아침 루틴 (공복·식후, 하루 양, 주의점) |
| `guides/kbeauty-eye-vitamin.html` | 눈가·피부톤 K-뷰티 루틴 (비타민C 앰플 + 아이크림 순서) |
| `guides/garlic-immunity-guide.html` | 마늘·흑마늘 먹는 법 (다진 마늘 vs 흑마늘진액) |
| `assets/trendpick.css` | 메인·가이드 공통 컴포넌트 (루틴 위젯, 가이드 카드) |
| `assets/base.css` | 가이드·도구 페이지 기본 스타일 |
| `assets/routine.js` | 루틴 위젯 로직 (`<div data-routine-finder data-base="../">` 에 붙습니다) |
| `robots.txt` · `sitemap.xml` | 검색 로봇·사이트맵 |

## 고칠 때

- 상품을 추가하면 `index.html`의 카드와 `assets/routine.js`의 `PRODUCTS`, 그리고 관련 가이드 하단 추천템 블록을 함께 맞춰 주세요.
- 커밋 후 push 하면 GitHub Pages에 30~60초 안에 반영됩니다.
- 구매 링크는 제휴 링크이므로, 대가성 문구(`.disc`, `.pd-disc`)를 지우지 마세요.

이 포스팅은 쿠팡 파트너스 및 토스쇼핑 큐레이터 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
