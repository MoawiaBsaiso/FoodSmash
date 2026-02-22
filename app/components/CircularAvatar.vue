<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  initial: string
  bgColor: 'red' | 'blue' | 'green' | 'yellow' | 'gray'
}

const props = defineProps<Props>()

const bgClass = computed(() => `bg-${props.bgColor}`)
</script>

<template>
  <div class="circular-avatar is-circular" :class="bgClass">
    <span class="avatar-initial">{{ initial.charAt(0).toUpperCase() }}</span>
  </div>
</template>

<style scoped>
.circular-avatar {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: white;
  font-family: 'Poppins', sans-serif;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.is-circular {
  border-radius: 50%;
}

.bg-red {
  background-color: #e53935;
}

.bg-blue {
  background-color: #1e88e5;
}

.bg-green {
  background-color: #43a047;
}

.bg-yellow {
  background-color: #fbc02d;
  color: #333; /* Yellow needs darker text for contrast */
}

.bg-gray {
  background-color: #757575;
}

.avatar-initial {
  line-height: 1;
}
</style>
