<template>
  <div class="p-8">
    <h1 class="text-4xl font-bold text-gray-800 mb-8">Отчеты и аналитика</h1>

    <!-- Выбор отчета -->
    <div class="bg-white rounded-lg shadow p-6 mb-8">
      <div class="flex gap-4 flex-wrap">
        <button
          @click="currentReport = 'results'"
          class="px-6 py-2 rounded-lg font-semibold transition"
          :class="currentReport === 'results' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'"
        >
          Результаты тестов
        </button>
        <button
          @click="currentReport = 'anxiety'"
          class="px-6 py-2 rounded-lg font-semibold transition"
          :class="currentReport === 'anxiety' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'"
        >
          Анализ тревожности
        </button>
        <button
          @click="currentReport = 'career'"
          class="px-6 py-2 rounded-lg font-semibold transition"
          :class="currentReport === 'career' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'"
        >
          Профессиональные склонности
        </button>
        <button
          @click="currentReport = 'class-comparison'"
          class="px-6 py-2 rounded-lg font-semibold transition"
          :class="currentReport === 'class-comparison' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'"
        >
          Сравнение классов
        </button>
        <button
          @click="currentReport = 'anonymous'"
          class="px-6 py-2 rounded-lg font-semibold transition"
          :class="currentReport === 'anonymous' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'"
        >
          Слепые данные
        </button>
      </div>
    </div>

    <!-- Результаты тестов -->
    <div v-if="currentReport === 'results'" class="space-y-8">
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

    <!-- Отчет анализа тревожности -->
    <div v-if="currentReport === 'anxiety'" class="space-y-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-red-50 rounded-lg shadow p-6 border-l-4 border-red-500">
          <p class="text-gray-600 text-sm font-medium">Высокий уровень тревожности</p>
          <p class="text-3xl font-bold text-red-600">{{ highAnxietyCount }}</p>
          <p class="text-xs text-gray-600 mt-2">{{ highAnxietyPercent }}% учеников</p>
        </div>
        <div class="bg-yellow-50 rounded-lg shadow p-6 border-l-4 border-yellow-500">
          <p class="text-gray-600 text-sm font-medium">Средний уровень тревожности</p>
          <p class="text-3xl font-bold text-yellow-600">{{ mediumAnxietyCount }}</p>
          <p class="text-xs text-gray-600 mt-2">{{ mediumAnxietyPercent }}% учеников</p>
        </div>
        <div class="bg-green-50 rounded-lg shadow p-6 border-l-4 border-green-500">
          <p class="text-gray-600 text-sm font-medium">Низкий уровень тревожности</p>
          <p class="text-3xl font-bold text-green-600">{{ lowAnxietyCount }}</p>
          <p class="text-xs text-gray-600 mt-2">{{ lowAnxietyPercent }}% учеников</p>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-4">Ученики с высокой тревожностью (требуют внимания)</h2>
        <div class="space-y-3">
          <div v-for="student in highAnxietyStudents" :key="student.id" class="flex items-center justify-between bg-red-50 p-4 rounded-lg border border-red-200">
            <div>
              <p class="font-semibold text-gray-800">{{ student.name }}</p>
              <p class="text-sm text-gray-600">{{ student.class }}</p>
            </div>
            <span class="text-lg font-bold text-red-600">{{ student.score }}%</span>
          </div>
          <div v-if="highAnxietyStudents.length === 0" class="text-gray-500 text-center py-4">
            Учеников с высокой тревожностью не найдено
          </div>
        </div>
      </div>
    </div>

    <!-- Отчет профессиональных склонностей -->
    <div v-if="currentReport === 'career'" class="space-y-8">
      <div class="bg-white rounded-lg shadow p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-6">Распределение по сферам интересов</h2>
        <div class="space-y-4">
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">STEM (Наука, Технология)</span>
              <span class="text-sm font-bold text-blue-600">{{ stemPercent }}%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-3">
              <div class="bg-blue-500 h-3 rounded-full" :style="{ width: stemPercent + '%' }"></div>
            </div>
          </div>
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">Искусство и Творчество</span>
              <span class="text-sm font-bold text-purple-600">{{ artPercent }}%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-3">
              <div class="bg-purple-500 h-3 rounded-full" :style="{ width: artPercent + '%' }"></div>
            </div>
          </div>
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">Социальные профессии</span>
              <span class="text-sm font-bold text-green-600">{{ socialPercent }}%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-3">
              <div class="bg-green-500 h-3 rounded-full" :style="{ width: socialPercent + '%' }"></div>
            </div>
          </div>
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">Бизнес и Лидерство</span>
              <span class="text-sm font-bold text-orange-600">{{ businessPercent }}%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-3">
              <div class="bg-orange-500 h-3 rounded-full" :style="{ width: businessPercent + '%' }"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Сравнение классов -->
    <div v-if="currentReport === 'class-comparison'" class="space-y-8">
      <div class="bg-white rounded-lg shadow p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-6">Сравнение показателей по классам</h2>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50 border-b border-gray-200">
              <tr>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Класс</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Всего учеников</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Высокая тревог.</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Завершено тестов</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr v-for="classData in classComparison" :key="classData.class" class="hover:bg-gray-50 transition">
                <td class="px-6 py-4 font-semibold text-gray-800">{{ classData.class }}</td>
                <td class="px-6 py-4 text-gray-600">{{ classData.studentsCount }}</td>
                <td class="px-6 py-4">
                  <span class="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {{ classData.highAnxietyCount }}
                  </span>
                </td>
                <td class="px-6 py-4 font-bold text-gray-800">{{ classData.completedTests }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Слепые данные -->
    <div v-if="currentReport === 'anonymous'" class="space-y-8">
      <div class="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
        <p class="text-blue-800 font-semibold">Режим слепых данных</p>
        <p class="text-blue-700 text-sm mt-2">Имена учеников заменены на коды для обеспечения конфиденциальности при статистическом анализе</p>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-6">Результаты с кодированными идентификаторами</h2>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50 border-b border-gray-200">
              <tr>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Код ученика</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Класс</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Тест</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Результат</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Дата</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr v-for="(result, idx) in anonymousResults" :key="result.id" class="hover:bg-gray-50 transition">
                <td class="px-6 py-4 font-monospace font-bold text-gray-800">STU-{{ String(idx + 1).padStart(4, '0') }}</td>
                <td class="px-6 py-4 text-gray-600">{{ getAnonymousClass(result.studentId) }}</td>
                <td class="px-6 py-4 text-gray-600">{{ getTestName(result.testId) }}</td>
                <td class="px-6 py-4 font-bold text-blue-600">{{ (result.percentile || ((result.score / result.maxScore) * 100)).toFixed(0) }}%</td>
                <td class="px-6 py-4 text-gray-600">{{ result.completedAt }}</td>
              </tr>
            </tbody>
          </table>
        </div>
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

const currentReport = ref('results')
const selectedTestId = ref(null)

const allStudents = computed(() => authStore.getStudents())
const allResults = computed(() => testsStore.results)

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

const anxietyResults = computed(() => allResults.value.filter(r => r.testId === 1))

const highAnxietyCount = computed(() => anxietyResults.value.filter(r => r.level === 'Высокий').length)
const mediumAnxietyCount = computed(() => anxietyResults.value.filter(r => r.level === 'Средний').length)
const lowAnxietyCount = computed(() => anxietyResults.value.filter(r => r.level === 'Низкий').length)

const totalAnxietyResults = computed(() => anxietyResults.value.length)

const highAnxietyPercent = computed(() => totalAnxietyResults.value ? Math.round((highAnxietyCount.value / totalAnxietyResults.value) * 100) : 0)
const mediumAnxietyPercent = computed(() => totalAnxietyResults.value ? Math.round((mediumAnxietyCount.value / totalAnxietyResults.value) * 100) : 0)
const lowAnxietyPercent = computed(() => totalAnxietyResults.value ? Math.round((lowAnxietyCount.value / totalAnxietyResults.value) * 100) : 0)

const highAnxietyStudents = computed(() => {
  const students = []
  allStudents.value.forEach(student => {
    const studentAnxietyResults = anxietyResults.value.filter(r => r.studentId === student.id)
    if (studentAnxietyResults.length > 0) {
      const lastResult = studentAnxietyResults[studentAnxietyResults.length - 1]
      if (lastResult.level === 'Высокий') {
        students.push({
          id: student.id,
          name: student.name,
          class: student.class,
          score: (lastResult.percentile || ((lastResult.score / lastResult.maxScore) * 100)).toFixed(0)
        })
      }
    }
  })
  return students
})

const stemPercent = 45
const artPercent = 20
const socialPercent = 22
const businessPercent = 13

const classNames = computed(() => {
  const classes = new Set(allStudents.value.map(s => s.class))
  return Array.from(classes).sort()
})

const classComparison = computed(() => {
  return classNames.value.map(className => {
    const classStudents = allStudents.value.filter(s => s.class === className)
    const classResults = allResults.value.filter(r => classStudents.some(s => s.id === r.studentId))
    const classAnxietyResults = anxietyResults.value.filter(r => classStudents.some(s => s.id === r.studentId))
    
    const highAnxietyInClass = classAnxietyResults.filter(r => r.level === 'Высокий').length

    return {
      class: className,
      studentsCount: classStudents.length,
      highAnxietyCount: highAnxietyInClass,
      completedTests: classResults.length
    }
  })
})

const anonymousResults = computed(() => allResults.value.slice())

const getAnonymousClass = (studentId) => {
  const student = allStudents.value.find(s => s.id === studentId)
  return student ? student.class : '-'
}

const getTestName = (testId) => {
  const test = testsStore.getTestById(testId)
  return test ? test.name : 'Неизвестный тест'
}
</script>
