<script setup lang="ts">
type Equipo = {
  id: string | number;
  name: string;
  description: string | null;
  status: string;
};

const {
  public: { apiBase },
} = useRuntimeConfig();
const url = `${apiBase.replace(/\/+$/, "")}/api/equipment`;
const { restore, request, canManage } = useAuth();
const ready = ref(false);
useHead({ title: "Catálogo | LabTrack" });
onMounted(async () => {
  // Comprueba la sesión antes de pedir el catálogo protegido.
  try {
    if (!(await restore())) {
      await navigateTo("/login");
      return;
    }
    ready.value = true;
    await refresh();
  } catch {
    await navigateTo("/login");
  }
});
const { data, status, error, refresh } = await useAsyncData<{ data: Equipo[] }>(
  "equipment",
  () => request<{ data: Equipo[] }>(url),
  {
    server: false,
    immediate: false,
  },
);

const nombre = ref("");
const descripcion = ref("");
const guardando = ref(false);
const mensaje = ref("");
const errorGuardado = ref("");

const estados: Record<string, string> = {
  available: "Disponible",
  unavailable: "No disponible",
};

async function guardarEquipo() {
  const name = nombre.value.trim();
  if (!name || guardando.value || !data.value) {
    return;
  }

  guardando.value = true;
  mensaje.value = "";
  errorGuardado.value = "";

  try {
    // Agrega a la lista el equipo que confirma la API, con su identificador real.
    const { data: equipo } = await request<{ data: Equipo }>(url, {
      method: "POST",
      body: { name, description: descripcion.value.trim() || undefined },
    });
    data.value = { data: [...data.value.data, equipo] };
    nombre.value = "";
    descripcion.value = "";
    mensaje.value = "Equipo guardado.";
  } catch {
    errorGuardado.value = "No se pudo guardar el equipo. Intenta de nuevo.";
  } finally {
    guardando.value = false;
  }
}

