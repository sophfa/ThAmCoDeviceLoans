<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { fetchCatalogue, type Product } from "../services/CatalogueService";
import SearchBar from "../components/SearchBar.vue";

const products = ref<Product[]>([]);
const searchTerm = ref("");
const loading = ref(true);
const error = ref<string | null>(null);

onMounted(async () => {
  try {
    const data = await fetchCatalogue();
    products.value = data;
  } catch (e: any) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
});

const filteredProducts = computed(() =>
  products.value.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      p.description?.toLowerCase().includes(searchTerm.value.toLowerCase())
  )
);
</script>

<template>
  <section class="catalogue">
    <h1>Device Catalogue</h1>
    <SearchBar @search="searchTerm = $event" />
    <p v-if="loading">Loading...</p>
    <p v-if="error">{{ error }}</p>

    <div class="grid" v-if="!loading && !error">
      <div v-for="p in filteredProducts" :key="p.id" class="card">
        <h2>{{ p.name }}</h2>
        <p><strong>Category:</strong> {{ p.category }}</p>
        <p><strong>Price:</strong> £{{ p.price }}</p>
        <p>
          <strong>Status:</strong> {{ p.inStock ? "Available" : "Loaned Out" }}
        </p>
        <p v-if="p.description">{{ p.description }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.catalogue {
  padding: 2rem;
  text-align: center;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}
.card {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid #ccc;
}
</style>
