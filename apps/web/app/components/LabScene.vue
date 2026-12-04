<template>
  <div class="lab-scene" aria-hidden="true">
    <div class="scene-orbit orbit-one"></div>
    <div class="scene-orbit orbit-two"></div>
    <div class="scene-label">
      <span class="live-dot"></span> EL CONOCIMIENTO EN MOVIMIENTO
    </div>
    <svg class="scene-instrument" viewBox="0 0 420 350" fill="none">
      <defs>
        <linearGradient
          id="liquid"
          x1="100"
          y1="170"
          x2="300"
          y2="320"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#6ee7c0" />
          <stop offset="1" stop-color="#0e9b9d" />
        </linearGradient>
        <linearGradient
          id="glass"
          x1="130"
          y1="50"
          x2="280"
          y2="310"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="white" stop-opacity=".25" />
          <stop offset="1" stop-color="white" stop-opacity=".03" />
        </linearGradient>
      </defs>
      <ellipse cx="210" cy="315" rx="138" ry="16" fill="#001f32" opacity=".4" />
      <path
        d="M175 50h70M184 50v90l-76 129c-13 23 0 40 26 40h152c26 0 39-17 26-40l-76-129V50"
        fill="url(#glass)"
        stroke="#c6f7f0"
        stroke-width="3"
      />
      <path
        d="M150 210c35-18 76 16 120-2l38 65c9 17 0 29-21 29H134c-21 0-30-12-21-29z"
        fill="url(#liquid)"
      />
      <path
        d="M172 166l-47 88M197 64v62"
        stroke="white"
        stroke-opacity=".4"
        stroke-width="5"
        stroke-linecap="round"
      />
      <path
        d="M240 174h15M249 190h15M260 225h14M269 245h14M278 265h13"
        stroke="#e4fffa"
        stroke-width="2"
      />
      <circle cx="187" cy="259" r="12" fill="#d8fff0" opacity=".35" />
      <circle cx="230" cy="276" r="7" fill="#d8fff0" opacity=".5" />
      <circle cx="210" cy="224" r="5" fill="#d8fff0" opacity=".65" />
      <circle cx="208" cy="174" r="6" stroke="#9cecd5" stroke-width="2" />
      <circle cx="219" cy="112" r="4" fill="#9cecd5" opacity=".8" />
      <path
        d="M77 106h22M88 95v22M317 173h18M326 164v18"
        stroke="#77dcc8"
        stroke-width="2"
      />
      <circle cx="304" cy="75" r="5" stroke="#7bded1" stroke-width="2" />
    </svg>
    <div class="scene-note note-one">
      <LabIcon name="shield" />
      <div>Todo en su lugar<small>Control y trazabilidad</small></div>
    </div>
    <div class="scene-note note-two">
      <LabIcon name="loans" />
      <div>
        Conecta con tu laboratorio<small>Solicita · utiliza · devuelve</small>
      </div>
    </div>
    <span class="scene-coordinate">LAB / 01 — EQUIPAMIENTO UNIVERSITARIO</span>
  </div>
</template>
