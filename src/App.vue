
<script setup>
import { ref, computed, onMounted } from 'vue';
import QuizCard from './components/QuizCard.vue';
import HomeView from './components/HomeView.vue';
import ResultView from './components/ResultView.vue';
import Overview from './components/Overview.vue';
import questionsData from './assets/questions.json';

// State
const view = ref('home'); // 'home' | 'quiz' | 'result'
const mode = ref('test'); // 'test' | 'view'
const currentIndex = ref(0);
const score = ref(0);
const showOverview = ref(false);
const theme = ref('light');

// Computed
const currentQuestion = computed(() => questionsData[currentIndex.value]);
const totalQuestions = questionsData.length;

// Methods
function startQuiz(selectedMode) {
  mode.value = selectedMode;
  view.value = 'quiz';
  currentIndex.value = 0;
  score.value = 0;
}

function handleAnswer(isCorrect) {
  if (isCorrect) {
    score.value++;
  }
}

function handleNext() {
  if (currentIndex.value < totalQuestions - 1) {
    currentIndex.value++;
  } else {
    view.value = 'result';
  }
}

function handlePrev() {
  if (currentIndex.value > 0) {
    currentIndex.value--;
  }
}

function handleJump(index) {
  currentIndex.value = index;
  showOverview.value = false;
  if(view.value !== 'quiz') {
      view.value = 'quiz';
      // In jump mode, default to 'view' or keep current? 
      // User probably wants to just see it. Let's keep current mode or default to view if coming from home?
      // Assuming jump is mostly from within quiz, but if we add "Browse" to home...
      // For now, jump is only triggered from within quiz essentially (via Overview).
  }
}

function restart() {
  view.value = 'home';
  score.value = 0;
  currentIndex.value = 0;
}

function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', theme.value);
}

// Init theme preference
onMounted(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        theme.value = 'dark';
        document.documentElement.setAttribute('data-theme', 'dark');
    }
});
</script>

<template>
  <main>
    <button class="theme-toggle btn btn-outline btn-icon" @click="toggleTheme">
      {{ theme === 'light' ? '🌙' : '☀️' }}
    </button>
    
    <button v-if="view === 'quiz'" class="overview-toggle btn btn-outline" @click="showOverview = true">
      ☰ 题库总览
    </button>
    
    <Transition name="fade" mode="out-in">
      <HomeView v-if="view === 'home'" @start-quiz="startQuiz" />
      
      <div v-else-if="view === 'quiz'" class="quiz-container">


        <QuizCard 
          :key="currentIndex"
          :question="currentQuestion"
          :mode="mode"
          :questionIndex="currentIndex"
          :totalQuestions="totalQuestions"
          @answer-submitted="handleAnswer"
          @next="handleNext"
          @prev="handlePrev"
        />
      </div>
      
      <ResultView 
        v-else-if="view === 'result'"
        :score="score"
        :total="totalQuestions"
        @restart="restart"
      />
    </Transition>

    <Overview 
      v-if="showOverview" 
      :questions="questionsData" 
      :currentId="currentIndex"
      @jump="handleJump"
      @close="showOverview = false"
    />
  </main>
</template>

<style>
@import './assets/main.css';

.quiz-container {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.quiz-nav-top {
    display: none;
}

.overview-toggle {
    position: fixed;
    top: 1rem;
    left: 1rem;
    z-index: 100;
}
</style>
