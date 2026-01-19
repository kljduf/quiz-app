
<script setup>
const emit = defineEmits(['start-quiz']);
</script>

<template>
  <div class="container home-view">
    <div class="content">
        <h1>创新创业基础习题库</h1>
        <p class="subtitle">选择模式开始练习</p>
        
        <div class="mode-cards">
        <div class="mode-card" @click="emit('start-quiz', 'test')">
            <h3>自测模式</h3>
            <p>答题后查看每题的答案与解析</p>
        </div>
        
        <div class="mode-card" @click="emit('start-quiz', 'view')">
            <h3>速看模式</h3>
            <p>直接查看所有题目、答案与解析</p>
        </div>
        </div>
    </div>
  </div>
</template>

<style scoped>
.home-view {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 80vh;
}

.content {
    width: 100%;
    text-align: center;
}

h1 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  color: var(--color-text);
}

.subtitle {
  color: var(--color-secondary);
  margin-bottom: 3rem;
  font-size: 1rem;
}

.mode-cards {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .mode-cards {
    grid-template-columns: 1fr 1fr;
  }
}

.mode-card {
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  padding: 2rem;
  border-radius: var(--radius);
  cursor: pointer;
  transition: all var(--transition-speed) ease;
  text-align: left;
}

.mode-card:hover {
  background: var(--color-hover);
  border-color: var(--color-text);
}

h3 {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  color: var(--color-text);
}

p {
  color: var(--color-secondary);
  font-size: 0.9rem;
}
</style>
