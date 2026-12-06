/// <reference types="vite/client" />
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import "./Navigation.css";
import logoUrl from "./assets/logo.png";
import { AccountMenu } from "../AccountMenu";
import type { AccountMenuItemId } from "../AccountMenu";

/* Navigation — Figma Airbnb UI Kit "Navigation" 세트 235:2441 (계획 docs/plans/components/Navigation.md rev2).
   5개의 클릭 대상은 각각 독립 button 요소이고 서로 sibling이다(중첩 금지, Q-07).
   각 버튼은 자기 callback만 호출하고, hover/disabled 시각은 갖지 않는다(Figma 시안 없음).
   예외(AccountMenu 계획 rev1 Q-04, chosen in chat): main 타입의 아바타 버튼만 AccountMenu를 토글한다 —
   aria-haspopup/aria-expanded, Escape·밖 mousedown 닫힘, 포커스 복귀. 나머지 4개 버튼은 상태 없음.
   SVG asset은 다운로드 원본(assets/*.svg)의 기하·색을 그대로 인라인한다(§7, Card 선례).
   로고는 이 부품 안의 그림 asset(Q-02). pill 그림자 없음(Q-05b).
   이 주석에는 검사기가 태그로 읽는 꺾쇠괄호 표기를 쓰지 않는다. */

// line1.svg / line2.svg 그대로 (24×1, stroke #EBEBEB) — CSS로 90° 회전해 세로 구분선
function PillDivider() {
  return (
    <span className="ds-navigation__divider" aria-hidden="true">
      <svg width="24" height="1" viewBox="0 0 24 1" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <line y1="0.5" x2="24" y2="0.5" stroke="#EBEBEB" />
      </svg>
    </span>
  );
}

// line11.svg 그대로 (25×1, stroke #D3D3D3) — expanded 세로 구분선
function ExpandedDivider() {
  return (
    <span className="ds-navigation__divider ds-navigation__divider--expanded" aria-hidden="true">
      <svg width="25" height="1" viewBox="0 0 25 1" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <line y1="0.5" x2="25" y2="0.5" stroke="#D3D3D3" />
      </svg>
    </span>
  );
}

// group2.svg 그대로 (32×32 검색 원, #FF385C + white, stroke-width 2)
function Search32() {
  return (
    <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="16" fill="#FF385C" />
      <circle cx="15" cy="15" r="4" strokeWidth="2" stroke="white" />
      <line x1="21.2929" y1="21.7071" x2="17.0503" y2="17.4645" strokeWidth="2" stroke="white" />
    </svg>
  );
}

// group4.svg 그대로 (48×48 검색 원, #FF385C + white, stroke-width 2.97222)
function Search48() {
  return (
    <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="24" fill="#FF385C" />
      <circle cx="22.5" cy="22.5" r="5.98611" strokeWidth="2.97222" stroke="white" />
      <line x1="31.9492" y1="32.5508" x2="25.5852" y2="26.1869" strokeWidth="2.97222" stroke="white" />
    </svg>
  );
}

// frame17.svg 그대로 (14×9.5 햄버거 3줄, stroke-width 1.5 #222222)
function HamburgerIcon() {
  return (
    <svg aria-hidden="true" width="14" height="9.5" viewBox="0 0 14 9.5" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="6.55671e-08" y1="0.75" x2="14" y2="0.750001" strokeWidth="1.5" stroke="#222222" />
      <line x1="6.55671e-08" y1="4.75" x2="14" y2="4.75" strokeWidth="1.5" stroke="#222222" />
      <line x1="6.55671e-08" y1="8.75" x2="14" y2="8.75" strokeWidth="1.5" stroke="#222222" />
    </svg>
  );
}

