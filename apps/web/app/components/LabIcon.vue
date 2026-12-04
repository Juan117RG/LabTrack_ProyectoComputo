<script setup lang="ts">
withDefaults(defineProps<{ name?: string }>(), { name: "flask" });
const paths: Record<string, string> = {
  flask:
    "M9 3h6M10 3v6L4 19a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2L14 9V3M7 15h10M10 18h.01M14 17h.01",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  loans: "M4 7h15l-4-4M20 17H5l4 4M20 7v4M4 17v-4",
  history: "M3 11a9 9 0 1 1 2 7M3 4v7h7M12 7v5l3 2",
  user: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2a8 8 0 0 1 16 0v2",
  search: "M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14M15 15l6 6",
  arrow: "M4 12h16M14 6l6 6-6 6",
  check: "M5 12l4 4L19 6",
  plus: "M12 5v14M5 12h14",
  scope: "M9 3h5v7H9zM11 10v3M14 6h2a5 5 0 0 1 0 10M6 15h7M5 21h15M8 16v5",
  chip: "M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4",
  screen: "M3 4h18v13H3zM8 21h8M12 17v4M7 8h5M7 12h9",
  wave: "M3 3v18h18M5 13h3l2-7 4 13 2-7h4",
  shield: "M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM8 12l3 3 5-6",
};
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="paths[name] || paths.flask" />
  </svg>
</template>
