<template>
  <div class="projects-container">
    <el-card class="projects-card">
      <template #header>
        <div class="card-header">
          <el-icon><Document /></el-icon>
          <span>项目管理</span>
          <el-button type="primary" size="small" @click="openAddDialog" style="margin-left: auto;">
            <el-icon><Plus /></el-icon> 添加项目
          </el-button>
        </div>
      </template>
      <el-table :data="projects" style="width: 100%" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="项目名称" />
        <el-table-column prop="period" label="项目周期" width="150" />
        <el-table-column prop="result" label="项目成果" width="150" />
        <el-table-column prop="category" label="项目分类" width="120" />
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <el-button type="primary" size="small" @click="openEditDialog(scope.row)">
              编辑
            </el-button>
            <el-button type="danger" size="small" @click="deleteProject(scope.row.id)">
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

    <!-- 添加/编辑项目对话框 -->
    <el-dialog
      :title="dialogTitle"
      v-model="dialogVisible"
      width="500px"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-width="80px">
        <el-form-item label="项目名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入项目名称" />
        </el-form-item>
        <el-form-item label="项目周期" prop="period">
          <el-input v-model="form.period" placeholder="请输入项目周期" />
        </el-form-item>
        <el-form-item label="核心技术" prop="tech">
          <el-input v-model="form.tech" placeholder="请输入核心技术，如：Python, SQL, Power BI" />
        </el-form-item>
        <el-form-item label="项目成果" prop="result">
          <el-input v-model="form.result" placeholder="请输入项目成果" />
        </el-form-item>
        <el-form-item label="项目分类" prop="category">
          <el-select v-model="form.category" placeholder="请选择项目分类">
            <el-option label="电商数据分析" value="电商数据分析" />
            <el-option label="用户运营分析" value="用户运营分析" />
            <el-option label="市场调研分析" value="市场调研分析" />
            <el-option label="业务复盘分析" value="业务复盘分析" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目描述" prop="description">
          <el-input v-model="form.description" type="textarea" rows="3" placeholder="请输入项目描述" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitForm" :loading="submitting">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Document, Plus } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { get, post, put, del } from '@/api/request.js'

// 加载状态
const loading = ref(false)
const submitting = ref(false)

// 项目数据
const projects = ref([])

// 分页数据
const currentPage = ref(1)
const pageSize = ref(5)
const total = ref(0)

// 对话框数据
const dialogVisible = ref(false)
const dialogTitle = ref('添加项目')
const isEdit = ref(false)
const form = ref({
  id: null,
  name: '',
  period: '',
  tech: '',
  result: '',
  category: '',
  description: ''
})

// 表单验证规则
const rules = {
  name: [
    { required: true, message: '请输入项目名称', trigger: 'blur' }
  ],
  period: [
    { required: true, message: '请输入项目周期', trigger: 'blur' }
  ],
  tech: [
    { required: true, message: '请输入核心技术', trigger: 'blur' }
  ],
  result: [
    { required: true, message: '请输入项目成果', trigger: 'blur' }
  ],
  category: [
    { required: true, message: '请选择项目分类', trigger: 'change' }
  ],
  description: [
    { required: true, message: '请输入项目描述', trigger: 'blur' }
  ]
}

// 表单引用
const formRef = ref(null)

// 获取项目列表
const fetchProjects = async () => {
  loading.value = true
  try {
    const res = await get('/admin/projects')
    projects.value = res
    total.value = res.length
  } catch (error) {
    ElMessage.error(error.message || '获取项目列表失败')
  } finally {
    loading.value = false
  }
}

// 初始化数据
onMounted(() => {
  fetchProjects()
})

// 打开添加项目对话框
const openAddDialog = () => {
  dialogTitle.value = '添加项目'
  isEdit.value = false
  form.value = {
    id: null,
    name: '',
    period: '',
    tech: '',
    result: '',
    category: '',
    description: ''
  }
  dialogVisible.value = true
}

// 打开编辑项目对话框
const openEditDialog = (row) => {
  dialogTitle.value = '编辑项目'
  isEdit.value = true
  form.value = { ...row }
  dialogVisible.value = true
}

// 提交表单
const submitForm = async () => {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return
  
  submitting.value = true
  try {
    if (isEdit.value) {
      // 更新项目
      await put(`/projects/${form.value.id}`, form.value)
      ElMessage.success('项目更新成功')
    } else {
      // 添加项目
      await post('/admin/projects', form.value)
      ElMessage.success('项目添加成功')
    }
    dialogVisible.value = false
    fetchProjects()
  } catch (error) {
    ElMessage.error(error.message || '保存失败')
  } finally {
    submitting.value = false
  }
}

// 删除项目
const deleteProject = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除这个项目吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await del(`/projects/${id}`)
    ElMessage.success('项目删除成功')
    fetchProjects()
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
.projects-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.projects-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: bold;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
