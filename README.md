# CAELUM TAROT — 배포 안내 (GitHub → Cloudflare Pages)

## 구조
- `/` index.html — 통합 페이지 (전 페이지가 한 파일 안에서 전환됩니다)
- `/caelum/` `/reading/` `/guide/` `/stories/` `/contact/` — 개별 페이지 (검색 노출용, 각각 단독으로 열림)
- sitemap.xml, rss.xml, robots.txt, site.webmanifest, 파비콘/OG 이미지, 404.html
- _headers (보안·캐시), _redirects (/about → /caelum/ 등)

## 배포
1. 이 폴더의 파일 전체를 GitHub 저장소 루트에 올립니다.
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git → 저장소 선택
3. Framework preset: None / Build command: 비움 / Build output directory: `/`
4. 프로젝트 이름을 `caelum` 으로 지정하면 주소는 https://caelumtarot.pages.dev 입니다.

## 커스텀 도메인을 연결할 경우
모든 파일의 `https://caelumtarot.pages.dev` 를 실제 주소(예: https://caelum.kr)로 일괄 바꾼 뒤 다시 올려주세요.
(index.html, 각 폴더 index.html, sitemap.xml, rss.xml, robots.txt)

## 배포 후
- Google Search Console / 네이버 서치어드바이저에 사이트 등록 → sitemap.xml 과 rss.xml 제출
- 카카오톡 상담 링크는 아직 "[카카오톡 상담 링크 입력]" 상태입니다.
