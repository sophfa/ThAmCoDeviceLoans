<template>
  <nav class="navbar">
    <div class="brand">ThAmCo Device Loans</div>

    <ul class="nav-links">
      <li><router-link to="/">Home</router-link></li>
      <li><router-link to="/catalogue">Catalogue</router-link></li>

      <template v-if="loggedIn">
        <li><router-link to="/reservations">Reservations</router-link></li>
        <li><router-link to="/favourites">Favourites</router-link></li>
      </template>
    </ul>

    <div class="profile">
      <template v-if="loggedIn">
        <router-link to="/profile">
          <i class="fas fa-user-circle"></i> {{ user?.username || "Profile" }}
        </router-link>
        <button @click="logout" class="logout">Logout</button>
      </template>

      <template v-else>
        <router-link to="/login" class="auth-btn">Login</router-link>
        <router-link to="/signup" class="auth-btn">Sign Up</router-link>
      </template>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { useAuth } from "../composables/useAuth";
const { user, loggedIn, logout } = useAuth();
</script>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #1e293b;
  color: white;
  padding: 1rem 2rem;
}
.nav-links {
  list-style: none;
  display: flex;
  gap: 1rem;
}
.nav-links a {
  color: white;
  text-decoration: none;
}
.auth-btn,
.logout {
  background: #64748b;
  border: none;
  padding: 0.4rem 0.8rem;
  border-radius: 4px;
  color: white;
  margin-left: 0.5rem;
  cursor: pointer;
}
.brand {
  font-weight: bold;
  font-size: 1.4rem;
}
.profile {
  display: flex;
  align-items: center;
}
</style>
