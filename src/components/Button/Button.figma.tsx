/* @ds-generated 23907164d9c70b74 — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Button (0:4856)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
// 승인된 Button 계획(revision 2)의 Figma 세트 3개로 앵커를 갱신함 — ds:gen이 아직
// 샘플 노드(0:4856)로 생성해서, 승인 세트 기준으로 수동 유지(G11). variant prop은
// State/Size/Icon만 Figma 사실로 확인됨; Label 텍스트 prop은 근거가 없어 예시文案 고정.
import figma from "@figma/code-connect";
import { Button } from "./Button";

// Primary Buttons — 238:2153 (Icon=Off만 존재)
figma.connect(
  Button,
  "https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=238-2153&m=dev",
  {
    props: {
      size: figma.enum("Size", {
        "Full Width": "l",
        "Small": "s",
      }),
      isLoading: figma.enum("State", {
        "Loading": true,
      }),
      disabled: figma.enum("State", {
        "Disabled": true,
      }),
    },
    example: ({ size, isLoading, disabled }) => (
      <Button variant="primary" size={size} isLoading={isLoading} disabled={disabled}>
        Button
      </Button>
    ),
  },
);

// Secondary Buttons — 238:2188 (Icon=On: camera, hasIcon 매핑)
figma.connect(
  Button,
  "https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=238-2188&m=dev",
  {
    props: {
      size: figma.enum("Size", {
        "Full Width": "l",
        "Small": "s",
      }),
      hasIcon: figma.boolean("Icon"),
      isLoading: figma.enum("State", {
        "Loading": true,
      }),
      disabled: figma.enum("State", {
        "Disabled": true,
      }),
    },
    example: ({ size, hasIcon, isLoading, disabled }) => (
      <Button variant="secondary" size={size} hasIcon={hasIcon} isLoading={isLoading} disabled={disabled}>
        Button
      </Button>
    ),
  },
);

// Tertiary Buttons — 238:2256 (Icon=On은 범위 제외 — 계획 Q-07)
figma.connect(
  Button,
  "https://www.figma.com/design/FtOv31ShHb3KoebpZOd56N/Airbnb-UI-Kit--Community-?node-id=238-2256&m=dev",
  {
    props: {
      size: figma.enum("Size", {
        "Full Width": "l",
        "Small": "s",
      }),
      isLoading: figma.enum("State", {
        "Loading": true,
      }),
      disabled: figma.enum("State", {
        "Disabled": true,
      }),
    },
    example: ({ size, isLoading, disabled }) => (
      <Button variant="tertiary" size={size} isLoading={isLoading} disabled={disabled}>
        Button
      </Button>
    ),
  },
);
