<template>
  <div class="p-8">
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-4xl font-bold text-gray-800">Управление тестами</h1>
      <button
        @click="openCreateModal"
        class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition"
      >
        + Создать тест
      </button>
    </div>

    <!-- Модальное окно создания теста -->
    <div v-if="showCreateTestModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-lg shadow-2xl max-w-md w-full p-8 overflow-y-auto max-h-[90vh]">
        <h2 class="text-2xl font-bold text-gray-800 mb-6">Создать новый тест</h2>

        <div class="space-y-4">
          <input
            v-model="newTestForm.name"
            type="text"
            placeholder="Название теста"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            v-model="newTestForm.description"
            placeholder="Описание"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
          <select
            v-model="newTestForm.type"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Выберите тип</option>
            <option value="anxiety">Тест на тревожность</option>
            <option value="career">Тест на склонности</option>
            <option value="selfesteem">Тест на самооценку</option>
          </select>
          <input
            v-model.number="newTestForm.duration"
            type="number"
            placeholder="Время на прохождение в мин."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div class="flex gap-4 mt-6">
            <button
              @click="showCreateTestModal = false"
              class="flex-1 bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition"
            >
              Отмена
            </button>
            <button
              @click="createTest"
              class="flex-1 bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition"
            >
              Создать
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

    <!-- Список тестов -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div
        v-for="test in testsStore.tests"
        :key="test.id"
        class="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
      >
        <div class="h-3 bg-gradient-to-r from-orange-500 to-red-600"></div>
        <div class="p-6">
          <h3 class="text-lg font-bold text-gray-800 mb-2">{{ test.name }}</h3>
          <p class="text-gray-600 text-sm mb-4">{{ test.description }}</p>

          <div class="space-y-2 text-sm text-gray-600 mb-4">
            <p>⏱️ <span class="font-semibold">Время на прохождение:</span> {{ test.duration }} мин</p>
            <p>❓ <span class="font-semibold">Вопросов:</span> {{ test.questionsCount }}</p>
            <p>📅 <span class="font-semibold">Создан:</span> {{ test.createdAt }}</p>
          </div>

          <!-- Статус -->
          <div class="mb-4">
            <span :class="test.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'" class="px-3 py-1 rounded-full text-sm font-semibold">
              {{ test.status === 'active' ? '✓ Активен' : 'Неактивен' }}
            </span>
          </div>

          <!-- Действия -->
          <div class="flex gap-2">
            <button
              @click="editTest(test.id)"
              class="flex-1 bg-blue-100 text-blue-700 font-semibold py-2 px-4 rounded-lg hover:bg-blue-200 transition text-sm"
            >
              Редактировать
            </button>
            <button
              @click="deleteTest(test.id)"
              class="flex-1 bg-red-100 text-red-700 font-semibold py-2 px-4 rounded-lg hover:bg-red-200 transition text-sm"
            >
              Удалить
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTestsStore } from '../../stores/testsStore'

const testsStore = useTestsStore()

const showCreateTestModal = ref(false)
const showEditModal = ref(false)
const newTestForm = ref({
  name: '',
  description: '',
  type: '',
  duration: 0
})
const editForm = ref({
  name: '',
  description: '',
  duration: 0,
  questions: []
})
const editingTestId = ref(null)

const openCreateModal = () => {
  newTestForm.value = { name: '', description: '', type: '', duration: 0 }
  showCreateTestModal.value = true
}

const createTest = () => {
  if (!newTestForm.value.name || !newTestForm.value.type || !newTestForm.value.duration) {
    alert('Заполните все обязательные поля')
    return
  }
  
  testsStore.createTest({
    name: newTestForm.value.name,
    description: newTestForm.value.description,
    type: newTestForm.value.type,
    duration: newTestForm.value.duration,
    questionsCount: 0,
    questions: []
  })
  
  showCreateTestModal.value = false
  newTestForm.value = { name: '', description: '', type: '', duration: 0 }
  alert('Тест успешно создан!')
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

const deleteTest = (testId) => {
  if (confirm('Вы уверены? Это действие нельзя отменить.')) {
    testsStore.deleteTest(testId)
    alert('Тест удален!')
  }
}
</script>
