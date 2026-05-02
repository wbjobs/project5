<template>
  <div class="task-list-container">
    <div class="task-stats">
      <el-row :gutter="16">
        <el-col :xs="12" :sm="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-value" style="color: #409eff;">{{ taskStore.stats.total }}</div>
              <div class="stat-label">总任务</div>
            </div>
          </el-card>
        </el-col>
        <el-col :xs="12" :sm="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-value" style="color: #909399;">{{ taskStore.stats.pending }}</div>
              <div class="stat-label">待处理</div>
            </div>
          </el-card>
        </el-col>
        <el-col :xs="12" :sm="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-value" style="color: #e6a23c;">{{ taskStore.stats.inProgress }}</div>
              <div class="stat-label">进行中</div>
            </div>
          </el-card>
        </el-col>
        <el-col :xs="12" :sm="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-value" style="color: #67c23a;">{{ taskStore.stats.completed }}</div>
              <div class="stat-label">已完成</div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <el-tabs v-model="activeTab" class="task-tabs">
      <el-tab-pane label="全部任务" name="all">
        <div class="task-section">
          <TaskCard
            v-for="task in taskStore.filteredTasks"
            :key="task.id"
            :task="task"
            @edit="handleEdit"
          />
          <el-empty v-if="taskStore.filteredTasks.length === 0" description="暂无任务" />
        </div>
      </el-tab-pane>

      <el-tab-pane label="待处理" name="pending">
        <div class="task-section">
          <TaskCard
            v-for="task in pendingTasks"
            :key="task.id"
            :task="task"
            @edit="handleEdit"
          />
          <el-empty v-if="pendingTasks.length === 0" description="暂无待处理任务" />
        </div>
      </el-tab-pane>

      <el-tab-pane label="进行中" name="inProgress">
        <div class="task-section">
          <TaskCard
            v-for="task in inProgressTasks"
            :key="task.id"
            :task="task"
            @edit="handleEdit"
          />
          <el-empty v-if="inProgressTasks.length === 0" description="暂无进行中任务" />
        </div>
      </el-tab-pane>

      <el-tab-pane label="已完成" name="completed">
        <div class="task-section">
          <TaskCard
            v-for="task in completedTasks"
            :key="task.id"
            :task="task"
            @edit="handleEdit"
          />
          <el-empty v-if="completedTasks.length === 0" description="暂无已完成任务" />
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTaskStore } from '../stores/taskStore'
import TaskCard from './TaskCard.vue'

const taskStore = useTaskStore()
const emit = defineEmits(['edit'])

const activeTab = ref('all')

const pendingTasks = computed(() => taskStore.getTasksByStatus('待处理'))
const inProgressTasks = computed(() => taskStore.getTasksByStatus('进行中'))
const completedTasks = computed(() => taskStore.getTasksByStatus('已完成'))

const handleEdit = (task) => {
  emit('edit', task)
}
</script>

<style scoped>
.task-list-container {
  width: 100%;
}

.task-stats {
  margin-bottom: 24px;
}

.stat-card {
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
}

.stat-content {
  padding: 8px 0;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  line-height: 1.2;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-top: 4px;
}

.task-tabs {
  background-color: #fff;
  border-radius: 8px;
  padding: 0 16px;
}

.task-section {
  padding: 16px 0;
  min-height: 200px;
}

@media (max-width: 768px) {
  .stat-value {
    font-size: 24px;
  }

  .stat-label {
    font-size: 12px;
  }

  .task-tabs {
    padding: 0 8px;
  }

  .task-section {
    padding: 8px 0;
  }
}
</style>
