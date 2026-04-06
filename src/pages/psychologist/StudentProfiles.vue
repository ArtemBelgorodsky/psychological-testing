<template>
  <div class="p-8">
    <h1 class="text-4xl font-bold text-gray-800 mb-8">Профили учеников</h1>

    <!-- Фильтры -->
    <div class="bg-white rounded-lg shadow p-6 mb-8">
      <div class="flex gap-4 flex-wrap items-center">
        <div class="flex-1">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Поиск ученика..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select
          v-model="filterClass"
          class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Все классы</option>
          <option v-for="className in classNames" :key="className" :value="className">
            {{ className }}
          </option>
        </select>
      </div>
    </div>

    <!-- Список учеников -->
    <div class="grid grid-cols-1 gap-6">
      <div v-for="student in filteredStudents" :key="student.id" class="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden cursor-pointer" @click="selectedStudent = selectedStudent?.id === student.id ? null : student">
        <div class="h-2 bg-gradient-to-r from-green-500 to-emerald-600"></div>
        <div class="p-6">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-4">
              <div class="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {{ student.name.charAt(0) }}
              </div>
              <div>
                <h3 class="text-xl font-bold text-gray-800">{{ student.name }}</h3>
                <p class="text-gray-600">{{ student.class }} класс</p>
              </div>
            </div>
            <div class="text-right">
              <p class="text-sm text-gray-600">Тестов завершено:</p>
              <p class="text-3xl font-bold text-blue-600">{{ getStudentResultsCount(student.id) }}</p>
            </div>
          </div>

          <!-- Статистика студента -->
          <div class="grid grid-cols-2 gap-4 mb-4">
            <div class="bg-green-50 rounded-lg p-3">
              <p class="text-xs text-gray-600">Назначенных тестов</p>
              <p class="text-xl font-bold text-green-600">{{ getStudentPendingCount(student.id) }}</p>
            </div>
            <div class="bg-purple-50 rounded-lg p-3">
              <p class="text-xs text-gray-600">Уровень тревож.</p>
              <p class="text-xl font-bold text-purple-600">{{ getStudentAnxietyLevel(student.id) }}</p>
            </div>
          </div>

          <!-- Развернутые результаты -->
          <div v-if="selectedStudent?.id === student.id" class="border-t border-gray-200 pt-4 mt-4">
            <h4 class="font-bold text-gray-800 mb-3">Результаты тестирования:</h4>
            <div v-if="getStudentResults(student.id).length === 0" class="text-gray-500 text-sm">
              Нет результатов
            </div>
            <div v-else class="space-y-2">
              <div v-for="result in getStudentResults(student.id)" :key="result.id" class="flex items-center justify-between bg-gray-50 p-3 rounded">
                <div>
                  <p class="font-semibold text-gray-800">{{ getTestName(result.testId) }}</p>
                  <p class="text-xs text-gray-600">{{ result.completedAt }}</p>
                </div>
                <div class="text-right">
                  <p class="font-bold text-lg" :class="result.level === 'Высокий' ? 'text-red-600' : result.level === 'Средний' ? 'text-yellow-600' : 'text-green-600'">
                    {{ (result.percentile || ((result.score / result.maxScore) * 100)).toFixed(0) }}%
                  </p>
                  <p class="text-xs text-gray-600">{{ result.level }}</p>
                </div>
              </div>
            </div>

            <!-- Рекомендации -->
            <div class="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p class="font-semibold text-blue-900 mb-2">📌 Рекомендации:</p>
              <p class="text-sm text-blue-800">{{ getRecommendations(student.id) }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Пусто -->
    <div v-if="filteredStudents.length === 0" class="text-center py-12 bg-white rounded-lg shadow">
      <p class="text-3xl mb-2">🔍</p>
      <p class="text-gray-600 text-lg">Учеников не найдено</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '../../stores/authStore'
import { useTestsStore } from '../../stores/testsStore'

const authStore = useAuthStore()
const testsStore = useTestsStore()

const searchQuery = ref('')
const filterClass = ref('')
const selectedStudent = ref(null)

const allStudents = computed(() => authStore.getStudents())

const classNames = computed(() => {
  const classes = new Set(allStudents.value.map(s => s.class))
  return Array.from(classes).sort()
})

const filteredStudents = computed(() => {
  return allStudents.value.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesClass = !filterClass.value || s.class === filterClass.value
    return matchesSearch && matchesClass
  })
})

const getStudentResults = (studentId) => {
  return testsStore.getResultsForStudent(studentId)
}

const getStudentResultsCount = (studentId) => {
  return getStudentResults(studentId).length
}

const getStudentPendingCount = (studentId) => {
  return testsStore.getAssignmentsForStudent(studentId).filter(a => a.status === 'assigned').length
}

const getStudentAnxietyLevel = (studentId) => {
  const anxietyResults = getStudentResults(studentId).filter(r => r.testId === 1)
  if (anxietyResults.length === 0) return '-'
  const lastResult = anxietyResults[anxietyResults.length - 1]
  return lastResult.level || '-'
}

const getTestName = (testId) => {
  const test = testsStore.getTestById(testId)
  return test ? test.name : 'Неизвестный тест'
}

const getRecommendations = (studentId) => {
  const results = getStudentResults(studentId)
  if (results.length === 0) return 'Нет данных для рекомендаций'

  const anxietyResults = results.filter(r => r.testId === 1)
  const careerResults = results.filter(r => r.testId === 2)

  let recommendations = []

  if (anxietyResults.length > 0) {
    const latestAnxiety = anxietyResults[anxietyResults.length - 1]
    if (latestAnxiety.level === 'Высокий') {
      recommendations.push('Необходимо провести консультацию по управлению тревожностью')
    }
  }

  if (careerResults.length === 0) {
    recommendations.push('Рекомендуется пройти тест на выявление профессиональных склонностей')
  }

  if (recommendations.length === 0) {
    recommendations.push('Продолжать мониторинг психологического состояния ученика')
  }

  return recommendations.join('; ')
}
</script>
