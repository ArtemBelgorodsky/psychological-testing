<template>
  <div class="p-8">
    <h1 class="text-4xl font-bold text-gray-800 mb-8">Доступные тесты</h1>

    <!-- Фильтры -->
    <div class="bg-white rounded-lg shadow p-6 mb-8">
      <div class="flex gap-4 flex-wrap">
        <button
          @click="filterStatus = 'all'"
          class="px-6 py-2 rounded-lg font-semibold transition"
          :class="filterStatus === 'all' 
            ? 'bg-blue-500 text-white' 
            : 'bg-gray-200 text-gray-800 hover:bg-gray-300'"
        >
          Все тесты
        </button>
        <button
          @click="filterStatus = 'assigned'"
          class="px-6 py-2 rounded-lg font-semibold transition"
          :class="filterStatus === 'assigned' 
            ? 'bg-blue-500 text-white' 
            : 'bg-gray-200 text-gray-800 hover:bg-gray-300'"
        >
          Назначено
        </button>
        <button
          @click="filterStatus = 'completed'"
          class="px-6 py-2 rounded-lg font-semibold transition"
          :class="filterStatus === 'completed' 
            ? 'bg-blue-500 text-white' 
            : 'bg-gray-200 text-gray-800 hover:bg-gray-300'"
        >
          Завершено
        </button>
      </div>
    </div>

    <!-- Список тестов -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div
        v-for="test in filteredTests"
        :key="test.id"
        class="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
      >
        <div class="h-2 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
        <div class="p-6">
          <h3 class="text-xl font-bold text-gray-800 mb-2">{{ test.name }}</h3>
          <p class="text-gray-600 mb-4">{{ test.description }}</p>

          <div class="flex gap-4 text-sm text-gray-600 mb-6">
            <span>⏱️ {{ test.duration }} мин</span>
            <span>❓ {{ test.questionsCount }} вопросов</span>
          </div>

          <!-- Статус -->
          <div v-if="getTestStatus(test.id) === 'completed'" class="mb-4">
            <span class="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
              ✓ Завершено
            </span>
          </div>
          <div v-else-if="getTestStatus(test.id) === 'assigned'" class="mb-4">
            <span class="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
              ⏳ Назначено
            </span>
          </div>

          <!-- Кнопка действия -->
          <router-link
            v-if="getTestStatus(test.id) === 'assigned'"
            :to="`/test/${test.id}`"
            class="block w-full text-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition"
          >
            Начать тест
          </router-link>
          <button
            v-else-if="getTestStatus(test.id) === 'completed'"
            @click="viewResults(test.id)"
            class="w-full bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition"
          >
            Просмотреть результат
          </button>
          <button
            v-else
            class="w-full bg-gray-200 text-gray-500 font-bold py-2 px-4 rounded-lg cursor-not-allowed"
            disabled
          >
            Не доступно
          </button>
        </div>
      </div>
    </div>

    <!-- Пусто -->
    <div v-if="filteredTests.length === 0" class="text-center py-12">
      <p class="text-2xl text-gray-500">📭</p>
      <p class="text-gray-600 mt-2">Нет тестов в этой категории</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '../../stores/authStore'
import { useTestsStore } from '../../stores/testsStore'

const authStore = useAuthStore()
const testsStore = useTestsStore()

const filterStatus = ref('all')

const studentAssignments = computed(() => {
  if (!authStore.currentUser) return []
  return testsStore.getAssignmentsForStudent(authStore.currentUser.id)
})

const studentResults = computed(() => {
  if (!authStore.currentUser) return []
  return testsStore.getResultsForStudent(authStore.currentUser.id)
})

const allTests = computed(() => {
  return testsStore.tests
})

const getTestStatus = (testId) => {
  const result = studentResults.value.find(r => r.testId === testId)
  if (result) return 'completed'

  const assignment = studentAssignments.value.find(a => a.testId === testId)
  if (assignment) return assignment.status

  return 'unavailable'
}

const filteredTests = computed(() => {
  const completedTestIds = studentResults.value.map(r => r.testId)
  if (filterStatus.value === 'all') {
    return allTests.value
  } else if (filterStatus.value === 'assigned') {
    return allTests.value.filter(t => getTestStatus(t.id) === 'assigned')
  } else if (filterStatus.value === 'completed') {
    return allTests.value.filter(t => completedTestIds.includes(t.id))
  }
  return allTests.value
})

const viewResults = (testId) => {
  alert('Функция просмотра результатов в разработке')
}
</script>
