<script setup lang="ts">
const route = useRoute();
const authPage = computed(() =>
  ["/", "/login", "/registro"].includes(route.path),
);
const { sessionUser } = useAuth();
const roleLabel = computed(
  () =>
    ({
      manager: "Encargado de laboratorio",
      admin: "Administración",
      student: "Estudiante",
    })[sessionUser.value?.role || "student"],
);
</script>

<template>
  <div v-if="authPage" class="auth-layout">
    <section class="auth-story">
      <NuxtLink to="/login" class="brand"
        ><span class="brand-mark"><LabIcon /></span
        ><span>LabTrack<span class="brand-period">.</span></span></NuxtLink
      >
      <div class="story-copy">
        <span class="eyebrow">TU LABORATORIO, CONECTADO</span>
        <h2>
          Las grandes ideas<br />empiezan con las<br /><em
            >herramientas correctas.</em
          >
        </h2>
        <p>
          Encuentra el equipo que necesitas y dedica más tiempo a descubrir,
          crear y experimentar.
        </p>
      </div>
      <LabScene />
      <footer class="story-footer">
        <span>Un espacio para aprender y experimentar.</span
        ><span>LabTrack © {{ new Date().getFullYear() }}</span>
      </footer>
    </section>
    <div class="auth-content"><NuxtPage /></div>
  </div>
  <div v-else class="workspace-layout">
    <aside class="sidebar">
      <NuxtLink to="/catalogo" class="brand"
        ><span class="brand-mark"><LabIcon /></span
        ><span>LabTrack<span class="brand-period">.</span></span></NuxtLink
      >
      <span class="sidebar-caption">ESPACIO DE TRABAJO</span>
      <nav aria-label="Navegación principal" class="side-nav">
        <NuxtLink to="/catalogo"
          ><LabIcon name="grid" />Catálogo de equipos</NuxtLink
        >
        <NuxtLink to="/prestamos"
          ><LabIcon name="loans" />Préstamos e historial</NuxtLink
        >
      </nav>
      <div class="sidebar-message">
        <LabIcon name="flask" /><strong>Cuida lo que compartimos.</strong>
        <p>Devuelve tus equipos completos y en buen estado.</p>
      </div>
      <NuxtLink to="/login" class="sidebar-account" aria-label="Mi cuenta"
        ><span class="account-avatar"><LabIcon name="user" /></span
        ><span
          >Mi cuenta<small>{{ roleLabel }}</small></span
        ><span class="account-arrow">↗</span></NuxtLink
      >
    </aside>
    <div class="workspace-body">
      <header class="workspace-topbar">
        <span
          >Laboratorio universitario <span class="topbar-divider">/</span>
          <strong>{{
            route.path === "/catalogo" ? "Equipamiento" : "Gestión de préstamos"
          }}</strong></span
        ><span class="workspace-tag"
          ><span class="live-dot"></span> Espacio de laboratorio</span
        >
      </header>
      <NuxtPage />
      <footer class="workspace-footer">
        <span>LabTrack · Gestión de equipos universitarios</span
        ><span>Explora. Experimenta. Comparte.</span>
      </footer>
    </div>
  </div>
</template>
