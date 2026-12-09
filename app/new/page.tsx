import type { Metadata } from "next";
import Script from "next/script";
import CoreTry from "@/components/site/CoreTry";
import { HomeFaq, HomeClose } from "@/components/site/HomeFaq";

// 새 첫 화면(12-09 범님 '기존 페이지는 두고, 다른 페이지로') — 한 줄 해 보기 → 앱. 지금 첫 화면(/)은 그대로 두고 링크로만 본다.
//   검색 노출 없음 · 메뉴에 걸지 않음. 첫 화면으로 옮길 때는 app/page.tsx 의 첫 구역을 <CoreTry /> 로 바꾸고 이 페이지를 지운다.
export const metadata: Metadata = {
  title: "온순간 — 오늘 적은 한 줄이, 그대로 한 장이 됩니다",
  description: "한 줄을 적어 보면, 그 자리에서 한 장이 됩니다. 쌓이면 책 한 쪽이 돼요.",
  alternates: { canonical: "/new/" },
  robots: { index: false, follow: false },
};

export default function NewHome() {
  return (
    <>
      <div id="stage">
        <div id="app" data-one-main>
          <main id="content" className="campaign-hub one-main" tabIndex={-1}>
            <CoreTry />
            <HomeFaq />
            <HomeClose image />
          </main>
        </div>
      </div>
      <Script src="/landing/app-origin.js" strategy="afterInteractive" />
      <Script src="/landing/launch.js" strategy="afterInteractive" />
    </>
  );
}
