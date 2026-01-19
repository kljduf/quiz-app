
<script setup>
import { computed } from 'vue';

const props = defineProps({
  questions: {
    type: Array,
    required: true
  },
  currentId: {
    type: Number,
    required: true
  }
});

const emit = defineEmits(['jump', 'close']);

// Group by type
const groupedQuestions = computed(() => {
  const groups = {
    'single': { label: '单选题', items: [] },
    'multiple': { label: '多选题', items: [] },
    'judge': { label: '判断题', items: [] }
  };
  
  props.questions.forEach((q, index) => {
    if (groups[q.type]) {
      groups[q.type].items.push({ 
        ...q, 
        originalIndex: index 
      });
    }
  });
  
  return groups;
});
</script>

<template>
  <div class="overview-overlay">
    <div class="overview-container card">
      <div class="overview-header">
        <h2>题库总览</h2>
        <button class="btn btn-outline" @click="emit('close')">关闭</button>
      </div>
      
      <div class="overview-content">
        <div v-for="(group, key) in groupedQuestions" :key="key" class="group-section">
          <h3 v-if="group.items.length > 0">{{ group.label }}</h3>
          <div class="grid">
            <button 
              v-for="item in group.items" 
              :key="item.id"
              class="grid-item"
              :class="{ 'active': item.originalIndex === currentId }"
              @click="emit('jump', item.originalIndex)"
            >
              {{ item.id }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.overview-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.overview-container {
  width: 100%;
  max-width: 800px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  padding: 0;
  overflow: hidden;
  background: var(--color-bg);
}

.overview-header {
  padding: 1.5rem;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.overview-content {
  padding: 1.5rem;
  overflow-y: auto;
}

.group-section {
  margin-bottom: 2rem;
}

h3 {
  margin-bottom: 1rem;
  font-size: 1rem;
  color: var(--color-secondary);
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 0.5rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(3rem, 1fr));
  gap: 0.5rem;
}

.grid-item {
  width: 100%;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: var(--color-bg);
  color: var(--color-text);
  font-size: 0.9rem;
  transition: all 0.1s;
}

.grid-item:hover {
  background: var(--color-hover);
}

.grid-item.active {
  background: var(--color-primary);
  color: var(--color-primary-fg);
  border-color: var(--color-primary);
}
</style>