// group3(#717171 r15) + group5 mask(24.375 원) + group6(흰 head/body) + ellipse8(#FF385C 배지, white stroke)
// — facts 절대좌표(left/top)를 32×34 뷰박스 중심좌표로 환산, 기하·색·mask 유지.
function AvatarArt() {
  return (
    <svg className="ds-navigation__avatar" aria-hidden="true" width="32" height="34" viewBox="0 0 32 34" fill="none" overflow="visible" xmlns="http://www.w3.org/2000/svg">
      <circle cx="17" cy="17" r="15" fill="#717171" />
      <mask id="ds-navigation-avatar-mask" maskUnits="userSpaceOnUse" x="4.8125" y="4.8125" width="24.375" height="24.375">
        <circle cx="17" cy="17" r="12.1875" fill="white" />
      </mask>
      <g mask="url(#ds-navigation-avatar-mask)">
        <circle cx="17" cy="15.1225" r="6.5625" fill="white" />
        <circle cx="17" cy="31.06" r="11.25" fill="white" />
      </g>
      <circle cx="29" cy="5" r="5.5" fill="#FF385C" stroke="white" />
    </svg>
  );
}

// ellipse11(circle r8) + ellipse12(meridian rx3 ry8) + line8(equator) — 16×16 globe, stroke-width 1.5 #222222.
function GlobeIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" overflow="visible" xmlns="http://www.w3.org/2000/svg">
      <circle cx="8" cy="8" r="8" strokeWidth="1.5" stroke="#222222" />
      <ellipse cx="8" cy="8" rx="3" ry="8" strokeWidth="1.5" stroke="#222222" />
      <line y1="8" x2="16" y2="8" strokeWidth="1.5" stroke="#222222" />
    </svg>
  );
}

/** 접힌 검색 필 — "Anywhere · Any week · Add guests" (I27:9260;27:9201~9206 / 235:2430~2435). */
function CollapsedFields() {
  return (
    <span className="ds-navigation__fields">
      <span className="ds-navigation__label-13sb">Anywhere</span>
      <PillDivider />
      <span className="ds-navigation__label-13sb">Any week</span>
      <PillDivider />
      <span className="ds-navigation__value-13r">Add guests</span>
    </span>
  );
}

export interface NavigationProps {
  /** Figma property "Type" — 변형 구조/크기를 선택한다 (Q-03). */
  type?: "main" | "stays" | "expanded";
  /** 검색 필(접힌 필 또는 expanded 4개 섹션) 클릭 — 27:9260 / 235:2430 / 234:4346…4342. */
  onSearchClick?: () => void;
  /** 분홍 검색 원 클릭(필 버튼과 sibling) — I27:9260;27:9207 / 235:2436 / 234:4356. */
  onSearchIconClick?: () => void;
  /** "Become a Host" 클릭 — I8:194;8:187 (main만). */
  onBecomeHostClick?: () => void;
  /** globe 아이콘 클릭 — I8:194;6:807 (main만). */
  onGlobeClick?: () => void;
  /** 햄버거+아바타 계정 메뉴 클릭 — I8:194;6:802 (main만). 클릭마다 호출되고 메뉴를 토글한다(Q-04). */
  onAccountClick?: () => void;
  /** 계정 메뉴 항목 선택 — AccountMenu onSelect 전달(main만). 선택 후 메뉴는 닫히고 포커스는 아바타 버튼으로 돌아온다. */
  onAccountMenuItemSelect?: (itemId: AccountMenuItemId) => void;
  className?: string;
}

