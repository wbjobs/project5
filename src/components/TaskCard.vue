<template>
  <el-card class="task-card" :class="{ 'task-completed': task.status === '已完成' }">
    <div class="task-header">
      <div class="task-title-row">
        <el-tag :type="getStatusType(task.status)" size="small" class="status-tag">
          {{ task.status }}
        </el-tag>
        <span class="task-title" :class="{ 'title-completed': task.status === '已完成' }">
          {{ task.title }}
        </span>
      </div>
      <div class="task-actions">
        <el-button type="primary" size="small" @click="handleToggleStatus" title="切换状态">
          <el-icon><Right /></el-icon>
          <span class="btn-text">切换状态</span>
        </el-button>
        <el-button type="primary" link size="small" @click="handleEdit" title="编辑">
          <el-icon><Edit /></el-icon>
        </el-button>
        <el-button type="danger" link size="small" @click="handleDelete" title="删除">
          <el-icon><Delete /></el-icon>
        </el-button>
      </div>
    </div>

    <div v-if="task.description" class="task-description">
      {{ task.description }}
    </div>

    <div class="task-footer">
      <div class="task-meta">
        <el-tag :type="getPriorityType(task.priority)" size="small" effect="light">
          优先级: {{ task.priority }}
        </el-tag>
        <el-tag v-if="task.dueDate" :type="getDueDateType(task.dueDate)" size="small" effect="light">
          <el-icon><Calendar /></el-icon>
          {{ formatDate(task.dueDate) }}
        </el-tag>
      </div>
      <div class="task-time">
        <span class="time-text">创建于: {{ formatDateTime(task.createdAt) }}</span>
      </div>
    </div>
  </el-card>
</template>

<script setup>
import { computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Right, Edit, Delete, Calendar } from '@element-plus/icons-vue'
import { useTaskStore } from '../stores/taskStore'

const props = defineProps({
  task: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['edit'])

const taskStore = useTaskStore()

const getStatusType = (status) => {
  const types = {
    '待处理': 'info',
    '进行中': 'warning',
    '已完成': 'success'
  }
  return types[status] || 'info'
}

const getPriorityType = (priority) => {
  const types = {
    '高': 'danger',
    '中': 'warning',
    '低': 'success'
  }
  return types[priority] || 'info'
}

const getDueDateType = (dueDate) => {
  if (props.task.status === '已完成') {
    return 'success'
  }
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due = new Date(dueDate)
  due.setHours(0, 0, 0, 0)
  
  if (due < today) {
    return 'danger'
  } else if (due.getTime() === today.getTime()) {
    return 'warning'
  }
  return 'info'
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
}

const formatDateTime = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const handleToggleStatus = async () => {
  const nextStatus = getNextStatus(props.task.status)
  
  try {
    const { value } = await ElMessageBox.prompt(
      `将任务从 "${props.task.status}" 切换为 "${nextStatus}"`,
      '状态切换确认',
      {
        confirmButtonText: '确认切换',
        cancelButtonText: '取消',
        inputPlaceholder: '请输入状态变更备注（可选）',
        inputPattern: /.*/,
        inputErrorMessage: '请输入有效的备注内容',
        inputValue: '',
        type: 'info'
      }
    )
    
    const remark = value || ''
    const finalStatus = taskStore.toggleStatus(props.task.id, remark)
    ElMessage.success(`状态已切换为: ${finalStatus}${remark ? `（备注：${remark}）` : ''}`)
  } catch {
    // 用户取消
  }
}

const getNextStatus = (currentStatus) => {
  const statusFlow = ['待处理', '进行中', '已完成']
  const currentIndex = statusFlow.indexOf(currentStatus)
  return statusFlow[(currentIndex + 1) % statusFlow.length]
}

const handleEdit = () => {
  emit('edit', props.task)
}

const handleDelete = async () => {
  try {
    await ElMessageBox.confirm('确定要删除这个任务吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    taskStore.deleteTask(props.task.id)
    ElMessage.success('任务已删除')
  } catch {
    // 用户取消
  }
}
</script>

<style scoped>
.task-card {
  margin-bottom: 16px;
  transition: all 0.3s ease;
}

.task-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.task-completed {
  opacity: 0.7;
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.task-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
}

.status-tag {
  flex-shrink: 0;
}

.task-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  word-break: break-word;
}

.title-completed {
  text-decoration: line-through;
  color: #909399;
}

.task-actions {
  display: flex;
  gap: 4px;
  flex-shrink: 0;
  margin-left: 12px;
  align-items: center;
}

.btn-text {
  margin-left: 4px;
}

.task-description {
  color: #606266;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 12px;
  padding: 8px 12px;
  background-color: #f5f7fa;
  border-radius: 4px;
}

.task-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid #ebeef5;
}

.task-meta {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.task-time {
  flex-shrink: 0;
}

.time-text {
  font-size: 12px;
  color: #909399;
}

@media (max-width: 768px) {
  .task-header {
    flex-direction: column;
    gap: 8px;
  }

  .task-actions {
    margin-left: 0;
    align-self: flex-end;
  }

  .task-footer {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
