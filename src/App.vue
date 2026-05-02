<template>
  <div class="app-container">
    <el-container class="main-container">
      <el-header class="app-header">
        <div class="header-content">
          <div class="logo-section">
            <el-icon class="logo-icon"><Document /></el-icon>
            <h1 class="app-title">任务管理系统</h1>
          </div>
          <div class="header-actions">
            <el-button type="primary" @click="openAddDialog">
              <el-icon><Plus /></el-icon>
              <span class="btn-text">添加任务</span>
            </el-button>
          </div>
        </div>
      </el-header>

      <el-main class="app-main">
        <div class="toolbar-section">
          <el-card class="toolbar-card" shadow="never">
            <el-row :gutter="16" justify="space-between" align="middle">
              <el-col :xs="24" :sm="12" :md="8">
                <el-input
                  v-model="taskStore.searchKeyword"
                  placeholder="搜索任务标题或描述..."
                  clearable
                  prefix-icon="Search"
                  style="width: 100%"
                />
              </el-col>
              <el-col :xs="24" :sm="12" :md="10" class="sort-controls">
                <span class="sort-label">排序方式：</span>
                <el-select v-model="taskStore.sortBy" placeholder="选择排序字段" size="small">
                  <el-option label="优先级" value="priority" />
                  <el-option label="截止日期" value="dueDate" />
                  <el-option label="创建时间" value="createdAt" />
                </el-select>
                <el-button-group>
                  <el-button
                    :type="taskStore.sortOrder === 'desc' ? 'primary' : 'default'"
                    size="small"
                    @click="taskStore.sortOrder = 'desc'"
                  >
                    <el-icon><ArrowDown /></el-icon>
                    降序
                  </el-button>
                  <el-button
                    :type="taskStore.sortOrder === 'asc' ? 'primary' : 'default'"
                    size="small"
                    @click="taskStore.sortOrder = 'asc'"
                  >
                    <el-icon><ArrowUp /></el-icon>
                    升序
                  </el-button>
                </el-button-group>
              </el-col>
            </el-row>
          </el-card>
        </div>

        <TaskList @edit="handleEditTask" />
      </el-main>

      <el-footer class="app-footer">
        <p>Vue3 + Vite + Pinia + Element Plus 任务管理系统</p>
      </el-footer>
    </el-container>

    <TaskForm
      v-model:visible="dialogVisible"
      :edit-task="editingTask"
      @success="handleFormSuccess"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTaskStore } from './stores/taskStore'
import { Document, Plus, Search, ArrowDown, ArrowUp } from '@element-plus/icons-vue'
import TaskList from './components/TaskList.vue'
import TaskForm from './components/TaskForm.vue'

const taskStore = useTaskStore()

const dialogVisible = ref(false)
const editingTask = ref(null)

const openAddDialog = () => {
  editingTask.value = null
  dialogVisible.value = true
}

const handleEditTask = (task) => {
  editingTask.value = { ...task }
  dialogVisible.value = true
}

const handleFormSuccess = () => {
  editingTask.value = null
}
</script>

<style scoped>
.app-container {
  width: 100%;
  min-height: 100vh;
  background-color: #f5f7fa;
}

.main-container {
  min-height: 100vh;
  flex-direction: column;
}

.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 0;
  height: auto;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  font-size: 32px;
  color: #fff;
}

.app-title {
  color: #fff;
  font-size: 24px;
  font-weight: 600;
  margin: 0;
}

.header-actions {
  flex-shrink: 0;
}

.btn-text {
  margin-left: 4px;
}

.app-main {
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  padding: 24px;
  flex: 1;
}

.toolbar-section {
  margin-bottom: 24px;
}

.toolbar-card {
  border-radius: 8px;
}

.sort-controls {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.sort-label {
  color: #606266;
  font-size: 14px;
  white-space: nowrap;
}

.app-footer {
  background-color: #fff;
  border-top: 1px solid #ebeef5;
  padding: 16px 24px;
  text-align: center;
  color: #909399;
  font-size: 14px;
  height: auto;
}

.app-footer p {
  margin: 0;
}

@media (max-width: 768px) {
  .header-content {
    padding: 12px 16px;
    flex-direction: column;
    align-items: flex-start;
  }

  .app-title {
    font-size: 20px;
  }

  .logo-icon {
    font-size: 28px;
  }

  .header-actions {
    width: 100%;
  }

  .header-actions .el-button {
    width: 100%;
  }

  .app-main {
    padding: 16px;
  }

  .sort-controls {
    margin-top: 16px;
    width: 100%;
  }

  .sort-label {
    width: 100%;
    margin-bottom: 8px;
  }

  .toolbar-card .el-col {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .sort-controls {
    flex-direction: column;
    align-items: stretch;
  }

  .sort-controls .el-select {
    width: 100%;
  }

  .sort-controls .el-button-group {
    width: 100%;
  }

  .sort-controls .el-button-group .el-button {
    flex: 1;
  }
}
</style>