export function Navigation({
  type = "main",
  onSearchClick,
  onSearchIconClick,
  onBecomeHostClick,
  onGlobeClick,
  onAccountClick,
  onAccountMenuItemSelect,
  className,
}: NavigationProps) {
  const classes = ["ds-navigation", `ds-navigation--${type}`, className].filter(Boolean).join(" ");

  // 계정 메뉴(main만): 열기/닫기·Escape·밖 클릭은 이 부품이 담당(AccountMenu 계획 §2, OverflowMenu 채택 패턴).
  const accountRef = useRef<HTMLDivElement | null>(null);
  const accountButtonRef = useRef<HTMLButtonElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onDown = (event: MouseEvent) => {
      if (!accountRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [menuOpen]);

  const focusMenuItem = (which: "first" | "last") => {
    // 렌더 직후에 포커스를 줘야 한다(OverflowMenu 선례).
    window.requestAnimationFrame(() => {
      const items = accountRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]');
      if (!items?.length) return;
      (which === "first" ? items[0] : items[items.length - 1])?.focus();
    });
  };

  const onAccountKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    // Escape 는 버튼·메뉴 항목 어디서든 닫고 포커스를 버튼으로 복귀시킨다.
    if (event.key === "Escape") {
      if (menuOpen) {
        event.preventDefault();
        setMenuOpen(false);
        accountButtonRef.current?.focus();
      }
      return;
    }
    // 열기 단축키는 아바타 버튼에 포커스가 있을 때만 — 메뉴 안 화살표는 AccountMenu roving 이 담당.
    if (event.target !== accountButtonRef.current) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setMenuOpen(true);
      focusMenuItem("first");
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setMenuOpen(true);
      focusMenuItem("last");
    }
  };

  const handleAccountMenuSelect = (itemId: AccountMenuItemId) => {
    setMenuOpen(false);
    accountButtonRef.current?.focus();
    onAccountMenuItemSelect?.(itemId);
  };

  const searchIconButton = (
    <button
      type="button"
      className="ds-navigation__search-button"
      aria-label="Search"
      onClick={onSearchIconClick}
    >
      {type === "expanded" ? <Search48 /> : <Search32 />}
    </button>
  );

  if (type === "stays") {
    return (
      <div data-testid="ds-navigation" className={classes}>
        <button type="button" className="ds-navigation__pill-button" onClick={onSearchClick}>
          <CollapsedFields />
        </button>
        {searchIconButton}
      </div>
    );
  }

  if (type === "expanded") {
    return (
      <div data-testid="ds-navigation" className={classes}>
        <button type="button" className="ds-navigation__sections-button" onClick={onSearchClick}>
          <span className="ds-navigation__section ds-navigation__section--wide">
            <span className="ds-navigation__section-title">Where</span>
            <span className="ds-navigation__section-value">Search destinations</span>
          </span>
          <ExpandedDivider />
          <span className="ds-navigation__section">
            <span className="ds-navigation__section-title">Check-in</span>
            <span className="ds-navigation__section-value">Add dates</span>
          </span>
          <ExpandedDivider />
          <span className="ds-navigation__section">
            <span className="ds-navigation__section-title">Check-out</span>
            <span className="ds-navigation__section-value">Add dates</span>
          </span>
          <ExpandedDivider />
          <span className="ds-navigation__section ds-navigation__section--wide">
            <span className="ds-navigation__section-title">Who</span>
            <span className="ds-navigation__section-value">Add guests</span>
          </span>
        </button>
        {searchIconButton}
      </div>
    );
  }

  return (
    <div data-testid="ds-navigation" className={classes}>
      <img className="ds-navigation__logo" src={logoUrl} width={102} height={32} alt="Airbnb" />
      <div className="ds-navigation__pill">
        <button type="button" className="ds-navigation__pill-button" onClick={onSearchClick}>
          <CollapsedFields />
        </button>
        {searchIconButton}
      </div>
      <div className="ds-navigation__login">
        <button type="button" className="ds-navigation__host-button" onClick={onBecomeHostClick}>
          Become a Host
        </button>
        <button type="button" className="ds-navigation__globe-button" aria-label="Globe" onClick={onGlobeClick}>
          <GlobeIcon />
        </button>
        <div className="ds-navigation__account" ref={accountRef} onKeyDown={onAccountKeyDown}>
          <button
            type="button"
            ref={accountButtonRef}
            className="ds-navigation__account-button"
            aria-label="Account menu"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((open) => !open);
              onAccountClick?.();
            }}
          >
            <span className="ds-navigation__hamburger">
              <HamburgerIcon />
            </span>
            <AvatarArt />
          </button>
          {menuOpen && (
            <div className="ds-navigation__account-menu">
              <AccountMenu onSelect={handleAccountMenuSelect} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
