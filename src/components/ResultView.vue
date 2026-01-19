
<script setup>
import { computed } from 'vue';

const props = defineProps({
  score: {
    type: Number,
    required: true
  },
  total: {
    type: Number,
    required: true
  }
});

const emit = defineEmits(['restart']);

const percentage = computed(() => Math.round((props.score / props.total) * 100));

const message = computed(() => {
  if (percentage.value >= 90) return '太棒了！';
  if (percentage.value >= 60) return '做得不错！';
  return '继续努力！';
});
</script>

<template>
  <div class="result-view container">
    <div class="card" style="text-align: center;">
        <h1>测试完成</h1>
        
        <div class="score-circle">
        <div class="score-number">{{ score }}</div>
        <div class="score-total">/ {{ total }}</div>
        </div>
        
        <div class="message">
        <h2>{{ message }}</h2>
        <p>正确率: {{ percentage }}%</p>
        </div>

        <button class="btn" @click="emit('restart')">返回首页</button>
    </div>
  </div>
</template>

<style scoped>
.result-view {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 80vh;
}

.score-circle {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  border: 4px solid var(--color-primary);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 2rem auto;
}

.score-number {
  font-size: 3rem;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1;
}

.score-total {
  font-size: 1rem;
  color: var(--color-secondary);
}

.message {
  margin-bottom: 3rem;
}

h2 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  color: var(--color-text);
}

p {
  color: var(--color-secondary);
}

h1 {
    color: var(--color-text);
}
</style>
