import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useTaskStore = defineStore('task', () => {
  const tasks = ref([])
  const searchKeyword = ref('')
  const sortBy = ref('priority')
  const sortOrder = ref('desc')

  const loadTasks = () => {
    const savedTasks = localStorage.getItem('vue3-tasks')
    if (savedTasks) {
      try {
        tasks.value = JSON.parse(savedTasks)
      } catch (e) {
        tasks.value = []
      }
    }
  }

  const saveTasks = () => {
    localStorage.setItem('vue3-tasks', JSON.stringify(tasks.value))
  }

  watch(
    tasks,
    () => {
      saveTasks()
    },
    { deep: true }
  )

  loadTasks()

  const filteredTasks = computed(() => {
    let result = [...tasks.value]

    if (searchKeyword.value.trim()) {
      const keyword = searchKeyword.value.toLowerCase().trim()
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(keyword) ||
          (task.description && task.description.toLowerCase().includes(keyword))
      )
    }

    result.sort((a, b) => {
      let comparison = 0

      if (sortBy.value === 'priority') {
        const priorityOrder = { 高: 3, 中: 2, 低: 1 }
        comparison = priorityOrder[a.priority] - priorityOrder[b.priority]
      } else if (sortBy.value === 'dueDate') {
        if (a.dueDate && b.dueDate) {
          comparison = new Date(a.dueDate) - new Date(b.dueDate)
        } else if (a.dueDate) {
          comparison = -1
        } else if (b.dueDate) {
          comparison = 1
        }
      } else if (sortBy.value === 'createdAt') {
        comparison = new Date(a.createdAt) - new Date(b.createdAt)
      }

      return sortOrder.value === 'desc' ? -comparison : comparison
    })

    return result
  })

  const addTask = (taskData) => {
    const newTask = {
      id: Date.now().toString(),
      title: taskData.title,
      description: taskData.description || '',
      priority: taskData.priority || '中',
      status: taskData.status || '待处理',
      dueDate: taskData.dueDate || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    tasks.value.unshift(newTask)
    return newTask
  }

  const updateTask = (taskId, updates) => {
    const index = tasks.value.findIndex((task) => task.id === taskId)
    if (index !== -1) {
      tasks.value[index] = {
        ...tasks.value[index],
        ...updates,
        updatedAt: new Date().toISOString()
      }
    }
  }

  const deleteTask = (taskId) => {
    const index = tasks.value.findIndex((task) => task.id === taskId)
    if (index !== -1) {
      tasks.value.splice(index, 1)
    }
  }

  const toggleStatus = (taskId, remark = '') => {
    const task = tasks.value.find((t) => t.id === taskId)
    if (!task) return

    const statusFlow = ['待处理', '进行中', '已完成']
    const currentIndex = statusFlow.indexOf(task.status)
    const nextIndex = (currentIndex + 1) % statusFlow.length
    const nextStatus = statusFlow[nextIndex]

    const statusHistory = task.statusHistory || []
    statusHistory.push({
      fromStatus: task.status,
      toStatus: nextStatus,
      remark: remark || '',
      changedAt: new Date().toISOString()
    })

    updateTask(taskId, {
      status: nextStatus,
      statusHistory: statusHistory,
      lastStatusRemark: remark || ''
    })

    return nextStatus
  }

  const getTasksByStatus = (status) => {
    return filteredTasks.value.filter((task) => task.status === status)
  }

  const stats = computed(() => {
    const total = tasks.value.length
    const pending = tasks.value.filter((t) => t.status === '待处理').length
    const inProgress = tasks.value.filter((t) => t.status === '进行中').length
    const completed = tasks.value.filter((t) => t.status === '已完成').length

    return {
      total,
      pending,
      inProgress,
      completed
    }
  })

  return {
    tasks,
    filteredTasks,
    searchKeyword,
    sortBy,
    sortOrder,
    stats,
    addTask,
    updateTask,
    deleteTask,
    toggleStatus,
    getTasksByStatus,
    loadTasks,
    saveTasks
  }
})
