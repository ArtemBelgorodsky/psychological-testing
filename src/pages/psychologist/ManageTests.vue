<template>
  <div class="p-8">
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-4xl font-bold text-gray-800">Управление тестами</h1>
      <button
        @click="showAssignModal = true"
        class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition"
      >
        + Назначить тест
      </button>
    </div>

    <!-- Модальное окно для назначения теста -->
    <div v-if="showAssignModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-lg shadow-2xl max-w-md w-full p-8">
        <h2 class="text-2xl font-bold text-gray-800 mb-6">Назначить тест</h2>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Выберите тест</label>
            <select
              v-model="assignForm.testId"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">-- Выберите тест --</option>
              <option v-for="test in testsStore.tests" :key="test.id" :value="test.id">
                {{ test.name }}
              </option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Выберите класс</label>
            <select
              v-model="assignForm.class"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">-- Выберите класс --</option>
              <option v-for="className in classNames" :key="className" :value="className">
                {{ className }}
              </option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Дата окончания</label>
            <input
              v-model="assignForm.dueDate"
              type="date"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div class="flex gap-4 mt-6">
            <button
              @click="assignTest"
              class="flex-1 bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition"
            >
              Назначить
            </button>
            <button
              @click="showAssignModal = false"
              class="flex-1 bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition"
            >
              Отмена
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Модальное окно редактирования теста -->
    <div v-if="showEditModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-lg shadow-2xl max-w-2xl w-full p-8 overflow-y-auto max-h-[90vh]">
        <h2 class="text-2xl font-bold text-gray-800 mb-6">Редактировать тест</h2>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Название</label>
            <input
              v-model="editForm.name"
              type="text"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Описание</label>
            <textarea
              v-model="editForm.description"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Время на прохождение (мин)</label>
              <input
                v-model.number="editForm.duration"
                type="number"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div class="flex items-end">
              <div class="bg-gray-100 px-4 py-2 rounded-lg w-full">
                <span class="text-sm text-gray-600">Вопросов: </span>
                <span class="font-bold text-gray-800">{{ editForm.questions.length }}</span>
              </div>
            </div>
          </div>

          <!-- Редактирование вопросов -->
          <div class="mt-6">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-semibold text-gray-800">Вопросы</h3>
              <button
                @click="addQuestion"
                type="button"
                class="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-lg hover:bg-green-200"
              >
                + Добавить вопрос
              </button>
            </div>
            
            <div v-if="editForm.questions.length === 0" class="text-center py-4 text-gray-500">
              <p>Нет вопросов. Добавьте первый вопрос.</p>
            </div>
            
            <div v-else class="space-y-4 max-h-64 overflow-y-auto">
              <div v-for="(question, qIndex) in editForm.questions" :key="qIndex" class="border border-gray-200 rounded-lg p-4">
                <div class="flex items-start justify-between mb-2">
                  <span class="text-sm font-semibold text-gray-600">Вопрос {{ qIndex + 1 }}</span>
                  <button
                    @click="removeQuestion(qIndex)"
                    type="button"
                    class="text-red-500 hover:text-red-700 text-sm"
                  >
                    Удалить
                  </button>
                </div>
                <input
                  v-model="question.text"
                  type="text"
                  placeholder="Текст вопроса"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
                />
                <div class="space-y-2">
                  <div v-for="(option, oIndex) in question.options" :key="oIndex" class="flex items-center gap-2">
                    <input
                      v-model="question.options[oIndex]"
                      type="text"
                      :placeholder="`Вариант ${oIndex + 1}`"
                      class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="flex gap-4 mt-6">
            <button
              @click="saveEditTest"
              class="flex-1 bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition"
            >
              Сохранить
            </button>
            <button
              @click="showEditModal = false"
              class="flex-1 bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition"
            >
              Отмена
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Модальное окно просмотра результатов -->
    <div v-if="showResultsModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-lg shadow-2xl max-w-2xl w-full p-8 overflow-y-auto max-h-[90vh]">
        <h2 class="text-2xl font-bold text-gray-800 mb-6">Результаты тестирования</h2>
        
        <div v-if="testResults.length === 0" class="text-center py-8 text-gray-500">
          <p>Нет результатов для этого теста</p>
        </div>
        <div v-else class="space-y-3">
          <div v-for="result in testResults" :key="result.id" class="bg-gray-50 p-4 rounded-lg flex justify-between items-center">
            <div>
              <p class="font-semibold text-gray-800">{{ getStudentName(result.studentId) }}</p>
              <p class="text-sm text-gray-600">Дата: {{ result.completedAt }}</p>
            </div>
            <div class="text-right">
              <p class="text-xl font-bold" :class="result.level === 'Высокий' ? 'text-red-600' : result.level === 'Средний' ? 'text-yellow-600' : 'text-green-600'">
                {{ result.percentile }}%
              </p>
              <p class="text-sm text-gray-600">{{ result.level }}</p>
            </div>
          </div>
        </div>

        <button
          @click="showResultsModal = false"
          class="mt-6 w-full bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition"
        >
          Закрыть
        </button>
      </div>
    </div>

    <!-- Список тестов -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div
        v-for="test in testsStore.tests"
        :key="test.id"
        class="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
      >
        <div class="h-3 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
        <div class="p-6">
          <h3 class="text-lg font-bold text-gray-800 mb-2">{{ test.name }}</h3>
          <p class="text-gray-600 text-sm mb-4">{{ test.description }}</p>

          <div class="flex gap-4 text-sm text-gray-600 mb-4">
            <span>⏱️ {{ test.duration }} мин</span>
            <span>❓ {{ test.questionsCount }} вопросов</span>
          </div>

          <div class="bg-blue-50 rounded-lg p-3 mb-4">
            <p class="text-sm text-blue-800 font-semibold">
              📊 Назначено: {{ getTestAssignmentCount(test.id) }}
              <span class="text-xs text-blue-600">/ Завершено: {{ getTestCompletionCount(test.id) }}</span>
            </p>
          </div>

          <div class="flex gap-2">
            <button
              @click="editTest(test.id)"
              class="flex-1 bg-blue-100 text-blue-700 font-semibold py-2 px-4 rounded-lg hover:bg-blue-200 transition text-sm"
            >
              Редактировать
            </button>
            <button
              @click="viewResults(test.id)"
              class="flex-1 bg-green-100 text-green-700 font-semibold py-2 px-4 rounded-lg hover:bg-green-200 transition text-sm"
            >
              Результаты
            </button>
          </div>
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

