<script setup lang="ts">
const name = ref("");
const email = ref("");
const password = ref("");
const confirmation = ref("");
const showPassword = ref(false);
const busy = ref(false);
const errorMessage = ref("");
useHead({ title: "Crear cuenta | LabTrack" });

async function register() {
  if (busy.value) {
    return;
  }
  errorMessage.value = "";
  if (password.value !== confirmation.value) {
    errorMessage.value = "Las contraseñas deben coincidir.";
    return;
  }
  busy.value = true;
  try {
    // El registro público no envía un rol: el servidor crea únicamente estudiantes.
    await $fetch("/api/auth/register", {
      method: "POST",
      body: {
        name: name.value.trim(),
        email: email.value.trim(),
        password: password.value,
      },
    });
    password.value = "";
    confirmation.value = "";
    await navigateTo("/login?registro=completo");
  } catch (error) {
    const code = (error as { data?: { error?: { code?: string } } }).data?.error
      ?.code;
    errorMessage.value =
      code === "EMAIL_ALREADY_EXISTS"
        ? "Este correo ya tiene una cuenta. Inicia sesión."
        : "No se pudo crear la cuenta. Revisa los datos e intenta de nuevo.";
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <main class="auth-form-page register-page">
    <NuxtLink to="/login" class="back-link"
      >← Volver al inicio de sesión</NuxtLink
    >
    <span class="eyebrow form-eyebrow">DA EL PRIMER PASO</span>
    <h1 id="register-title">Un laboratorio de<br />posibilidades.</h1>
    <p class="auth-intro">
      Crea tu cuenta de estudiante y comienza a explorar.
    </p>
    <form class="auth-form" @submit.prevent="register">
      <label for="register-name">Nombre completo</label>
      <input
        id="register-name"
        v-model="name"
        name="name"
        autocomplete="name"
        required
        :disabled="busy"
        placeholder="¿Cómo te llamas?"
      />
      <label for="register-email">Correo electrónico</label>
      <input
        id="register-email"
        v-model="email"
        name="email"
        type="email"
        autocomplete="username"
        required
        :disabled="busy"
        placeholder="tu.correo@universidad.edu"
      />
      <label for="register-password">Contraseña</label>
      <input
        id="register-password"
        v-model="password"
        name="password"
        :type="showPassword ? 'text' : 'password'"
        autocomplete="new-password"
        minlength="8"
        required
        :disabled="busy"
        aria-describedby="password-help"
        placeholder="Crea una contraseña segura"
      />
      <p id="password-help" class="field-hint">Usa al menos 8 caracteres.</p>
      <label for="register-confirm">Confirmar contraseña</label>
      <input
        id="register-confirm"
        v-model="confirmation"
        name="confirmation"
        :type="showPassword ? 'text' : 'password'"
        autocomplete="new-password"
        minlength="8"
        required
        :disabled="busy"
        placeholder="Repite tu contraseña"
      />
      <button
        type="button"
        class="text-button password-toggle"
        @click="showPassword = !showPassword"
      >
        {{ showPassword ? "Ocultar contraseñas" : "Mostrar contraseñas" }}
      </button>
      <p v-if="errorMessage" role="alert" class="notice error">
        {{ errorMessage }}
      </p>
      <button
        type="submit"
        class="primary-button"
        :disabled="busy || !name.trim()"
      >
        {{ busy ? "Creando cuenta…" : "Crear cuenta" }}<LabIcon name="arrow" />
      </button>
    </form>
    <p class="auth-switch">
      ¿Ya tienes una cuenta? <NuxtLink to="/login">Inicia sesión</NuxtLink>
    </p>
  </main>
</template>
