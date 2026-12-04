<script setup lang="ts">
type TokenResponse = { data: { accessToken: string } };

const route = useRoute();
const email = ref("");
const password = ref("");
const showPassword = ref(false);
const busy = ref(false);
const errorMessage = ref("");
const { accessToken } = useAuth();
const checkingSession = ref(true);

useHead({ title: "Iniciar sesión | LabTrack" });

// La cookie HttpOnly permite recuperar la sesión sin pedir otra vez la contraseña.
async function refreshSession() {
  try {
    const response = await $fetch<TokenResponse>("/api/auth/refresh-token", {
      method: "POST",
    });
    accessToken.value = response.data.accessToken;
  } catch {
    accessToken.value = null;
  }
}

onMounted(async () => {
  if (!accessToken.value) {
    await refreshSession();
  }
  checkingSession.value = false;
});

async function signIn() {
  if (busy.value) {
    return;
  }
  busy.value = true;
  errorMessage.value = "";

  try {
    const response = await $fetch<TokenResponse>("/api/auth/login", {
      method: "POST",
      body: { email: email.value.trim(), password: password.value },
    });
    accessToken.value = response.data.accessToken;
    await navigateTo("/catalogo");
    password.value = "";
    showPassword.value = false;
  } catch (error) {
    const status = (error as { statusCode?: number }).statusCode;
    errorMessage.value =
      status === 401
        ? "El correo o la contraseña son incorrectos."
        : "No se pudo iniciar sesión. Intenta de nuevo.";
  } finally {
    busy.value = false;
  }
}

async function signOut() {
  if (!accessToken.value || busy.value) {
    return;
  }
  busy.value = true;
  errorMessage.value = "";

  try {
    await $fetch("/api/auth/logout", {
      method: "POST",
      headers: { Authorization: `Bearer ${accessToken.value}` },
    });
    accessToken.value = null;
  } catch {
    // Si el acceso caducó, recupera la sesión para poder volver a intentar el cierre.
    accessToken.value = null;
    await refreshSession();
    if (accessToken.value) {
      errorMessage.value = "No se pudo cerrar la sesión. Intenta de nuevo.";
    }
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <main class="auth-form-page">
    <span class="eyebrow form-eyebrow">BIENVENIDO A LABTRACK</span>
    <h1 id="titulo-login">Tu próxima idea<br />empieza aquí.</h1>
    <p class="auth-intro">
      Inicia sesión para acceder al equipo de tu laboratorio.
    </p>
    <p
      v-if="route.query.registro === 'completo'"
      role="status"
      class="notice success"
    >
      Cuenta creada. Ya puedes iniciar sesión.
    </p>
    <p v-if="checkingSession" role="status" class="notice">
      Comprobando sesión…
    </p>
    <div v-else-if="accessToken" class="session-card">
      <span class="session-check"><LabIcon name="check" /></span>
      <h2>Todo listo para continuar</h2>
      <p>
        Tu sesión está iniciada. Explora los equipos y consulta tus préstamos.
      </p>
      <NuxtLink to="/catalogo" class="primary-button"
        >Ir al catálogo <LabIcon name="arrow"
      /></NuxtLink>
      <button
        type="button"
        class="text-button"
        :disabled="busy"
        @click="signOut"
      >
        {{ busy ? "Cerrando sesión…" : "Cerrar sesión" }}
      </button>
    </div>
    <form v-else class="auth-form" @submit.prevent="signIn">
      <label for="correo">Correo electrónico</label>
      <input
        id="correo"
        v-model="email"
        name="email"
        type="email"
        autocomplete="username"
        required
        placeholder="tu.correo@universidad.edu"
      />
      <label for="contrasena">Contraseña</label>
      <div class="password-field">
        <input
          id="contrasena"
          v-model="password"
          name="password"
          :type="showPassword ? 'text' : 'password'"
          autocomplete="current-password"
          required
          placeholder="Escribe tu contraseña"
        />
        <button
          type="button"
          aria-controls="contrasena"
          @click="showPassword = !showPassword"
        >
          {{ showPassword ? "Ocultar" : "Mostrar"
          }}<span class="sr-only"> contraseña</span>
        </button>
      </div>
      <p v-if="errorMessage" role="alert" class="notice error">
        {{ errorMessage }}
      </p>
      <button type="submit" class="primary-button" :disabled="busy">
        {{ busy ? "Iniciando sesión…" : "Iniciar sesión"
        }}<LabIcon name="arrow" />
      </button>
    </form>
    <p v-if="!accessToken" class="auth-switch">
      ¿Primera vez aquí? <NuxtLink to="/registro">Crea tu cuenta</NuxtLink>
    </p>
    <div class="auth-security">
      <LabIcon name="shield" /><span
        >Tu equipo, tus proyectos y tu progreso.<br />Todo en un mismo
        lugar.</span
      >
    </div>
  </main>
</template>
