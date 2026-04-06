// Вспомогательные функции для приложения

export const getRoleLabel = (role) => {
  const labels = {
    student: 'Ученик',
    psychologist: 'Психолог',
    admin: 'Администратор'
  }
  return labels[role] || role
}

export const formatDate = (date) => {
  if (!date) return '-'
  const d = new Date(date)
  return d.toLocaleDateString('ru-RU')
}

export const calculatePercentage = (score, maxScore) => {
  if (maxScore === 0) return 0
  return Math.round((score / maxScore) * 100)
}

export const getLevelColor = (level) => {
  switch (level) {
    case 'Высокий':
      return 'text-red-600'
    case 'Средний':
      return 'text-yellow-600'
    case 'Низкий':
      return 'text-green-600'
    default:
      return 'text-gray-600'
  }
}

export const getLevelBgColor = (level) => {
  switch (level) {
    case 'Высокий':
      return 'bg-red-100 text-red-800'
    case 'Средний':
      return 'bg-yellow-100 text-yellow-800'
    case 'Низкий':
      return 'bg-green-100 text-green-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}
