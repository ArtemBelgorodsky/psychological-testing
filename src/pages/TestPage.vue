<template>
  <div class="p-8">
    <div v-if="!test" class="text-center py-12">
      <p class="text-gray-600 text-lg">Тест не найден</p>
    </div>

    <div v-else-if="!testStarted" class="max-w-2xl mx-auto">
      <!-- Информация о тесте -->
      <div class="bg-white rounded-lg shadow overflow-hidden">
        <div class="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-8">
          <h1 class="text-3xl font-bold text-white mb-2">{{ test.name }}</h1>
          <p class="text-blue-100">{{ test.description }}</p>
        </div>

        <div class="p-8">
          <!-- Детали теста -->
          <div class="grid grid-cols-2 gap-6 mb-8">
            <div class="flex items-center gap-4">
              <div class="bg-blue-100 rounded-lg p-4 text-2xl">⏱️</div>
              <div>
                <p class="text-gray-600 text-sm">Время прохождения</p>
                <p class="text-2xl font-bold text-gray-800">{{ test.duration }} минут</p>
              </div>
            </div>
            <div class="flex items-center gap-4">
              <div class="bg-green-100 rounded-lg p-4 text-2xl">❓</div>
              <div>
                <p class="text-gray-600 text-sm">Количество вопросов</p>
                <p class="text-2xl font-bold text-gray-800">{{ test.questionsCount }}</p>
              </div>
            </div>
          </div>

          <!-- Инструкции -->
          <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
            <h3 class="font-bold text-yellow-900 mb-2">📋 Инструкции</h3>
            <ul class="text-sm text-yellow-800 space-y-2">
              <li>✓ Прочитайте каждый вопрос внимательно</li>
              <li>✓ Ответьте на вопросы честно и откровенно</li>
              <li>✓ Нет правильных или неправильных ответов</li>
              <li>✓ Тест займет примерно {{ test.duration }} минут</li>
              <li>✓ После завершения результаты будут сохранены</li>
            </ul>
          </div>

          <!-- Кнопки -->
          <div class="flex gap-4">
            <button
              @click="startTest"
              class="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition"
            >
              Начать тест
            </button>
            <router-link to="/tests" class="flex-1 bg-gray-200 text-gray-800 font-bold py-3 px-4 rounded-lg hover:bg-gray-300 transition text-center">
              Отмена
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- Процесс прохождения теста -->
    <div v-else class="max-w-3xl mx-auto">
      <!-- Прогресс -->
      <div class="mb-6">
        <div class="flex items-center justify-between mb-2">
          <h2 class="font-semibold text-gray-800">Вопрос {{ currentQuestionIndex + 1 }} из {{ test.questionsCount }}</h2>
          <span class="text-sm text-gray-600">{{ Math.round((currentQuestionIndex / test.questionsCount) * 100) }}%</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2">
          <div
            class="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all"
            :style="{ width: (currentQuestionIndex / test.questionsCount) * 100 + '%' }"
          ></div>
        </div>
      </div>

      <!-- Вопрос -->
      <div class="bg-white rounded-lg shadow p-8 mb-6">
        <h3 class="text-xl font-bold text-gray-800 mb-6">{{ currentQuestion.text }}</h3>

        <!-- Варианты ответов -->
        <div class="space-y-3">
          <label
            v-for="(option, idx) in currentQuestion.options"
            :key="idx"
            class="flex items-center p-4 border-2 rounded-lg cursor-pointer transition"
            :class="answers[currentQuestionIndex] === idx 
              ? 'border-blue-500 bg-blue-50' 
              : 'border-gray-200 hover:border-gray-300 bg-white'"
          >
            <input
              type="radio"
              :name="`question-${currentQuestionIndex}`"
              :value="idx"
              v-model.number="answers[currentQuestionIndex]"
              class="w-4 h-4"
            />
            <span class="ml-4 text-gray-800">{{ option }}</span>
          </label>
        </div>
      </div>

      <!-- Кнопки навигации -->
      <div class="flex gap-4">
        <button
          v-if="currentQuestionIndex > 0"
          @click="previousQuestion"
          class="flex-1 bg-gray-200 text-gray-800 font-bold py-3 px-4 rounded-lg hover:bg-gray-300 transition"
        >
          ← Предыдущий
        </button>

        <button
          v-if="currentQuestionIndex < test.questionsCount - 1"
          @click="nextQuestion"
          class="flex-1 bg-blue-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-600 transition"
        >
          Следующий →
        </button>

        <button
          v-else
          @click="submitTest"
          class="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-3 px-4 rounded-lg hover:from-green-600 hover:to-emerald-700 transition"
        >
          ✓ Завершить
        </button>
      </div>

      <!-- Индикатор ответов -->
      <div class="mt-8 bg-white rounded-lg shadow p-6">
        <h4 class="font-semibold text-gray-800 mb-4">Ответы на все вопросы:</h4>
        <div class="grid grid-cols-10 gap-2">
          <button
            v-for="(q, idx) in test.questions"
            :key="idx"
            @click="jumpToQuestion(idx)"
            class="aspect-square rounded-lg font-bold transition"
            :class="answers[idx] !== undefined 
              ? 'bg-green-100 text-green-700 hover:bg-green-200' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
          >
            {{ idx + 1 }}
          </button>
        </div>
      </div>
    </div>

    <!-- Результаты -->
    <div v-if="testCompleted" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div class="bg-white rounded-lg shadow-2xl max-w-md w-full p-8">
        <div class="text-center">
          <div class="text-6xl mb-4">🎉</div>
          <h2 class="text-2xl font-bold text-gray-800 mb-2">Тест завершен!</h2>
          <p class="text-gray-600 mb-6">Ваш результат сохранен</p>

          <div class="bg-blue-50 rounded-lg p-6 mb-6">
            <p class="text-sm text-gray-600 mb-2">Ваш результат:</p>
            <p class="text-4xl font-bold text-blue-600">{{ testScore }}%</p>
          </div>

          <p class="text-gray-600 mb-6">Спасибо за участие в тестировании!</p>

          <router-link to="/tests" class="block w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition">
            Вернуться к тестам
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTestsStore } from '../stores/testsStore'
import { useAuthStore } from '../stores/authStore'

