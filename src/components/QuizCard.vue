
<script setup>
import { computed, ref, watch } from 'vue';

const props = defineProps({
  question: {
    type: Object,
    required: true
  },
  mode: {
    type: String, // 'test' | 'view'
    required: true
  },
  questionIndex: {
    type: Number,
    required: true
  },
  totalQuestions: {
    type: Number,
    required: true
  }
});

const emit = defineEmits(['next', 'prev', 'answer-submitted']);

const selected = ref([]);
const isSubmitted = ref(false);

// Reset state when question changes
watch(() => props.question, () => {
  selected.value = [];
  isSubmitted.value = false;
  if (props.mode === 'view') {
    isSubmitted.value = true;
  }
}, { immediate: true });

const isCorrect = computed(() => {
  if (!props.question) return false;
  const correctAns = props.question.answer;
  
  if (props.question.type === 'multiple') {
    const sortedSelected = [...selected.value].sort().join('');
    const sortedCorrect = correctAns.split('').sort().join('');
    return sortedSelected === sortedCorrect;
  } else if (props.question.type === 'judge') {
     return selected.value[0] === correctAns;
  } else {
     if (selected.value.length === 0) return false;
     const selectedIndex = selected.value[0];
     const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
     const selectedLetter = letters[selectedIndex];
     return selectedLetter === correctAns;
  }
});

function toggleOption(index) {
  if (isSubmitted.value && props.mode === 'test') return;
  if (props.mode === 'view') return;

  if (props.question.type === 'multiple') {
    const i = selected.value.indexOf(index);
    if (i === -1) selected.value.push(index);
    else selected.value.splice(i, 1);
  } else {
    selected.value = [index];
  }
}

function submit() {
  if (selected.value.length === 0) return;
  isSubmitted.value = true;
  emit('answer-submitted', isCorrect.value);
}

const getLetter = (index) => String.fromCharCode(65 + index);

function isOptionCorrect(index) {
    const ans = props.question.answer;
    if (props.question.type === 'judge') {
        const txt = props.question.options[index];
        return txt === ans;
    }
    const letter = getLetter(index);
    return ans.includes(letter);
}

function isOptionSelected(index) {
    return selected.value.includes(index);
}

function getOptionClass(index) {
    const selected = isOptionSelected(index);
    const correct = isOptionCorrect(index);
    
    if (props.mode === 'view') {
        if (correct) return 'option-correct';
        return '';
    }

    if (!isSubmitted.value) {
        return selected ? 'option-selected' : '';
    }
    
    if (correct) return 'option-correct';
    if (selected && !correct) return 'option-wrong';
    return 'option-dimmed';
}
</script>

<template>
  <div class="container">
    <div class="card">
        <div class="header">
        <span class="badge">{{ question.type === 'multiple' ? '多选题' : (question.type === 'judge' ? '判断题' : '单选题') }}</span>
        <span class="progress">Question {{ questionIndex + 1 }} / {{ totalQuestions }}</span>
        </div>

        <h2 class="question-text">{{ question.question }}</h2>

        <div class="options">
        <div 
            v-for="(opt, idx) in question.options" 
            :key="idx"
            class="option-item"
            :class="getOptionClass(idx)"
            @click="toggleOption(idx)"
        >
            <span class="option-letter" v-if="question.type !== 'judge'">{{ getLetter(idx) }}</span>
            <span class="option-text">{{ opt }}</span>
            
            <span v-if="(mode === 'view' || isSubmitted) && isOptionCorrect(idx)" class="status-icon">✓</span>
            <span v-if="isSubmitted && isOptionSelected(idx) && !isOptionCorrect(idx) && mode !== 'view'" class="status-icon">✗</span>
        </div>
        </div>

        <!-- Actions -->
        <div class="actions">
            <!-- Submit (Only in Test Mode and not submitted) -->
            <div v-if="mode === 'test' && !isSubmitted">
                <button class="btn btn-primary" @click="submit" :disabled="selected.length === 0" style="width: 100%">提交答案</button>
            </div>
            
            <!-- Result Area -->
            <div v-if="mode === 'view' || isSubmitted" class="result-area">
                <div class="analysis-box">
                    <h3>解析</h3>
                    <p>{{ question.analysis && question.analysis.trim() ? question.analysis : '暂无解析' }}</p>
                    <p style="margin-top: 0.5rem"><strong>正确答案: {{ question.answer }}</strong></p>
                </div>
            </div>
        </div>
    </div>

    <!-- Fixed Bottom Navigation -->
    <div class="nav-buttons">
        <div class="nav-content">
            <button class="btn btn-outline" @click="emit('prev')" :disabled="questionIndex === 0">上一题</button>
            <button class="btn" @click="emit('next')">{{ questionIndex === totalQuestions - 1 ? '完成' : '下一题' }}</button>
        </div>
    </div>
  </div>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.badge {
  background: var(--color-hover);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
}

.progress {
  color: var(--color-secondary);
  font-size: 0.9rem;
}

.question-text {
  font-size: 1rem; /* Matched to option text (default) or typical body text which is seemingly smaller than 1.5rem/1.25rem previously */
  font-weight: 400; /* Matched to normal text weight */
  margin-bottom: 1rem;
  line-height: 1.6;
  text-align: left; /* Explicitly left aligned */
}

.options {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.option-item {
  display: flex;
  align-items: center;
  padding: 1rem;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  cursor: pointer;
  transition: all 0.1s ease;
}

.option-item:hover {
  background: var(--color-hover);
}

.option-selected {
  border-color: var(--color-text);
  background: var(--color-hover);
}

.option-correct {
  background: var(--color-correct-bg);
  border-color: var(--color-correct-border);
  color: #000; /* Ensure text is readable on green */
}
[data-theme="dark"] .option-correct {
    color: #fff;
}

.option-wrong {
  background: var(--color-wrong-bg);
  border-color: var(--color-wrong-border);
}

.option-dimmed {
  opacity: 0.5;
}

.option-letter {
  width: 1.75rem;
  height: 1.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  margin-right: 1rem;
  font-weight: bold;
  border: 1px solid var(--color-border);
  font-size: 0.9rem;
}

.option-text {
  flex: 1;
  text-align: left;
}

.status-icon {
  margin-left: 0.5rem;
  font-weight: bold;
}

.analysis-box {
  background: var(--color-hover);
  padding: 1rem;
  border-radius: var(--radius);
  margin-bottom: 1.5rem;
  border-left: 4px solid var(--color-text);
}

.analysis-box h3 {
  font-size: 0.9rem;
  color: var(--color-secondary);
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.nav-buttons {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    background: var(--color-bg);
    border-top: 1px solid var(--color-border);
    padding: 1rem;
    z-index: 50;
    display: flex;
    justify-content: center;
}

.nav-content {
    width: 100%;
    max-width: 800px;
    display: flex;
    gap: 1rem;
    padding: 0 1rem; /* Add side padding for small screens */
}

/* Add padding to container to prevent content from being hidden behind footer */
.container {
    padding-bottom: 6rem;
}

.nav-buttons .btn {
    flex: 1;
    padding: 0.75rem; /* Larger touch target */
}
</style>
