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
              <el-input v-model="form.content" type="textarea" rows="4" placeholder="请输入您的咨询内容" />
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
            <div v-for="message in messages" :key="message.id" class="message-item">
              <div class="message-header">
                <span class="message-name">{{ message.name }}</span>
                <span class="message-time">{{ formatTime(message.createdAt) }}</span>
              </div>
              <div class="message-content">{{ message.content }}</div>
              <div v-if="message.company" class="message-company">企业：{{ message.company }}</div>
            </div>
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
              <span>邮箱：example@example.com</span>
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
import { ref, onMounted } from 'vue'
import MainLayout from '@/components/layout/MainLayout.vue'
import { ChatDotRound, ChatLineRound, Phone, Promotion, Link, Briefcase } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { get, post } from '@/api/request.js'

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

// 获取留言列表
const fetchMessages = async () => {
  loading.value = true
  try {
    const res = await get('/messages')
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
    await post('/messages', form.value)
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
  color: #333;
}

.contact-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.contact-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: bold;
}

.message-list {
  margin-bottom: 20px;
}

.message-item {
  padding: 15px;
  border-bottom: 1px solid #eee;
}

.message-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.message-name {
  font-weight: bold;
}

.message-time {
  color: #999;
  font-size: 12px;
}

.message-content {
  line-height: 1.6;
  color: #333;
}

.message-company {
  margin-top: 8px;
  font-size: 12px;
  color: #666;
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
}

.contact-item a {
  color: #409EFF;
  text-decoration: none;
}

.contact-item a:hover {
  text-decoration: underline;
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
