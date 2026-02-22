<script setup lang="ts">
import CircularAvatar from '../components/CircularAvatar.vue'

const colors = ['red', 'blue', 'green', 'yellow', 'gray'] as const
</script>

<template>
  <div class="preview-page">
    <h1 class="page-title">Component Preview</h1>
    
    <section class="component-section">
      <h2 class="section-subtitle">CircularAvatar</h2>
      <div class="avatar-examples">
        <div v-for="color in colors" :key="color" class="avatar-item">
          <CircularAvatar :initial="color.charAt(0)" :bgColor="color" />
          <p>{{ color }}</p>
        </div>
      </div>
    </section>

    <div class="back-home">
      <NuxtLink to="/" class="btn">Back to Home</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.preview-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

.page-title {
  text-align: center;
  margin-bottom: 2rem;
}

.component-section {
  background: var(--component-bg-color);
  padding: 2rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.section-subtitle {
  margin-top: 0;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding-bottom: 0.5rem;
}

.avatar-examples {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  justify-content: center;
}

.avatar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.avatar-item p {
  margin: 0;
  font-size: 0.8rem;
  text-transform: capitalize;
  color: var(--text-color-secondary);
}

.back-home {
  text-align: center;
  margin-top: 2rem;
}
</style>
