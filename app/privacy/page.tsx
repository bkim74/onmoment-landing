import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy/" },
  title: "개인정보 처리방침 · 온순간",
  description: "온순간의 기록은 기본 비공개입니다.",
  robots: { index: false, follow: false },
};

const CONTACT = "hello@onmoment.kr";
const UPDATED = "2026년 12월";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-paper-cream text-coffee-deep">


      <main className="mx-auto max-w-2xl px-6 pb-24">

        {/* Header */}
        <div className="pb-12 pt-6">
          <p className="eyebrow mb-4">온순간 · 개인정보</p>
          <h1 className="text-[28px] font-semibold leading-snug tracking-tight text-coffee-deep sm:text-[34px]">
            개인정보 처리방침
          </h1>
          <p className="mt-3 text-sm text-wood-natural/60">최종 수정: {UPDATED}</p>
          <div className="mt-6 rounded-2xl border border-wood-natural/15 px-6 py-5">
            <p className="text-[14px] leading-loose text-coffee-deep/80">
              이 앱을 만든 사람으로서 한 가지를 먼저 드리고 싶었습니다.
              <br />
              당신이 온순간에 쓰는 이야기는 당신의 것입니다.
              아래는 그 원칙을 법적으로 구체화한 것입니다.
            </p>
            <p className="mt-3 text-[12px] text-wood-natural/50">— 김범 · 온순간</p>
            <a
              href="/principles"
              className="mt-[calc(0.5rem-12px)] mb-[-12px] py-[12px] block text-[12px] underline underline-offset-2 text-wood-natural/60 hover:text-wood-natural transition-colors"
            >
              기록을 대하는 방식 →
            </a>
          </div>
        </div>

        <hr className="hairline" />

        {/* §1 핵심 약속 */}
        <section className="py-10">
          <p className="eyebrow mb-5">§1&nbsp; 핵심 약속</p>
          <div className="rounded-2xl bg-curtain-soft/60 px-6 py-6 space-y-3">
            {[
              "기록의 소유권은 100% 사용자에게 있습니다.",
              "모든 기록은 기본 비공개입니다. 사용자가 직접 선택한 경우에만 일부 문장이 공유됩니다.",
              "광고 목적이나 제3자 판매 목적으로 기록을 사용하지 않습니다.",
              "AI 처리에 사용된 기록은 AI 학습 데이터로 재사용되지 않습니다.",
              "앱 내에서 언제든 계정과 기록을 즉시 삭제할 수 있습니다.",
            ].map((text) => (
              <div key={text} className="flex items-start gap-3">
                <span className="mt-[3px] text-wood-natural/50 shrink-0">—</span>
                <p className="text-[14px] leading-relaxed text-coffee-deep/85">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[13px] text-wood-natural/50 leading-relaxed">
            문의와 삭제 요청:{" "}
            <a
              href={`mailto:${CONTACT}`}
              className="underline underline-offset-2 hover:text-wood-natural transition-colors"
            >
              {CONTACT}
            </a>
          </p>
        </section>

        <hr className="hairline" />

        {/* §2 저장하는 정보 */}
        <section className="py-10">
          <p className="eyebrow mb-5">§2&nbsp; 저장하는 정보</p>
          <div className="space-y-6 text-[14px] leading-relaxed text-coffee-deep/80">
            <div>
              <p className="mb-1 font-medium text-coffee-deep">계정 정보</p>
              <p>로그인에 사용한 이메일 주소와 인증 토큰을 저장합니다. 비밀번호는 암호화되어 저장되며 운영자도 조회할 수 없습니다. 카카오로 로그인하면 카카오 계정 식별값과 카카오 화면에서 동의하신 항목을 카카오에서 받아 저장합니다.</p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">나의 이야기 초상</p>
              <p className="mb-4">
                초상을 만들 때 고른 사진의 그분 위치(사진 속 비율 좌표) · 부르는 이름 · 고른 문장 · 건네는 문장과 완성된 그림을 암호화해 보관합니다.
                고친 초상은 새 버전으로 남고, 내가 확인한 버전만 간직됩니다. 건넬 때는 확인하고 '함께 보여 주기'를 켠 초상만 받는 분께 보이며, 언제든 거두거나 지울 수 있습니다.
                만 18세 미만 아이의 사진은 보호자가 직접 고르고 보호자로서 동의한 경우에만 초상 제작에 씁니다. 나에게 남기는 말은 나에게만 보이며 그림 제작에도, 받는 분 화면에도 쓰이지 않습니다. 함께 쓰기로 다른 분이 남긴 글은 그 분의 이름과 함께 카드에만 실리고 그림 제작에는 쓰이지 않습니다.
              </p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">이야기 초상 · 나눔 키트 미리 신청</p>
              <p>
                안내 연락을 위해 이메일 주소, 고른 항목(여정 · 행사 · 관심 있는 것 · 함께 쓰는 사람 수 · 답례 수량)과 적어 주신 글을 저장합니다.
                받는 분의 이름 · 연락처는 받지 않습니다. 같은 신청이 짧은 시간에 반복되지 않도록, 접속 주소 대신 그날만 쓰는 암호화된 지문을 함께 저장합니다.
                안내 연락에만 쓰며, 요청하시면 바로 지우고, 안내가 끝난 뒤 1년이 지나면 지웁니다.
              </p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">함께 만드는 이야기 선물</p>
              <p>
                준비하는 분이 만든 이야기 선물에, 초대 링크로 들어온 가족이 남긴 이름과 글을 저장합니다. 글은 준비하는 분의 키로 암호화해 보관하며,
                준비하는 분과 완성된 링크를 받은 분만 읽을 수 있습니다. 글을 쓴 분은 완성 전까지 같은 기기에서 고칠 수 있고, 준비하는 분이 계정을 삭제하면 함께 삭제됩니다.
              </p>
              <p className="mt-2">
                글을 쓰는 화면에서 질문 받기 · 다시 읽기 · 다듬기 같은 글쓰기 도움을 쓰면, 쓴 글이 Google AI(Gemini API)로 전송되어 처리됩니다.
                가입하지 않은 분도 내 글의 열람 · 정정 · 삭제를 아래 이메일로 요청할 수 있습니다.
              </p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">선물을 받은 분의 답장</p>
              <p>
                선물을 받은 분이 남긴 한 줄과 이름(적은 경우)을 저장합니다. 보낸 분의 키로 암호화해 보관하고 보낸 분만 읽을 수 있습니다.
              </p>
              <p className="mt-2">
                답장은 보낸 분이 계정을 유지하는 동안 보관되며, 답장을 쓴 분은 아래 이메일로 삭제를 요청할 수 있습니다.
              </p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">선물에 담은 목소리</p>
              <p>
                선물을 건넬 때 사용자가 직접 녹음해 담은 목소리(최대 30초)는 암호화해 보관하고, 그 선물을 받는 분만 들을 수 있습니다. 계정을 삭제하면 함께 삭제됩니다.
              </p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">사용자가 남긴 기록</p>
              <p>
                하루의 문장, 조각(텍스트·음성 변환 텍스트), 감정 위치, AI 비춤 결과,
                주간 반영, 여정(Journey) 정보 등 서비스 이용 중 직접 입력하거나 선택한 내용을 서버에 저장합니다.
              </p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">몸 기록과 민감한 내용</p>
              <p>
                사용자가 원해서 고른 몸 상태(몸을 나타내는 낱말 · 통증 부위와 정도 · 수면 · 움직임)를 저장합니다. 이 기록은 건강에 관한 정보이며, 고르지 않아도 서비스를 그대로 이용할 수 있습니다. 통증 · 수면 · 움직임 기록은 나 탭에서 따로 동의한 경우에만 AI 비춤에 쓰이고, 몸을 나타내는 낱말은 AI로 보내지 않습니다.
              </p>
              <p className="mt-2">
                글에는 사용자가 스스로 건강이나 신앙 같은 민감한 내용을 적을 수 있습니다. 온순간은 글을 읽어 종교나 신념을 짐작하거나 분류하지 않습니다. 글에 직접 적은 내용은 AI 비춤이 켜져 있으면 글과 함께 처리됩니다. 아래 '말씀과 함께 쓰기'로 표시한 글은 그 항목을 따릅니다.
              </p>
              <p className="mt-2">
                자해 위험을 나타내는 표현이 있는지 자동으로 살펴 상담 전화를 안내하고, 그런 글은 모임에 바로 공개하지 않습니다. 진단이나 점수는 남기지 않습니다.
              </p>
              <p className="mt-2">
                몸 기록을 지우고 싶으면 아래 이메일로 요청할 수 있습니다.
              </p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">말씀과 함께 쓰기(신앙을 알 수 있는 정보)</p>
              <p>
                나 탭에서 따로 동의하고 켠 분에 한해, 동의한 때 · 읽기 차례 · 글에 붙인 말씀 자리 · 기도제목 표시와 다시 만날 날을 저장합니다.
                신앙을 알 수 있는 민감정보여서 사용자마다 다른 키로 암호화해 보관하고, 오늘의 말씀을 놓고 전에 쓴 글을 본인에게 다시 보여 주고, 직접 글을 나눌 때 말씀 자리를 덧붙이는 데만 씁니다(보내기 전에 지울 수 있습니다). 켜지 않아도 다른 기능은 그대로 이용할 수 있습니다.
              </p>
              <p className="mt-2">
                기도제목으로 표시한 글은 AI로 보내지 않습니다. 말씀 자리를 붙인 글은 같은 화면에서 AI 사용을 따로 켠 뒤에 쓴 글만 Google AI(Gemini API)로 전송될 수 있습니다.
              </p>
              <p className="mt-2">
                '그만 쓰기'를 누르면 읽기 차례 · 말씀 자리 · 기도제목 표시를 바로 지웁니다. 쓴 글과, 그 글을 AI로 보내지 않는다는 설정은 남습니다.
              </p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">기록 원문의 보호</p>
              <p>
                직접 쓴 조각과 카드의 글은 저장소와 백업에서 그대로 읽히지 않도록 사용자마다 다른 키로 암호화해 보관합니다. 이름 · 관계, AI가 만든 분석 글과 그중 고른 문장, 일부 예전 글에는 이 사용자별 암호화가 적용되지 않으며, 본인 확인과 접근 권한으로 보호합니다.
                AI 비춤과 아침 회귀, 선물 표시를 위해 서버가 필요한 범위에서 기록을 처리할 수 있지만,
                일반 관리자 화면에서 사용자의 기록 원문이 노출되지 않도록 설계했습니다.
              </p>
              <p className="mt-2">
                AI 비춤이 허용된 기록의 텍스트와 사진은 AI 제공자(Gemini)에 전송될 수 있습니다.
                또한 시스템 최고권한이나 복구·장애 대응을 위한 제한된 운영 경로까지 포함하면,
                기록 접근 가능성을 완전히 배제하는 구조는 아닙니다.
              </p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">사진</p>
              <p>
                사용자가 직접 첨부한 사진은 비공개 저장소에 저장됩니다. 일반 기록 사진에는 글과 같은 사용자별 암호화가 적용되지 않습니다.
                접근은 서명된 임시 URL을 통해서만 가능하며, URL은 일정 시간 후 만료됩니다.
                사진은 본인만 볼 수 있으며, 건네거나 함께 보기로 직접 고른 사진만 받는 분께 보입니다.
              </p>
              <p className="mt-2">
                적어 둔 글을 사진으로 올리면 글로 옮기기 위해, 사진이 담긴 기록을 비추거나 사진으로 책을 엮으면 그 장면을 읽기 위해
                사진의 사본이 Google AI(Gemini API)로 전송될 수 있습니다.
              </p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">이메일 알림</p>
              <p>
                아침 회귀 이메일(전날 남긴 문장이 다음 날 아침 도착하는 기능)과 기록 캡슐 알림을 발송하기 위해
                이메일 주소와 메일에 담길 내용(전날 남긴 문장 한 줄, 캡슐을 봉인한 날짜와 장소 이름)을 사용합니다.
                기록이 담긴 메일은 이메일 주소의 소유를 확인한 계정에만 보냅니다. 마케팅 목적의 이메일은 발송하지 않습니다.
                이메일 수신 거부는 메일 하단 링크에서 즉시 처리됩니다.
              </p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">AI 비춤 처리</p>
              <p>
                입력하신 문장과 위에 적은 사진은 AI 비춤과 글 옮기기 기능을 위해 Google AI(Gemini API)를 통해 처리됩니다.
                처리 결과는 사용자의 계정에만 저장됩니다.
              </p>
              <p className="mt-2">
                온순간은 사용자 기록을 AI 학습 데이터로 활용하지 않는 것을 원칙으로 합니다.
                AI 파트너나 처리 방식이 달라질 경우, 사전에 알리겠습니다.
              </p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">기기 로컬 저장소</p>
              <p>
                초안, 임시 저장, 오프라인 보조 데이터는 기기의 localStorage와
                IndexedDB에 저장됩니다. 브라우저 데이터 삭제 시 함께 삭제됩니다.
              </p>
            </div>
          </div>
        </section>

        <hr className="hairline" />

        {/* §3 저장하지 않는 정보 */}
        <section className="py-10">
          <p className="eyebrow mb-5">§3&nbsp; 저장하지 않는 정보</p>
          <ul className="space-y-2 text-[14px] leading-relaxed text-coffee-deep/80">
            {[
              "정확한 위치 정보 (GPS 좌표 등)",
              "광고 식별자 (IDFA, GAID 등)",
              "연락처 주소록",
              "말로 쓰기의 녹음 원본 (글로 바뀐 내용만 저장합니다. 음성 인식은 사용하는 브라우저나 기기의 기능으로 이루어지며, 그 제공사의 서버에서 처리될 수 있습니다. 선물에 직접 담은 목소리는 §2에 따라 저장합니다)",
              "광고 타깃팅 또는 행동 추적 쿠키",
              "신용카드·결제 정보 (현재 유료 결제 기능 없음)",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-0.5 text-wood-natural/50 shrink-0">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <hr className="hairline" />

        {/* §4 누가 볼 수 있나요 */}
        <section className="py-10">
          <p className="eyebrow mb-5">§4&nbsp; 누가 볼 수 있나요?</p>
          <div className="space-y-5 text-[14px] leading-relaxed text-coffee-deep/80">
            <div>
              <p className="mb-1 font-medium text-coffee-deep">기본: 본인만</p>
              <p>모든 기록은 기본적으로 본인만 볼 수 있습니다. 다른 사용자에게 공개되지 않습니다.</p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">선물 링크</p>
              <p>
                사용자가 직접 선택하여 공유한 카드만 링크를 받은 사람이 볼 수 있습니다.
                전체 기록, 나의 책, AI 비춤 내용, 프로필은 선물 링크에 포함되지 않습니다.
                공유한 선물은 언제든 거두어들일 수 있으며, 이후 링크는 차단됩니다.
              </p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">모임과 나누기</p>
              <p>
                모임이나 나누기에 올리기로 직접 고른 글의 사본만, 고른 범위의 분께 보입니다. 모임을 연 분도 다른 분의 원래 기록은 볼 수 없습니다.
                나눈 글은 언제든 거둘 수 있고, 거두면 나눈 사본의 글이 지워집니다.
              </p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">온순간 운영자</p>
              <p>
                서비스 운영, 보안, 오류 대응에 필요한 범위 내에서만 접근합니다.
                사용자의 기록 내용을 목적 외로 열람하지 않습니다.
              </p>
            </div>
          </div>
        </section>

        <hr className="hairline" />

        {/* §5 처리 위탁과 국외 이전 — 항목: 이전 항목 · 국가 · 시기와 방법 · 받는 자와 연락처 · 목적 · 보유 기간 · 거부 방법과 효과 */}
        <section className="py-10">
          <p className="eyebrow mb-5">§5&nbsp; 처리 위탁과 국외 이전</p>
          <p className="mb-5 text-[14px] text-coffee-deep/80 leading-relaxed">
            서비스를 제공하는 데 필요한 처리와 보관을 아래 회사에 맡기며, 이 과정에서 개인정보가 국외로 이전됩니다.
            개인정보 보호법 제28조의8에 따라 이전되는 내용을 알립니다.
          </p>
          <div className="space-y-8 text-[14px] leading-relaxed text-coffee-deep/80">
            {[
              {
                name: "Supabase (미국)",
                contact: "privacy@supabase.com",
                purpose: "데이터베이스 · 파일 보관 및 로그인 인증",
                items: "계정 정보와 §2에 적은 모든 저장 정보",
                when: "가입하고 기록을 저장할 때 암호화된 통신으로 전송",
                keep: "계정을 유지하는 동안 · 삭제 뒤 백업에 최대 35일",
                refuse: "서비스 제공에 꼭 필요한 보관이어서, 원하지 않으면 계정 삭제로 멈출 수 있습니다.",
              },
              {
                name: "Google — Gemini API (미국)",
                contact: "https://support.google.com/policies",
                purpose: "AI 비춤, 사진 속 글 옮기기, 글쓰기 도움, 긴 이야기 담기에서 다시 볼 말 고르기",
                items: "비춤이 허용된 기록의 글과 사진 사본. 긴 이야기 담기에서는 이름을 휴대폰에서 가명으로 바꾼 문장만 전달되고 전문은 전달되지 않습니다. 몸 기록은 따로 동의한 경우에만 포함됩니다. 말씀 자리를 붙인 글은 AI 사용을 따로 켠 경우에만 포함되고, 기도제목으로 표시한 글은 포함되지 않습니다.",
                when: "해당 기능을 쓸 때 암호화된 통신으로 전송",
                keep: "AI 학습에 쓰이지 않으며, 악용 방지를 위해 Google이 최대 55일 보관할 수 있습니다.",
                refuse: "나 탭에서 AI 비춤을 끄면 전송되지 않습니다. 기록은 그대로 이용할 수 있습니다.",
              },
              {
                name: "OpenAI — Images API (미국)",
                contact: "dsar@openai.com",
                purpose: "나의 이야기 초상 그림 제작(시범 기간에는 온순간이 정한 분께만)",
                items: "직접 고른 사진 속 그분 부분(잘라낸 이미지) · 고른 기록 문장 · 부르는 이름. 다른 기록은 전달되지 않습니다.",
                when: "해당 기능을 쓸 때 암호화된 통신으로 전송",
                keep: "모델 학습에 쓰이지 않으며, 악용 방지를 위해 OpenAI가 최대 30일 보관할 수 있습니다(무보관 설정은 적용하지 않았습니다).",
                refuse: "초상을 만들지 않으면 전송되지 않습니다.",
              },
              {
                name: "Resend (미국)",
                contact: "support@resend.com",
                purpose: "아침 회귀 · 기록 캡슐 등 이메일 발송",
                items: "이메일 주소와 메일 본문(전날 남긴 문장 한 줄, 캡슐을 봉인한 날짜와 장소 이름). 기록이 담긴 메일은 이메일 소유를 확인한 계정에만 보냅니다.",
                when: "메일을 보낼 때 암호화된 통신으로 전송",
                keep: "Resend의 개인정보 처리방침에 따름",
                refuse: "메일 하단 링크에서 수신을 거부하면 보내지 않습니다.",
              },
              {
                name: "Vercel (미국)",
                contact: "privacy@vercel.com",
                purpose: "앱과 웹사이트 호스팅",
                items: "접속 정보와, 요청을 처리하는 동안 서버를 거치는 기록 내용. 기록은 Supabase에 저장됩니다.",
                when: "서비스에 접속할 때 암호화된 통신으로 전송",
                keep: "기록 내용은 요청을 처리하는 동안 · 접속 정보는 Vercel의 개인정보 처리방침에 따름",
                refuse: "서비스 제공에 꼭 필요한 처리여서, 원하지 않으면 이용을 멈추고 계정을 삭제할 수 있습니다.",
              },
              {
                name: "Cloudflare — Turnstile (미국)",
                contact: "privacyquestions@cloudflare.com",
                purpose: "가입 · 로그인 · 비밀번호 재설정 때 자동화된 접근 방지",
                items: "기기 · 브라우저 신호. 이메일 주소나 기록은 전달되지 않습니다.",
                when: "가입 · 로그인 화면을 쓸 때 암호화된 통신으로 전송",
                keep: "Cloudflare의 개인정보 처리방침에 따름",
                refuse: "가입 · 로그인에 꼭 필요한 처리여서, 거부하면 가입 · 로그인을 할 수 없습니다.",
              },
            ].map((x) => (
              <div key={x.name}>
                <p className="font-medium text-coffee-deep">{x.name}</p>
                <dl className="mt-2 space-y-1.5">
                  {[["맡기는 일", x.purpose], ["이전 항목", x.items], ["시기 · 방법", x.when], ["보유 기간", x.keep], ["거부 방법 · 효과", x.refuse], ["연락처", x.contact]].map(([k, v]) => (
                    <div key={k} className="sm:flex sm:gap-3">
                      <dt className="shrink-0 text-wood-natural sm:w-28">{k}</dt>
                      <dd className="min-w-0 [overflow-wrap:anywhere]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[14px] text-coffee-deep/80 leading-relaxed">
            카카오 로그인을 고르면 로그인 확인을 위해 카카오(국내)와 정보를 주고받습니다. 이메일로 가입하면 카카오와 주고받지 않습니다.
          </p>
        </section>

        <hr className="hairline" />

        {/* §6 삭제와 내보내기 */}
        <section className="py-10">
          <p className="eyebrow mb-5">§6&nbsp; 삭제와 내보내기</p>
          <div className="space-y-4 text-[14px] leading-relaxed text-coffee-deep/80">
            <div>
              <p className="mb-1 font-medium text-coffee-deep">앱 내 직접 삭제</p>
              <p>
                앱 하단 프로필 탭 &gt; 계정 관리에서 언제든 계정과 모든 기록을 직접 삭제할 수 있습니다.
                삭제는 즉시 처리되며 복구되지 않습니다.
                사진 파일, 저장된 기록, 계정 정보 모두 함께 삭제됩니다.
              </p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">데이터 내보내기</p>
              <p>
                삭제 전 내 기록을 JSON 파일로 내보낼 수 있습니다.
                같은 위치(프로필 탭 &gt; 계정 관리)에서 다운로드할 수 있습니다.
              </p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">이메일 문의</p>
              <p>
                직접 삭제가 어려운 경우{" "}
                <a
                  href={`mailto:${CONTACT}`}
                  className="underline underline-offset-2 hover:text-wood-natural transition-colors"
                >
                  {CONTACT}
                </a>
                으로 요청하시면 처리해 드립니다.
              </p>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">데이터 보관 기간</p>
              <p>
                기록은 계정을 유지하는 동안 보관됩니다.
                삭제 요청이 처리된 데이터는 운영 데이터베이스에서 삭제됩니다. 다만 서비스
                안정성과 재해 복구를 위해 생성되는 백업본에는 제한된 기간 동안 남아 있을 수
                있으며, 현재 운영 기준 최대 35일 내 순차적으로 파기됩니다. 백업 보존 기간이
                변경되는 경우 본 방침에 반영합니다.
              </p>
              <ul className="mt-3 space-y-2">
                {[
                  "함께 만드는 이야기 선물의 글 · 선물을 받은 분의 답장: 준비하거나 보낸 분이 계정을 유지하는 동안",
                  "선물에 담은 목소리 · 사진: 계정을 유지하는 동안, 또는 직접 지울 때까지",
                  "말씀과 함께 쓰기의 읽기 차례 · 말씀 자리 · 기도제목 표시: '그만 쓰기'를 누르거나 계정을 삭제할 때까지",
                  "서비스 이용 기록(글 내용 없음): 계정을 유지하는 동안",
                  "AI 사용량 기록(종류 · 시각 · 사용량, 글 내용 없음): 계정을 삭제하면 사용자와의 연결을 끊고 남깁니다",
                  "미리 신청: 안내가 끝난 뒤 1년",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-0.5 text-wood-natural/50 shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-1 font-medium text-coffee-deep">열람 · 정정 · 처리정지 요청</p>
              <p>
                개인정보 열람, 정정, 처리정지를 요청할 권리가 있습니다.{" "}
                <a
                  href={`mailto:${CONTACT}`}
                  className="underline underline-offset-2 hover:text-wood-natural transition-colors"
                >
                  {CONTACT}
                </a>
                으로 요청하시면 처리해 드립니다.
              </p>
            </div>
          </div>
        </section>

        <hr className="hairline" />

        {/* §7 쿠키 / 로컬 저장소 */}
        <section className="py-10">
          <p className="eyebrow mb-5">§7&nbsp; 쿠키 · 로컬 저장소</p>
          <div className="space-y-3 text-[14px] leading-relaxed text-coffee-deep/80">
            <p>
              로그인 세션 유지와 서비스 동작에 필요한 최소한의 저장소를 사용합니다.
            </p>
            <p>광고 타깃팅 목적의 쿠키나 트래커를 사용하지 않습니다.</p>
            <p>
              기기의 localStorage와 IndexedDB는 초안 보존, 임시 저장,
              오프라인 보조 용도로만 사용됩니다.
            </p>
          </div>
        </section>

        <hr className="hairline" />

        {/* §8 침해사고 통지 */}
        <section className="py-10">
          <p className="eyebrow mb-5">§8&nbsp; 침해사고 통지</p>
          <div className="space-y-3 text-[14px] leading-relaxed text-coffee-deep/80">
            <p>
              개인정보 침해가 발생한 경우, 지체 없이 해당 사실과 피해 최소화 방법을
              영향을 받은 사용자에게 직접 알립니다.
            </p>
            <p>
              통지는 가입 시 등록된 이메일을 통해 이루어지며,
              피해 규모와 유형에 따라 관계 기관에도 신고합니다.
            </p>
          </div>
        </section>

        <hr className="hairline" />

        {/* Back */}
        <div className="pt-10">
          <Link
            href="/"
            className="inline-block py-[14px] -my-[14px] text-[11px] uppercase tracking-[0.15em] text-wood-natural/50 hover:text-wood-natural transition-colors"
          >
            ← 온순간으로 돌아가기
          </Link>
        </div>
      </main>

      {/* Footer */}
    </div>
  );
}
