<template>
  <div class="messages-container">
    <el-card class="messages-card">
      <template #header>
        <div class="card-header">
          <el-icon><Message /></el-icon>
          <span>留言管理</span>
        </div>
      </template>
      <el-table :data="messages" style="width: 100%" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="姓名" width="120" />
        <el-table-column prop="email" label="邮箱" width="200" />
        <el-table-column prop="company" label="企业名称" width="150" />
        <el-table-column prop="content" label="留言内容" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === 'approved' ? 'success' : 'warning'">
              {{ scope.row.status === 'approved' ? '已审核' : '待审核' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="创建时间" width="180" />
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <el-button 
              type="primary" 
              size="small" 
              @click="toggleStatus(scope.row)"
              :loading="updatingId === scope.row.id"
            >
              {{ scope.row.status === 'approved' ? '取消审核' : '审核通过' }}
            </el-button>
            <el-button type="danger" size="small" @click="deleteMessage(scope.row.id)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[5, 10, 20]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        style="margin-top: 20px;"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Message } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { get, put, del } from '@/api/request.js'

// 加载状态
const loading = ref(false)
const updatingId = ref(null)

// 留言数据
const messages = ref([])

// 分页数据
const currentPage = ref(1)
const pageSize = ref(5)
const total = ref(0)

// 获取留言列表
const fetchMessages = async () => {
  loading.value = true
  try {
    const res = await get('/admin/messages')
    messages.value = res
    total.value = res.length
  } catch (error) {
    ElMessage.error(error.message || '获取留言列表失败')
  } finally {
    loading.value = false
  }
}

// 初始化数据
onMounted(() => {
  fetchMessages()
})

// 切换留言状态
const toggleStatus = async (row) => {
  updatingId.value = row.id
  try {
    const newStatus = row.status === 'approved' ? 'pending' : 'approved'
    await put(`/admin/messages/${row.id}`, { status: newStatus })
    row.status = newStatus
    ElMessage.success('留言状态更新成功')
  } catch (error) {
    ElMessage.error(error.message || '更新失败')
  } finally {
    updatingId.value = null
  }
}

// 删除留言
const deleteMessage = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除这条留言吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await del(`/admin/messages/${id}`)
    ElMessage.success('留言删除成功')
    fetchMessages()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '删除失败')
    }
  }
}

// 处理分页大小变化
const handleSizeChange = (size) => {
  pageSize.value = size
  // 实际项目中应该重新获取数据
}

// 处理当前页变化
const handleCurrentChange = (current) => {
  currentPage.value = current
  // 实际项目中应该重新获取数据
}
</script>

<style scoped>
.messages-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.messages-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: bold;
}
</style>
