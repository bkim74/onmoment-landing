import type { Metadata } from "next";
import Script from "next/script";
import { MAIN_JOURNEYS, SELF_SIDE } from "@/lib/landing/oneMain";
import { getPackages } from "@/lib/landing/packages";
import CoreTry from "@/components/site/CoreTry";
import WhoMap from "@/components/site/WhoMap";
import TwoViews from "@/components/site/TwoViews";
import OneStory from "@/components/site/OneStory";
import { HomeFaq, HomeClose } from "@/components/site/HomeFaq";

// 하나의 메인(2026-11-16 전달서) — 이야기 선물을 앞에, 예전 메인의 개인 기록 · 이벤트 · 권리 안내를 같은 브랜드 안에 흡수한다.
//   순서(11-16 하나의 이야기): 선물의 모습 → 할 일 → 완성될 한 권 → 일곱 여정 → 건네는 한 쪽 · 나에게 남는 한 쪽 → 받는 날 → 지금 쓸 수 있는 것 · 가격 → 나에게도 남는 기록 → 이벤트 · FAQ → 마무리.
//   예전 앵커(#journeys · #book-event · #first-page · #first-experience · #gifts)를 그대로 둔다 — 외부 링크 · 북마크 보존. 예전 메인 전체는 /record/.
//   스타일은 이야기 선물 시안 v5(public/gift-v5) + 흡수한 구역용 main.css.
const APP = process.env.NEXT_PUBLIC_APP_ORIGIN ?? "https://app.onmoment.kr";
const RECORDS = `${APP}/?tab=history`; // 앱이 지원하는 주소(기록 탭 바로 열기 · 로그인 왕복에도 유지) — onmoment-recovery feat/one-main
const START = (src: string) => `${APP}/start?src=${src}`;
// 완성될 한 권(#book) — 실제 동의받은 책으로 다시 만들 때까지 끈다(11-16 지시서 · 범님 11-16 "이 품질이면" 판단)
const SHOW_BOOK = false;

const ONE_STORY_STEPS: { label: string; sub: string; href: string }[] = [
  { label: "기다림", sub: "우리 아이 이야기", href: "/gift/beginnings/" },
  { label: "첫돌", sub: "우리 아이 이야기", href: "/gift/beginnings/" },
  { label: "사춘기", sub: "우리 아이 이야기", href: "/gift/teen/" },
  { label: "부모님 칠순", sub: "부모님 이야기", href: "/gift/parents/" },
  { label: "함께한 시간", sub: "은퇴", href: "/gift/retire/" },
  { label: "함께 기억하는 이야기", sub: "기일 · 가족의 기억", href: "/gift/remember/" },
  { label: "오늘의 나", sub: "나의 이야기", href: "/gift/self/" },
];

export const metadata: Metadata = {
  verification: { other: { "naver-site-verification": "e931a5e278e6a730dedbbe8f2c8853e1968588a2" } },
  alternates: { canonical: "/" },
  title: "온순간 — 함께한 날들을 모아, 소중한 분에게 건네는 나의 이야기",
  description: "내 이야기를 남기고, 원하는 만큼 선물하는 온순간. 함께한 장면과 그때의 마음을 내 말로 남기고, 그중 전하고 싶은 만큼 골라 이야기 선물로 건네세요.",
  openGraph: {
    title: "함께한 날들을 모아, 소중한 분에게 건네는 나의 이야기 — 온순간",
    description: "내 이야기를 남기고, 원하는 만큼 선물하는 온순간.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "온순간" }],
  },
};

export default function Home() {
  return (
    <>
      <div id="stage">
        <div id="app" data-one-main>
          {/* 온순간 지도는 모든 페이지 공통(레이아웃 SiteHeader) · 홈은 머리 바로 아래 요약(11-29 고객 피드백: 고르기 쉽게 · 스크롤 줄이기) */}

          <main id="content" className="campaign-hub one-main" tabIndex={-1}>
            {/* 1 선물의 모습 */}
            {/* 첫 화면(11-30 고객 피드백 · 시안 D 범님 승인) — 왜 · 세 걸음 그림 · 바로 시작. 둘러볼 분은 누구에게(B) · 1분 둘러보기(A) · 머리의 지도(C) */}
            {/* 11-30 범님 '첫 페이지 최선으로': 다섯 구역 — 세 문(첫 화면) → 직접 눌러 보는 깨달음 → 누구와 → 하나의 이야기 → 물음 · 마무리.
                1분 둘러보기 · 내 말이 남는 과정 · 할 수 있는 것은 각 길의 페이지(오늘 한 장 · 간직하는 한 장 · 함께 쓰는 법)에 있다 */}
            <CoreTry />{/* 첫 화면 = 한 줄 해 보기(12-05 랜딩 기획 · 12-09 /new/ 에서 범님이 보고 정함) */}
            <TwoViews />
            <WhoMap />
            <OneStory image />
            <HomeFaq />
            <HomeClose image />
            {/* 예전 홈 구역(11-16 하나의 메인 · gift-v5 결)은 톤이 달라 홈에서 내렸다(11-30 범님: 한 페이지 한 톤). 예전 주소의 앵커는 여기로 닿게 둔다 */}
            <div className="omx-anchors"><span id="book" className="omx-anchor" aria-hidden="true" /><span id="tour" className="omx-anchor" aria-hidden="true" /><span id="features" className="omx-anchor" aria-hidden="true" /><span id="book-event" className="omx-anchor" aria-hidden="true" /><span id="first-experience" className="omx-anchor" aria-hidden="true" /><span id="first-page" className="omx-anchor" aria-hidden="true" /><span id="gifts" className="omx-anchor" aria-hidden="true" /><span id="how" className="omx-anchor" aria-hidden="true" /><span id="journeys" className="omx-anchor" aria-hidden="true" /><span id="my-story" className="omx-anchor" aria-hidden="true" /><span id="offering" className="omx-anchor" aria-hidden="true" /><span id="one-story" className="omx-anchor" aria-hidden="true" /><span id="packages" className="omx-anchor" aria-hidden="true" /><span id="receive" className="omx-anchor" aria-hidden="true" /></div>
          </main>

        </div>
      </div>
      <Script id="book-pages" strategy="afterInteractive">{`(()=>{const s=document.querySelector('[data-bk-strip]');if(!s)return;const pages=[...s.children],c=document.querySelector('[data-bk-count]');const pos=(p)=>p.getBoundingClientRect().left-s.getBoundingClientRect().left+s.scrollLeft-4;const cur=()=>{if(s.scrollLeft>=s.scrollWidth-s.clientWidth-2&&s.scrollLeft>0)return pages.length-1;let i=0,b=1e9;pages.forEach((p,k)=>{const d=Math.abs(pos(p)-s.scrollLeft);if(d<b){b=d;i=k}});return i};const show=()=>{if(c)c.textContent=(cur()+1)+' / '+pages.length};const go=(d)=>{const i=Math.max(0,Math.min(pages.length-1,cur()+d));s.scrollTo({left:pos(pages[i])})};document.querySelector('[data-bk-prev]')?.addEventListener('click',()=>go(-1));document.querySelector('[data-bk-next]')?.addEventListener('click',()=>go(1));s.addEventListener('keydown',(e)=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});s.addEventListener('scroll',()=>requestAnimationFrame(show),{passive:true});show();})();`}</Script>
      <Script src="/landing/app-origin.js" strategy="afterInteractive" />
      <Script src="/landing/launch.js" strategy="afterInteractive" />
    </>
  );
}
