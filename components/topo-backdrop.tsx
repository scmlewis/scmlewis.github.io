export function TopoBackdrop({
  className = "",
  variant = "hero",
}: {
  className?: string
  variant?: "hero" | "banner"
}) {
  if (variant === "banner") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 800 320"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className={`pointer-events-none select-none ${className}`}
      >
        <g stroke="currentColor" strokeWidth="1.1">
          <path d="M 320 -20 C 420 55, 510 30, 620 95 C 700 142, 760 115, 840 165" strokeOpacity="0.45" />
          <path d="M 270 -10 C 390 85, 495 55, 610 125 C 695 178, 755 155, 845 208" strokeOpacity="0.35" />
          <path d="M 220 15 C 355 120, 475 88, 595 162 C 685 218, 750 195, 845 252" strokeOpacity="0.28" />
          <path d="M 180 50 C 325 160, 455 130, 580 205 C 675 262, 745 242, 840 298" strokeOpacity="0.22" />
          <path d="M 430 10 C 510 50, 575 40, 665 88 C 725 120, 775 102, 835 132" strokeOpacity="0.55" />
          <path d="M 520 -10 C 585 26, 650 22, 725 60 C 770 82, 805 76, 840 94" strokeOpacity="0.4" />
        </g>
        <g fill="currentColor" fillOpacity="0.5">
          <circle cx="620" cy="95" r="2.5" />
          <circle cx="595" cy="162" r="2" />
          <circle cx="725" cy="60" r="2" />
        </g>
      </svg>
    )
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 620"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Left Peak / HK Island topographic ridge contours */}
      <g stroke="currentColor" strokeWidth="1.1">
        <path
          d="M -80 430 C 40 365, 130 390, 245 320 C 350 256, 420 285, 535 215 C 640 152, 730 182, 860 112 C 975 50, 1085 88, 1210 24 C 1310 -25, 1400 10, 1520 -30"
          strokeOpacity="0.5"
        />
        <path
          d="M -80 475 C 55 405, 150 435, 275 360 C 385 294, 455 325, 575 252 C 685 186, 780 218, 910 146 C 1030 80, 1135 120, 1265 54 C 1365 4, 1445 38, 1520 8"
          strokeOpacity="0.4"
        />
        <path
          d="M -80 520 C 70 448, 170 480, 305 402 C 420 336, 495 368, 620 294 C 735 225, 830 258, 965 184 C 1085 118, 1190 158, 1320 92 C 1415 44, 1475 72, 1520 52"
          strokeOpacity="0.32"
        />
        <path
          d="M -80 568 C 85 494, 195 528, 335 448 C 455 380, 535 415, 665 338 C 785 268, 885 302, 1020 226 C 1140 158, 1245 198, 1375 132 C 1445 96, 1490 112, 1520 98"
          strokeOpacity="0.24"
        />
        <path
          d="M -80 618 C 100 542, 220 578, 370 496 C 495 426, 580 462, 715 386 C 835 316, 940 350, 1075 272 C 1195 204, 1300 244, 1430 176 L 1520 142"
          strokeOpacity="0.18"
        />
      </g>

      {/* Closed elevation rings (Victoria Peak & Lion Rock silhouettes) */}
      <g stroke="currentColor" strokeWidth="1">
        <path
          d="M 110 170 C 165 118, 285 104, 340 152 C 392 198, 345 264, 255 272 C 168 280, 58 220, 110 170 Z"
          strokeOpacity="0.38"
        />
        <path
          d="M 155 178 C 192 145, 272 138, 306 168 C 338 196, 306 238, 248 242 C 190 246, 120 210, 155 178 Z"
          strokeOpacity="0.28"
        />
        <path
          d="M 1030 290 C 1110 232, 1255 224, 1320 282 C 1380 336, 1330 412, 1220 422 C 1112 432, 955 344, 1030 290 Z"
          strokeOpacity="0.34"
        />
        <path
          d="M 1085 304 C 1140 264, 1238 258, 1280 296 C 1320 332, 1286 382, 1212 388 C 1138 394, 1032 342, 1085 304 Z"
          strokeOpacity="0.24"
        />
      </g>

      {/* Subtle survey elevation markers */}
      <g fill="currentColor" fillOpacity="0.45">
        <circle cx="245" cy="320" r="2.5" />
        <circle cx="535" cy="215" r="2.5" />
        <circle cx="860" cy="112" r="2.5" />
        <circle cx="1210" cy="24" r="2" />
        <circle cx="1196" cy="324" r="2.5" />
      </g>
    </svg>
  )
}