const busqueda = ref("");
const filtroEstado = ref("");
const mostrarFormulario = ref(false);
const equipos = computed(() => data.value?.data || []);
const disponibles = computed(
  () => equipos.value.filter((equipo) => equipo.status === "available").length,
);
const filtrados = computed(() =>
  equipos.value.filter((equipo) => {
    const texto = [equipo.name, equipo.description || ""]
      .join(" ")
      .toLocaleLowerCase("es-MX");
    return (
      texto.includes(busqueda.value.trim().toLocaleLowerCase("es-MX")) &&
      (!filtroEstado.value || equipo.status === filtroEstado.value)
    );
  }),
);
function iconoEquipo(nombreEquipo: string) {
  const valor = nombreEquipo.toLowerCase();
  if (/micro|lente/.test(valor) && !/procesador/.test(valor)) {
    return "scope";
  }
  if (/placa|arduino|fpga|procesador|cable/.test(valor)) {
    return "chip";
  }
  if (/laptop|proyector|cámara|pantalla/.test(valor)) {
    return "screen";
  }
  if (/metro|scopio|fuente|generador/.test(valor)) {
    return "wave";
  }
  return "flask";
}
</script>
<template>
  <main class="catalog-page page-content">
    <header class="page-heading">
      <div>
        <span class="eyebrow">EXPLORA TU LABORATORIO</span>
        <h1>Herramientas para tus ideas<span>.</span></h1>
        <p>Encuentra el equipo ideal para tu próximo proyecto.</p>
      </div>
      <button
        v-if="canManage"
        type="button"
        class="primary-button"
        :aria-expanded="mostrarFormulario"
        @click="mostrarFormulario = !mostrarFormulario"
      >
        <LabIcon name="plus" />{{
          mostrarFormulario ? "Cerrar formulario" : "Registrar equipo"
        }}
      </button>
      <NuxtLink v-else to="/prestamos" class="secondary-button"
        >Mis préstamos <LabIcon name="arrow"
      /></NuxtLink>
    </header>
    <section class="catalog-hero">
      <div>
        <span class="hero-kicker"
          ><span class="live-dot"></span> ESPACIO PARA DESCUBRIR</span
        >
        <h2>De la curiosidad<br />al descubrimiento.</h2>
        <p>
          El siguiente gran experimento<br />comienza con el equipo correcto.
        </p>
        <span class="hero-footnote"
          >EQUIPAMIENTO · APRENDIZAJE · COLABORACIÓN</span
        >
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="hero-art-ring"></div>
        <LabIcon name="scope" /><span class="art-cross cross-one">+</span
        ><span class="art-cross cross-two">+</span
        ><span class="art-caption">INSTRUMENTOS PARA IR MÁS ALLÁ</span>
      </div>
    </section>
    <div class="catalog-stats" aria-label="Resumen del catálogo">
      <div>
        <span class="stat-icon"><LabIcon name="grid" /></span>
        <div>
          <strong>{{ ready && data ? equipos.length : "—" }}</strong
          ><span>Equipos en el catálogo</span>
        </div>
      </div>
      <div>
        <span class="stat-icon mint"><LabIcon name="check" /></span>
        <div>
          <strong>{{ ready && data ? disponibles : "—" }}</strong
          ><span>Disponibles para solicitar</span>
        </div>
      </div>
      <div>
        <span class="stat-icon amber"><LabIcon name="loans" /></span>
        <div>
          <strong>{{
            ready && data ? equipos.length - disponibles : "—"
          }}</strong
          ><span>No disponibles</span>
        </div>
      </div>
    </div>
    <form
      v-if="canManage && mostrarFormulario"
      class="equipment-form panel"
      @submit.prevent="guardarEquipo"
    >
      <div>
        <span class="eyebrow">AMPLÍA EL CATÁLOGO</span>
        <h2>Registrar un equipo</h2>
      </div>
      <label
        >Nombre<input
          v-model="nombre"
          maxlength="20"
          required
          placeholder="Ej. Microscopio"
      /></label>
      <label
        >Descripción (opcional)<textarea
          v-model="descripcion"
          maxlength="200"
          placeholder="Características, accesorios o información útil"
          rows="2"
        ></textarea>
      </label>
      <button
        type="submit"
        class="primary-button"
        :disabled="guardando || !data || !nombre.trim()"
      >
        {{ guardando ? "Guardando…" : "Guardar equipo" }}<LabIcon name="plus" />
      </button>
      <p v-if="mensaje" role="status" class="notice success">{{ mensaje }}</p>
      <p v-if="errorGuardado" role="alert" class="notice error">
        {{ errorGuardado }}
      </p>
    </form>
    <section class="equipment-section" aria-labelledby="equipment-heading">
      <div class="section-heading">
        <div>
          <h2 id="equipment-heading">Catálogo de equipos</h2>
          <p>Explora, encuentra y solicita.</p>
        </div>
        <span class="results-count" v-if="data"
          >{{ filtrados.length }}
          {{ filtrados.length === 1 ? "equipo" : "equipos" }}</span
        >
      </div>
      <div class="catalog-toolbar">
        <div class="search-box">
          <LabIcon name="search" /><input
            v-model="busqueda"
            type="search"
            aria-label="Buscar equipos"
            placeholder="Buscar por nombre o descripción…"
          />
        </div>
        <select v-model="filtroEstado" aria-label="Filtrar disponibilidad">
          <option value="">Todos los estados</option>
          <option value="available">Disponibles</option>
          <option value="unavailable">No disponibles</option>
        </select>
      </div>
      <p
        v-if="!ready || status === 'idle' || status === 'pending'"
        role="status"
        class="empty-state"
      >
        Preparando tu laboratorio…
      </p>
      <div v-else-if="error" class="empty-state">
        <p role="alert">No se pudo cargar el catálogo.</p>
        <button type="button" class="secondary-button" @click="refresh()">
          Reintentar
        </button>
      </div>
      <ul v-else-if="filtrados.length" class="equipment-grid">
        <li v-for="equipo in filtrados" :key="equipo.id" class="equipment-card">
          <div
            class="equipment-visual"
            :class="'visual-' + iconoEquipo(equipo.name)"
          >
            <span class="instrument-number"
              >LAB / {{ String(equipo.id).padStart(3, "0") }}</span
            ><LabIcon :name="iconoEquipo(equipo.name)" /><span
              class="instrument-detail"
              aria-hidden="true"
              >+</span
            >
          </div>
          <div class="equipment-card-body">
            <span
              class="status-badge"
              :class="
                equipo.status === 'available'
                  ? 'is-available'
                  : 'is-unavailable'
              "
              ><span></span>{{ estados[equipo.status] ?? equipo.status }}</span
            >
            <h3>{{ equipo.name }}</h3>
            <p>
              {{
                equipo.description ||
                "Equipo de laboratorio para tus prácticas y proyectos."
              }}
            </p>
            <NuxtLink
              v-if="!canManage && equipo.status === 'available'"
              :to="{ path: '/prestamos', query: { equipo: String(equipo.id) } }"
              class="card-action"
              >Solicitar préstamo <LabIcon name="arrow"
            /></NuxtLink>
            <span v-else class="card-footnote">{{
              equipo.status === "available"
                ? "Listo para un nuevo proyecto"
                : "Consulta otros equipos disponibles"
            }}</span>
          </div>
        </li>
      </ul>
      <div v-else class="empty-state">
        <LabIcon name="search" />
        <h3>
          {{
            equipos.length
              ? "No encontramos ese equipo"
              : "Tu catálogo está por comenzar"
          }}
        </h3>
        <p>
          {{
            equipos.length
              ? "Intenta con otro nombre o cambia el filtro."
              : "Los equipos registrados aparecerán aquí."
          }}
        </p>
        <button
          v-if="busqueda || filtroEstado"
          type="button"
          class="text-button"
          @click="
            busqueda = '';
            filtroEstado = '';
          "
        >
          Limpiar filtros
        </button>
      </div>
    </section>
  </main>
</template>
