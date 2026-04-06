<template>
  <div class="p-8">
    <h1 class="text-4xl font-bold text-gray-800 mb-8">Аналитика системы</h1>

    <!-- Выбор вкладки -->
    <div class="bg-white rounded-lg shadow p-6 mb-8">
      <div class="flex gap-4 flex-wrap">
        <button
          @click="currentTab = 'results'"
          class="px-6 py-2 rounded-lg font-semibold transition"
          :class="currentTab === 'results' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'"
        >
          Результаты тестов
        </button>
        <button
          @click="currentTab = 'overview'"
          class="px-6 py-2 rounded-lg font-semibold transition"
          :class="currentTab === 'overview' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'"
        >
          Обзор системы
        </button>
        <button
          @click="currentTab = 'problems'"
          class="px-6 py-2 rounded-lg font-semibold transition"
          :class="currentTab === 'problems' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'"
        >
          Проблемы и рекомендации
        </button>
      </div>
    </div>

    <!-- Результаты тестов -->
    <div v-if="currentTab === 'results'" class="space-y-8">
      <div class="bg-white rounded-lg shadow p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-6">Результаты тестов по ученикам</h2>
        
        <!-- Выбор теста -->
        <div class="mb-6">
          <label class="block text-sm font-semibold text-gray-700 mb-2">Выберите тест</label>
          <select
            v-model="selectedTestId"
            class="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option :value="null">-- Выберите тест --</option>
            <option v-for="test in testsStore.tests" :key="test.id" :value="test.id">
              {{ test.name }}
            </option>
          </select>
        </div>

        <!-- Результаты -->
        <div v-if="selectedTestId" class="space-y-4">
          <div v-if="testResultsByStudent.length === 0" class="text-center py-8 text-gray-500">
            Нет результатов для выбранного теста
          </div>
          <div v-else class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Ученик</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Класс</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Дата</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Результат</th>
                  <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Уровень</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr v-for="result in testResultsByStudent" :key="result.id" class="hover:bg-gray-50 transition">
                  <td class="px-6 py-4 font-semibold text-gray-800">{{ getStudentName(result.studentId) }}</td>
                  <td class="px-6 py-4 text-gray-600">{{ getStudentClass(result.studentId) }}</td>
                  <td class="px-6 py-4 text-gray-600">{{ result.completedAt }}</td>
                  <td class="px-6 py-4 font-bold text-blue-600">{{ result.percentile }}%</td>
                  <td class="px-6 py-4">
                    <span 
                      :class="result.level === 'Высокий' ? 'bg-red-100 text-red-700' : result.level === 'Средний' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'"
                      class="px-3 py-1 rounded-full text-sm font-semibold"
                    >
                      {{ result.level }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Обзор системы -->
    <div v-if="currentTab === 'overview'" class="space-y-8">
      <!-- Ключевые метрики -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
          <p class="text-gray-600 text-sm font-medium">Использование системы</p>
          <p class="text-3xl font-bold text-gray-800">{{ systemUsage }}%</p>
          <p class="text-xs text-gray-600 mt-2">Тестов пройдено за месяц</p>
        </div>

        <div class="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
          <p class="text-gray-600 text-sm font-medium">Среднее время прохождения</p>
          <p class="text-3xl font-bold text-gray-800">{{ averageCompletionTime }} мин</p>
          <p class="text-xs text-gray-600 mt-2">Для всех тестов</p>
        </div>

        <div class="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
          <p class="text-gray-600 text-sm font-medium">Среднее качество данных</p>
          <p class="text-3xl font-bold text-gray-800">{{ dataQuality }}%</p>
          <p class="text-xs text-gray-600 mt-2">Полнота заполнения тестов</p>
        </div>

        <div class="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
          <p class="text-gray-600 text-sm font-medium">Активность пользователей</p>
          <p class="text-3xl font-bold text-gray-800">{{ activeUsers }}</p>
          <p class="text-xs text-gray-600 mt-2">На последнюю неделю</p>
        </div>
      </div>

      <!-- Графики -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-xl font-bold text-gray-800 mb-6">Активность по дням недели</h2>
          <div class="space-y-4">
            <div v-for="(count, day) in weeklyActivity" :key="day" class="flex items-center gap-4">
              <span class="w-16 text-sm font-semibold text-gray-700">{{ day }}</span>
              <div class="flex-1 bg-gray-200 rounded-full h-6 flex items-center">
                <div class="bg-gradient-to-r from-blue-500 to-indigo-600 h-full rounded-full flex items-center justify-end pr-3" :style="{ width: (count / 15) * 100 + '%' }">
                  <span v-if="count > 0" class="text-xs font-bold text-white">{{ count }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-xl font-bold text-gray-800 mb-6">Нагрузка на психологов</h2>
          <div class="space-y-3">
            <div v-for="psychologist in psychologistsLoad" :key="psychologist.id" class="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
              <span class="font-semibold text-gray-800">{{ psychologist.name }}</span>
              <div class="flex items-center gap-3">
                <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold">
                  {{ psychologist.testCount }} тестов
                </span>
                <span class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">
                  {{ psychologist.studentCount }} учеников
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Проблемы и рекомендации -->
    <div v-if="currentTab === 'problems'" class="space-y-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div class="bg-red-50 border border-red-200 rounded-lg shadow p-6">
          <h2 class="text-xl font-bold text-red-800 mb-4">Проблемы в системе</h2>
          <div class="space-y-2">
            <div class="flex items-start gap-3">
              <span class="text-red-600 font-bold">•</span>
              <p class="text-red-700 text-sm">{{ highAnxietyStudentCount }} учеников с высокой тревожностью требуют внимания</p>
            </div>
            <div class="flex items-start gap-3">
              <span class="text-red-600 font-bold">•</span>
              <p class="text-red-700 text-sm">{{ pendingTestsCount }} тестов ожидают завершения</p>
            </div>
            <div v-if="classImbalance.length > 0" class="flex items-start gap-3">
              <span class="text-red-600 font-bold">•</span>
              <p class="text-red-700 text-sm">Неравномерное распределение учеников: {{ classImbalance }}</p>
            </div>
          </div>
        </div>

        <div class="bg-green-50 border border-green-200 rounded-lg shadow p-6">
          <h2 class="text-xl font-bold text-green-800 mb-4">Рекомендации</h2>
          <div class="space-y-2">
            <div class="flex items-start gap-3">
              <span class="text-green-600 font-bold">✓</span>
              <p class="text-green-700 text-sm">Провести консультации с учениками высокой группы риска</p>
            </div>
            <div class="flex items-start gap-3">
              <span class="text-green-600 font-bold">✓</span>
              <p class="text-green-700 text-sm">Увеличить количество заданий на выявление профессиональных склонностей</p>
            </div>
            <div class="flex items-start gap-3">
              <span class="text-green-600 font-bold">✓</span>
              <p class="text-green-700 text-sm">Провести дополнительное обучение психологов по результатам аналитики</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Экспорт отчетов -->
      <div class="mt-8 flex gap-4 flex-wrap">
        <button class="px-6 py-3 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 transition">
          Экспортировать PDF отчет
        </button>
        <button class="px-6 py-3 bg-blue-500 text-white rounded-lg font-bold hover:bg-blue-600 transition">
          Экспортировать данные в Excel
        </button>
        <button class="px-6 py-3 bg-gray-500 text-white rounded-lg font-bold hover:bg-gray-600 transition">
          Отправить отчет психологам
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '../../stores/authStore'
import { useTestsStore } from '../../stores/testsStore'

const authStore = useAuthStore()
const testsStore = useTestsStore()

const currentTab = ref('results')
const selectedTestId = ref(null)

const allStudents = computed(() => authStore.getStudents())
const allResults = computed(() => testsStore.results)
const allAssignments = computed(() => testsStore.assignments)
const psychologists = computed(() => authStore.getPsychologists())

const testResultsByStudent = computed(() => {
  if (!selectedTestId.value) return []
  return allResults.value
    .filter(r => r.testId === selectedTestId.value)
    .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
})

const getStudentName = (studentId) => {
  const student = allStudents.value.find(s => s.id === studentId)
  return student ? student.name : 'Неизвестный ученик'
}

const getStudentClass = (studentId) => {
  const student = allStudents.value.find(s => s.id === studentId)
  return student ? student.class : '-'
}

const systemUsage = 65
const averageCompletionTime = 18
const dataQuality = 92
const activeUsers = computed(() => {
  const uniqueStudents = new Set(allResults.value.map(r => r.studentId))
  return uniqueStudents.size
})

const weeklyActivity = {
  'Пн': 12,
  'Вт': 8,
  'Ср': 15,
  'Чт': 10,
  'Пт': 9,
  'Сб': 4,
  'Вс': 2
}

const psychologistsLoad = computed(() => {
  return psychologists.value.map(p => ({
    id: p.id,
    name: p.name,
    testCount: allAssignments.value.length,
    studentCount: allStudents.value.length
  }))
})

const anxietyResults = computed(() => allResults.value.filter(r => r.testId === 1))

const highAnxietyStudentCount = computed(() => {
  const uniqueStudents = new Set(anxietyResults.value.filter(r => r.level === 'Высокий').map(r => r.studentId))
  return uniqueStudents.size
})

const pendingTestsCount = computed(() => {
  return allAssignments.value.filter(a => a.status === 'assigned').length
})

const classImbalance = computed(() => {
  if (allStudents.value.length === 0) return ''
  const classMap = {}
  allStudents.value.forEach(s => {
    classMap[s.class] = (classMap[s.class] || 0) + 1
  })
  const counts = Object.values(classMap)
  const max = Math.max(...counts)
  const min = Math.min(...counts)
  if (max - min > 5) {
    const maxClass = Object.keys(classMap).find(k => classMap[k] === max)
    const minClass = Object.keys(classMap).find(k => classMap[k] === min)
    return `класс ${maxClass} (${max}) сравнительно переполнен`
  }
  return ''
})
</script>