const showAssignModal = ref(false)
const showEditModal = ref(false)
const showResultsModal = ref(false)
const assignForm = ref({
  testId: '',
  class: '',
  dueDate: ''
})
const editForm = ref({
  name: '',
  description: '',
  duration: 0,
  questions: []
})
const editingTestId = ref(null)
const testResults = ref([])

const allStudents = computed(() => authStore.getStudents())

const classNames = computed(() => {
  const classes = new Set(allStudents.value.map(s => s.class))
  return Array.from(classes).sort()
})

const getTestAssignmentCount = (testId) => {
  return testsStore.assignments.filter(a => a.testId === testId).length
}

const getTestCompletionCount = (testId) => {
  return testsStore.results.filter(r => r.testId === testId).length
}

const assignTest = () => {
  if (!assignForm.value.testId || !assignForm.value.class || !assignForm.value.dueDate) {
    alert('Заполните все поля')
    return
  }

  const studentIds = allStudents.value
    .filter(s => s.class === assignForm.value.class)
    .map(s => s.id)

  testsStore.assignTest(assignForm.value.testId, studentIds, assignForm.value.dueDate)

  assignForm.value = { testId: '', class: '', dueDate: '' }
  showAssignModal.value = false
  alert('Тест успешно назначен!')
}

const editTest = (testId) => {
  const test = testsStore.getTestById(testId)
  if (!test) return
  
  editingTestId.value = testId
  editForm.value = {
    name: test.name,
    description: test.description,
    duration: test.duration,
    questions: test.questions ? test.questions.map(q => ({
      id: q.id,
      text: q.text,
      options: [...q.options]
    })) : []
  }
  showEditModal.value = true
}

const addQuestion = () => {
  editForm.value.questions.push({
    id: Date.now(),
    text: '',
    options: ['', '', '', '']
  })
}

const removeQuestion = (index) => {
  editForm.value.questions.splice(index, 1)
}

const saveEditTest = () => {
  if (!editForm.value.name || !editForm.value.duration) {
    alert('Заполните все обязательные поля')
    return
  }

  const validQuestions = editForm.value.questions.filter(q => q.text.trim() !== '')

  testsStore.updateTest(editingTestId.value, {
    name: editForm.value.name,
    description: editForm.value.description,
    duration: editForm.value.duration,
    questionsCount: validQuestions.length,
    questions: validQuestions
  })
  showEditModal.value = false
  editingTestId.value = null
  alert('Тест успешно обновлен!')
}

const viewResults = (testId) => {
  testResults.value = testsStore.getResultsForTest(testId)
  showResultsModal.value = true
}

const getStudentName = (studentId) => {
  const student = allStudents.value.find(s => s.id === studentId)
  return student ? student.name : 'Неизвестный ученик'
}
</script>
