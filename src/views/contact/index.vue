<template>
  <MainLayout>
    <div class="contact-container">
      <h2 class="section-title">留言与联系</h2>
      
      <div class="contact-content">
        <!-- 联系表单 -->
        <el-card class="contact-card">
          <template #header>
            <div class="card-header">
              <el-icon><ChatDotRound /></el-icon>
              <span>联系表单</span>
            </div>
          </template>
          <el-form :model="form" :rules="rules" ref="formRef" label-width="80px">
            <el-form-item label="姓名" prop="name">
              <el-input v-model="form.name" placeholder="请输入您的姓名" />
            </el-form-item>
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="form.email" placeholder="请输入您的邮箱" />
            </el-form-item>
            <el-form-item label="企业名称" prop="company">
              <el-input v-model="form.company" placeholder="请输入您的企业名称" />
            </el-form-item>
            <el-form-item label="咨询内容" prop="content">
              <el-input v-model="form.content" type="textarea" :rows="4" placeholder="请输入您的咨询内容" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="submitForm" :loading="submitting">提交</el-button>
              <el-button @click="resetForm">重置</el-button>
            </el-form-item>
          </el-form>
        </el-card>

        <!-- 留言墙 -->
        <el-card class="contact-card">
          <template #header>
            <div class="card-header">
              <el-icon><ChatLineRound /></el-icon>
              <span>留言墙</span>
            </div>
          </template>
          <div class="message-list" v-loading="loading">
            <div v-for="message in paginatedMessages" :key="message.id" class="message-item">
              <div class="message-header">
                <span class="message-name">{{ message.name }}</span>
                <span class="message-time">{{ formatTime(message.createdAt) }}</span>
              </div>
              <div class="message-content">{{ message.content }}</div>
              <div v-if="message.company" class="message-company">企业：{{ message.company }}</div>
            </div>
            <el-empty v-if="paginatedMessages.length === 0" description="暂无留言，快来留言吧~" />
          </div>
          <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :page-sizes="[5, 10, 20]"
            layout="total, sizes, prev, pager, next, jumper"
            :total="total"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </el-card>

        <!-- 个人联系方式 -->
        <el-card class="contact-card">
          <template #header>
            <div class="card-header">
              <el-icon><Phone /></el-icon>
              <span>个人联系方式</span>
            </div>
          </template>
          <div class="contact-info">
            <div class="contact-item">
              <el-icon><ChatDotRound /></el-icon>
              <span>邮箱：lijinyong@example.com</span>
            </div>
            <div class="contact-item">
              <el-icon><Link /></el-icon>
              <span>微信：wechat_example</span>
            </div>
            <div class="contact-item">
              <el-icon><Promotion /></el-icon>
              <span>GitHub：<a href="https://github.com" target="_blank">github.com/username</a></span>
            </div>
            <div class="contact-item">
              <el-icon><Link /></el-icon>
              <span>LinkedIn：<a href="https://linkedin.com" target="_blank">linkedin.com/in/username</a></span>
            </div>
            <div class="contact-item">
              <el-icon><Briefcase /></el-icon>
              <span>求职平台：<a href="https://www.zhaopin.com" target="_blank">智联招聘</a> | <a href="https://www.lagou.com" target="_blank">拉勾网</a></span>
            </div>
          </div>
        </el-card>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import MainLayout from '@/components/layout/MainLayout.vue'
import { ChatDotRound, ChatLineRound, Phone, Promotion, Link, Briefcase } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { messagesData } from '@/api/data/staticData.js'

// 加载状态
const loading = ref(false)
const submitting = ref(false)

// 表单数据
const form = ref({
  name: '',
  email: '',
  company: '',
  content: ''
})

// 表单验证规则
const rules = {
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  content: [
    { required: true, message: '请输入咨询内容', trigger: 'blur' }
  ]
}

// 表单引用
const formRef = ref(null)

// 留言数据
const messages = ref([])

// 分页数据
const currentPage = ref(1)
const pageSize = ref(5)
const total = ref(0)

// 分页后的留言数据
const paginatedMessages = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return messages.value.slice(start, end)
})

// 从 localStorage 加载留言，如果没有则使用静态数据
const loadMessages = () => {
  const saved = localStorage.getItem('messages')
  if (saved) {
    messages.value = JSON.parse(saved)
  } else {
    // 使用静态数据作为初始留言
    messages.value = messagesData.map(m => ({
      ...m,
      createdAt: m.createdAt instanceof Date ? m.createdAt.toISOString() : m.createdAt
    }))
    saveMessages()
  }
  total.value = messages.value.length
}