const route = useRoute()
const router = useRouter()
const testsStore = useTestsStore()
const authStore = useAuthStore()

const test = ref(null)
const testStarted = ref(false)
const testCompleted = ref(false)
const currentQuestionIndex = ref(0)
const answers = ref({})
const testScore = ref(0)

const currentQuestion = computed(() => {
  return test.value?.questions[currentQuestionIndex.value]
})

watch(() => route.params.id, (newId) => {
  test.value = testsStore.getTestById(newId)
}, { immediate: true })

const startTest = () => {
  testStarted.value = true
}

const nextQuestion = () => {
  if (currentQuestionIndex.value < test.value.questionsCount - 1) {
    currentQuestionIndex.value++
  }
}

const previousQuestion = () => {
  if (currentQuestionIndex.value > 0) {
    currentQuestionIndex.value--
  }
}

const jumpToQuestion = (index) => {
  currentQuestionIndex.value = index
}

const submitTest = () => {
  if (!authStore.currentUser) return
  
  // Подсчет результата для тревожности
  // 0 = нет тревоги, 3 = высокая тревога
  let totalScore = 0
  const maxPossibleScore = test.value.questionsCount * 3

  for (let i = 0; i < test.value.questionsCount; i++) {
    const answer = answers.value[i]
    if (answer !== undefined) {
      totalScore += answer
    }
  }

  const percentage = Math.round((totalScore / maxPossibleScore) * 100)
  testScore.value = percentage

  // Сохранение результата
  testsStore.addTestResult({
    testId: test.value.id,
    studentId: authStore.currentUser.id,
    score: totalScore,
    maxScore: maxPossibleScore,
    percentile: percentage,
    normalizedScore: (percentage / 10).toFixed(1),
    level: percentage >= 75 ? 'Высокий' : percentage >= 45 ? 'Средний' : 'Низкий'
  })

  testCompleted.value = true
}
</script>
