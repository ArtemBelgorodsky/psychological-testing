<template>
  <div class="p-8">
    <h1 class="text-4xl font-bold text-gray-800 mb-8">Панель аналитики</h1>

    <!-- KPI Карточки -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div class="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">Всего учеников</p>
            <p class="text-3xl font-bold text-gray-800">{{ totalStudents }}</p>
          </div>
          <div class="text-4xl">👥</div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">Тестов назначено</p>
            <p class="text-3xl font-bold text-gray-800">{{ totalAssignments }}</p>
          </div>
          <div class="text-4xl">📋</div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">Завершено</p>
            <p class="text-3xl font-bold text-gray-800">{{ completedAssignments }}</p>
          </div>
          <div class="text-4xl">✓</div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">Активных тестов</p>
            <p class="text-3xl font-bold text-gray-800">{{ activeTests }}</p>
          </div>
          <div class="text-4xl">⚡</div>
        </div>
      </div>
    </div>

    <!-- Графики и анализ -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      <!-- Распределение результатов -->
      <div class="bg-white rounded-lg shadow p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-6">Распределение уровней тревожности</h2>
        <div class="space-y-4">
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">Высокий</span>
              <span class="text-sm font-bold text-red-600">{{ highAnxietyCount }}%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-3">
              <div class="bg-red-500 h-3 rounded-full" :style="{ width: highAnxietyCount + '%' }"></div>
            </div>
          </div>
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">Средний</span>
              <span class="text-sm font-bold text-yellow-600">{{ mediumAnxietyCount }}%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-3">
              <div class="bg-yellow-500 h-3 rounded-full" :style="{ width: mediumAnxietyCount + '%' }"></div>
            </div>
          </div>
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">Низкий</span>
              <span class="text-sm font-bold text-green-600">{{ lowAnxietyCount }}%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-3">
              <div class="bg-green-500 h-3 rounded-full" :style="{ width: lowAnxietyCount + '%' }"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Статистика по классам -->
      <div class="bg-white rounded-lg shadow p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-6">Статистика по классам</h2>
        <div class="space-y-3">
          <div v-for="className in classNames" :key="className" class="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
            <span class="font-semibold text-gray-800">{{ className }}</span>
            <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold">
              {{ getStudentsInClass(className) }} учеников
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Недавние результаты -->
    <div class="bg-white rounded-lg shadow p-6">
      <h2 class="text-xl font-bold text-gray-800 mb-6">10 последних результатов</h2>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 border-b border-gray-200">
            <tr>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Ученик</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Тест</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Результат</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Дата</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="result in recentResults" :key="result.id" class="hover:bg-gray-50 transition">
              <td class="px-6 py-4 text-sm font-semibold text-gray-800">{{ getStudentName(result.studentId) }}</td>
              <td class="px-6 py-4 text-sm text-gray-600">{{ getTestName(result.testId) }}</td>
              <td class="px-6 py-4">
                <span class="font-bold text-lg" :class="result.level === 'Высокий' ? 'text-red-600' : result.level === 'Средний' ? 'text-yellow-600' : 'text-green-600'">
                  {{ (result.percentile || ((result.score / result.maxScore) * 100)).toFixed(0) }}%
                </span>
              </td>
              <td class="px-6 py-4 text-sm text-gray-600">{{ result.completedAt }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '../../stores/authStore'
import { useTestsStore } from '../../stores/testsStore'

const authStore = useAuthStore()
const testsStore = useTestsStore()

const allStudents = computed(() => authStore.getStudents())
const allAssignments = computed(() => testsStore.assignments)
const allResults = computed(() => testsStore.results)

const totalStudents = computed(() => allStudents.value.length)
const totalAssignments = computed(() => allAssignments.value.length)
const completedAssignments = computed(() => allResults.value.length)
const activeTests = computed(() => testsStore.getTestsByStatus('active').length)

const classNames = computed(() => {
  const classes = new Set(allStudents.value.map(s => s.class))
  return Array.from(classes).sort()
})

const getStudentsInClass = (className) => {
  return allStudents.value.filter(s => s.class === className).length
}

const anxietyResults = computed(() => {
  return allResults.value.filter(r => r.testId === 1)
})

const highAnxietyCount = computed(() => {
  const count = anxietyResults.value.filter(r => r.level === 'Высокий').length
  return anxietyResults.value.length ? Math.round((count / anxietyResults.value.length) * 100) : 0
})

const mediumAnxietyCount = computed(() => {
  const count = anxietyResults.value.filter(r => r.level === 'Средний').length
  return anxietyResults.value.length ? Math.round((count / anxietyResults.value.length) * 100) : 0
})

const lowAnxietyCount = computed(() => {
  const count = anxietyResults.value.filter(r => r.level === 'Низкий').length
  return anxietyResults.value.length ? Math.round((count / anxietyResults.value.length) * 100) : 0
})

const recentResults = computed(() => {
  return allResults.value.slice().reverse().slice(0, 10)
})

const getStudentName = (studentId) => {
  const student = allStudents.value.find(s => s.id === studentId)
  return student ? student.name : 'Неизвестный ученик'
}

const getTestName = (testId) => {
  const test = testsStore.getTestById(testId)
  return test ? test.name : 'Неизвестный тест'
}
</script>