// 保存留言到 localStorage
const saveMessages = () => {
  localStorage.setItem('messages', JSON.stringify(messages.value))
}

// 获取留言列表
const fetchMessages = async () => {
  loading.value = true
  try {
    loadMessages()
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

// 格式化时间
const formatTime = (time) => {
  if (!time) return ''
  const date = new Date(time)
  return date.toLocaleString('zh-CN')
}

// 提交表单
const submitForm = async () => {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return
  
  submitting.value = true
  try {
    const newMessage = {
      id: Date.now(),
      name: form.value.name,
      email: form.value.email,
      company: form.value.company,
      content: form.value.content,
      status: 'approved',
      createdAt: new Date().toISOString()
    }
    messages.value.unshift(newMessage)
    saveMessages()
    ElMessage.success('留言提交成功，我们会尽快回复您！')
    resetForm()
    fetchMessages()
  } catch (error) {
    ElMessage.error(error.message || '提交失败')
  } finally {
    submitting.value = false
  }
}

// 重置表单
const resetForm = () => {
  formRef.value.resetFields()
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
.contact-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section-title {
  text-align: center;
  margin-bottom: 20px;
  font-size: 32px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.contact-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.contact-card {
  margin-bottom: 20px;
  background: rgba(26, 26, 46, 0.8);
  border: 1px solid rgba(79, 172, 254, 0.2);
  border-radius: 12px;
}

.contact-card:hover {
  border-color: rgba(79, 172, 254, 0.4);
  box-shadow: 0 0 20px rgba(79, 172, 254, 0.1);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
}

.card-header .el-icon {
  color: #4facfe;
}

.message-list {
  margin-bottom: 20px;
}

.message-item {
  padding: 15px;
  border-bottom: 1px solid rgba(79, 172, 254, 0.1);
  transition: all 0.3s ease;
}

.message-item:hover {
  background: rgba(79, 172, 254, 0.05);
}

.message-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.message-name {
  font-weight: 600;
  color: #4facfe;
}

.message-time {
  color: #b0b0b0;
  font-size: 12px;
}

.message-content {
  line-height: 1.6;
  color: #e0e0e0;
}

.message-company {
  margin-top: 8px;
  font-size: 12px;
  color: #b0b0b0;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: #e0e0e0;
}

.contact-item .el-icon {
  color: #4facfe;
}

.contact-item a {
  color: #4facfe;
  text-decoration: none;
  transition: all 0.3s ease;
}

.contact-item a:hover {
  color: #00f2fe;
  text-decoration: underline;
}

/* 分页组件深色样式 */
:deep(.el-pagination) {
  --el-pagination-button-color: #e0e0e0;
  --el-pagination-hover-color: #4facfe;
  --el-pagination-font-size: 14px;
}

:deep(.el-pagination .el-pager li) {
  background: rgba(26, 26, 46, 0.6);
  color: #e0e0e0;
  border: 1px solid rgba(79, 172, 254, 0.2);
  border-radius: 4px;
  margin: 0 4px;
  transition: all 0.3s ease;
}

:deep(.el-pagination .el-pager li:hover) {
  background: rgba(79, 172, 254, 0.2);
  border-color: rgba(79, 172, 254, 0.4);
  color: #4facfe;
}

:deep(.el-pagination .el-pager li.is-active) {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border-color: transparent;
  color: #ffffff;
}

:deep(.el-pagination .btn-prev),
:deep(.el-pagination .btn-next) {
  background: rgba(26, 26, 46, 0.6);
  border: 1px solid rgba(79, 172, 254, 0.2);
  border-radius: 4px;
  color: #e0e0e0;
  transition: all 0.3s ease;
}

:deep(.el-pagination .btn-prev:hover),
:deep(.el-pagination .btn-next:hover) {
  background: rgba(79, 172, 254, 0.2);
  border-color: rgba(79, 172, 254, 0.4);
  color: #4facfe;
}

:deep(.el-pagination__total) {
  color: #b0b0b0;
}

:deep(.el-pagination__jump) {
  color: #b0b0b0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .section-title {
    font-size: 28px;
  }
  
  .contact-card {
    margin-bottom: 15px;
  }
  
  .card-header {
    font-size: 16px;
  }
}
</style>
