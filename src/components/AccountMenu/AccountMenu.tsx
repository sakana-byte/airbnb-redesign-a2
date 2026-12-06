import { Fragment, useRef } from "react";
import type { KeyboardEvent } from "react";
import "./AccountMenu.css";

/* AccountMenu — Figma Airbnb UI Kit "Drop down / Open" 237:2184 (계획 docs/plans/components/AccountMenu.md rev1).
   패널은 열림 상태 그 자체다(유일 변형). 열기/닫기·Escape·밖 클릭은 여는 쪽(Navigation)이 담당하고,
   이 부품은 menuitem 간 화살표 이동(WAI-ARIA menu 패턴, OverflowMenu 선례)만 처리한다.
   hover/active/disabled 시각은 Figma에 없어 넣지 않는다(§5). focus-visible 은 브라우저 기본만.
   Line 10 구분선은 원본 SVG(243×1, stroke #DDDDDD) 기하 그대로, 단색 currentColor → --color-border. */

export type AccountMenuItemId =
  | "sign-up"
  | "log-in"
  | "host-home"
  | "host-experience"
  | "help";

export interface AccountMenuProps {
  /** 항목 클릭 — Figma 텍스트 5개(237:2178~2182)의 고정 id로 1회 호출. */
  onSelect?: (itemId: AccountMenuItemId) => void;
  className?: string;
}

const MENU_ITEMS: ReadonlyArray<{ id: AccountMenuItemId; label: string; emphasized?: boolean }> = [
  { id: "sign-up", label: "Sign up", emphasized: true },
  { id: "log-in", label: "Log in" },
  { id: "host-home", label: "Host your home" },
  { id: "host-experience", label: "Host an experience" },
  { id: "help", label: "Help" },
];

const DIVIDER_BEFORE = 2; // Log in(66~107)과 Host your home(131~) 사이, top 107 (237:2183)

// Line 10 원본 그대로: <line y1="0.5" x2="243" y2="0.5" stroke="#DDDDDD"/> — stroke만 currentColor
function MenuDivider() {
  return (
    <div className="ds-account-menu__divider" aria-hidden="true">
      <svg width="243" height="1" viewBox="0 0 243 1" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <line y1="0.5" x2="243" y2="0.5" stroke="currentColor" />
      </svg>
    </div>
  );
}

export function AccountMenu({ onSelect, className }: AccountMenuProps) {
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const classes = ["ds-account-menu", className].filter(Boolean).join(" ");

  // roving focus: 화살표/Home/End로 항목 사이 이동(탭 순환 없음 — menuitem tabIndex=-1).
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const count = itemRefs.current.length;
    const index = itemRefs.current.findIndex((el) => el === document.activeElement);
    if (index < 0) return;
    let next = -1;
    if (event.key === "ArrowDown") next = (index + 1) % count;
    else if (event.key === "ArrowUp") next = (index - 1 + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    if (next >= 0) {
      event.preventDefault();
      itemRefs.current[next]?.focus();
    }
  };

  return (
    <div data-testid="ds-account-menu" role="menu" aria-label="Account" className={classes} onKeyDown={onKeyDown}>
      {MENU_ITEMS.map((item, index) => {
        const itemNode = (
          <button
            key={item.id}
            type="button"
            role="menuitem"
            tabIndex={-1}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            className={
              item.emphasized
                ? "ds-account-menu__item ds-account-menu__item--emphasized"
                : "ds-account-menu__item"
            }
            onClick={() => onSelect?.(item.id)}
          >
            {item.label}
          </button>
        );
        if (index !== DIVIDER_BEFORE) return itemNode;
        return (
          <Fragment key={item.id}>
            <MenuDivider />
            {itemNode}
          </Fragment>
        );
      })}
    </div>
  );
}
