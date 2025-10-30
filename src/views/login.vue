<template>
  <div class="contenedorLogin">
    <div class="login">
      <h1>Bienvenido</h1>
      <h2>Inicie sesión para continuar</h2>

      <div class="formulario">
        <h2>Selecciona tú rol</h2>
        <q-select outlined 
        v-model="rol" 
        :options="['Administrador', 'Rector', 'Coordinador', 'Acudiente','Estudiante',, 'Profesor', ]" 
        label="Opciones" 
        class="input"/>

        <h2>Correo electrónico</h2>
        <q-input outlined 
        v-model="correo" 
        label="usuario@gmail.com" 
        class="input"/>

        <h2>Contraseña</h2>
        <q-input outlined
        v-model="contrasena" 
        type="password" 
        label="Ingrese su contraseña" 
        class="input"/>

        <h2>Año</h2> 
        <q-select outlined 
        v-model="anio" 
        :options="['2023', '2024', '2025']" 
        label="Seleccione el año" 
        class="input"/>

        <a href="#" class="recuperar">Recuperar Contraseña</a>

        <BaseButton
        color="primary"
        label="Iniciar Sesión"
        @click="handleLogin"
         style="width: 100%; border-radius: 5px; margin-top: 15px; margin-bottom: 15px;"
      />

        <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../store/authStore";
import BaseButton from "../components/BaseButton.vue";
const router = useRouter();
const auth = useAuthStore();

const correo = ref("");
const contrasena = ref("");
const rol = ref("");
const anio = ref("");
const errorMsg = ref("");



/*const handleLogin = async () => {
  if (!email.value || !password.value || !role.value || !year.value) {
    errorMsg.value = "Todos los campos son obligatorios";
    return;
  }

  try {
    await auth.login(email.value, password.value);
    router.push("/dashboard");
  } catch (err) {
    errorMsg.value = err.message;
  }
};*/


const handleLogin = async () => {
  if (!correo.value || !contrasena.value || !rol.value || !anio.value) {
    errorMsg.value = "Todos los campos son obligatorios";
    return;
  }
  
  errorMsg.value = ""; 

  try {
    const response = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { 
          "Content-Type": "application/json" 
      },
      body: JSON.stringify({
        correo: correo.value,
        contraseña: contrasena.value,
        rol: rol.value,
        año: anio.value, 
      }),
    });

    const data = await response.json(); 

    if (response.ok) { 
      router.push("/dashboard"); 
    } else { 
      errorMsg.value = data.message || "Error desconocido al iniciar sesión.";
    }
  } catch (err) {
    errorMsg.value = "Error de conexión. Asegúrate que el servidor esté encendido.";
  }
};
</script>


<style scoped>
* {
  font-family: 'Inter', sans-serif;
  margin: 0;
}

.contenedorLogin {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color:#E5E7EB;
  height: auto;
}

.login {
  margin-top: 30px;
  width: 400px;
  height: auto;
  background: white;
  border-radius: 10px;
  border: 2px solid #3b82f6;
  text-align: center;
  box-shadow: 1px 1px 1px 0px #3b82f6;
  margin-bottom: 30px;

}

.login h1 {
  font-size: 42px;
  color: #1e1e1e;
  margin-top: 20px;
  line-height: 30px;
}

.login h2 {
  font-size: 16px;
  color: #6b7280;
  margin: 0px;
  line-height: 40px;
}

.formulario {
  width: 330px;
  margin: 0 auto;
  text-align: left;
}

.formulario h2 {
  color: #1e1e1e;
  font-size: 15px;
  margin: 0px 0 0px 0;
}

.input {
  width: 100%;
}
.recuperar {
  display: block;
  text-align: center;
  margin-top: 15px;
  font-size: 14px;
  color: #2563eb;
  text-decoration: none;
  text-align: right;
}

.error-msg {
  color: red;
  text-align: center;
  margin-top: 0.8rem;
}

</style>
