import type { Metadata } from "next";
import Script from "next/script";
import { keepsakesHtml } from "@/lib/landing/keepsakesHtml";
import "../keepsakes.css";

const APP = process.env.NEXT_PUBLIC_APP_ORIGIN ?? "https://app.onmoment.kr";

export const metadata: Metadata = {
  alternates: { canonical: "/keepsakes/" },
  title: "두 시선의 책 — 당신을 알아보는 책 · 나를 당신에게 전하는 책 | 온순간",
  description: "나에게도, 소중한 당신에게도. 같은 기록을 ‘당신을 알아보는 책’과 ‘나를 당신에게 전하는 책’, 두 시선으로 엮어요. 카드와 전자책까지 골라보세요.",
};

export default function KeepsakesPage() {
  return (
    <div className="keepsakes-page">
      <main>
        <p id="keepsakes-context" hidden />
        <section className="reality" aria-label="지금 앱에서 되는 일">
          <h2>지금 앱에서 되는 일</h2>
          <ul>
            {/* 11-30 서비스 사실표(lib/landing/features.ts)와 같은 내용 */}
            <li><b>간직하기</b> 낮에 담은 장면을 밤에 한 편으로 엮어 카드 한 장으로 간직해요. 간직한 카드를 골라 한 편으로 펴내요. 모두 내 말 그대로예요.</li>
            <li><b>건네기</b> 카드 한 장이나 이야기 선물(한 문장 · 카드 · 디지털 책)을 링크로 건네요. 받는 분은 가입 없이 읽고, 건넨 것은 언제든 거둘 수 있어요.</li>
            <li><b>함께</b> 초대 링크 하나로 가족과 함께 쓰고, 모임에서도 이번 주 한 장면을 나눠요.</li>
          </ul>
          <p>아래는 앞으로의 구성을 가상 기록으로 미리 고르는 화면이에요. 고른 내용은 저장되지 않아요.</p>
          <a href={`${APP}/?src=keepsakes`} data-app-link data-story-link target="_blank" rel="noopener noreferrer">앱에서 시작하기 ↗</a>
          <span> · 누구나 무료로 써 보는 시범 운영 중이에요. 남긴 기록은 정식 서비스로 그대로 이어져요.</span>
        </section>
        <div dangerouslySetInnerHTML={{ __html: keepsakesHtml(APP) }} />
      </main>
      <Script src="/landing/keepsakes.js" strategy="afterInteractive" />
      <Script src="/landing/app-origin.js" strategy="afterInteractive" />
    </div>
  );
}
