<template>
  <div class="department-admin">
    <!-- 查询区域 -->
    <el-card style="margin-bottom: 10px">
      <el-row :gutter="10">
        <el-col :span="8">
          <el-form-item label="科室名称">
            <el-input
              v-model="queryParams.departmentName"
              placeholder="请输入科室名称"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="科室简介">
            <el-input
              v-model="queryParams.departmentDescription"
              placeholder="请输入科室简介"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item>
            <el-button @click="resetQuery">重置</el-button>
            <el-button type="primary" @click="getDepartmentList"
              >查询</el-button
            >
            <el-button type="primary" @click="showAddDialog" :icon="Promotion">
              添加新科室
            </el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-card>

    <!-- 科室列表表格 -->
    <el-card>
      <el-table :data="departmentList" style="width: 100%" :loading="loading">
        <el-table-column prop="departmentName" label="科室名称" />
        <el-table-column
          prop="departmentDescription"
          label="科室简介"
          width="300px"
          show-overflow-tooltip
        />
        <el-table-column prop="createTime" label="创建时间" />
        <el-table-column prop="updateTime" label="更新时间" />
        <el-table-column label="操作" width="200px">
          <template #default="{ row }">
            <el-button type="primary" @click="showEditDialog(row.id)"
              >修改
            </el-button>
            <el-popconfirm
              title="你确定要删除该科室吗？"
              @confirm="deleteDepartment(row)"
              @cancel="cancelEvent"
            >
              <template #reference>
                <el-button type="danger">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <el-pagination
        style="margin-top: 20px"
        background
        layout="total, sizes, prev, pager, next, jumper"
        :page-sizes="[5, 10, 15, 20]"
        :current-page="paginationConfig.current"
        :total="paginationConfig.total"
        :page-size="paginationConfig.pageSize"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </el-card>

    <!-- 修改科室的对话框 -->
    <el-dialog
      title="修改科室"
      v-model="editDialogVisible"
      width="50%"
      @close="resetEditField(editFormRef)"
    >
      <el-form :model="editForm" ref="editFormRef" label-width="100px">
        <el-form-item label="科室名称" prop="departmentName">
          <el-input v-model="editForm.departmentName" />
        </el-form-item>
        <el-form-item label="科室简介" prop="departmentDescription">
          <el-input type="textarea" v-model="editForm.departmentDescription" />
        </el-form-item>
      </el-form>
      <span class="dialog-footer">
        <slot name="footer">
          <el-button @click="resetEditField(editFormRef)">取消</el-button>
          <el-button type="primary" @click="editDepartment">确定</el-button>
        </slot>
      </span>
    </el-dialog>

    <!-- 添加科室的对话框 -->
    <el-dialog
      title="添加科室"
      v-model="addDialogVisible"
      width="50%"
      @close="addDialogClosed"
    >
      <el-form :model="addForm" ref="addFormRef" label-width="100px">
        <el-form-item label="科室名称" prop="departmentName">
          <el-input v-model="addForm.departmentName" />
        </el-form-item>
        <el-form-item label="科室简介" prop="departmentDescription">
          <el-input type="textarea" v-model="addForm.departmentDescription" />
        </el-form-item>
      </el-form>
      <span class="dialog-footer" style="margin-left: 100px">
        <slot name="footer">
          <el-button @click="addDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="addDepartment">添加</el-button>
        </slot>
      </span>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import {
  ElButton,
  ElDialog,
  ElForm,
  ElFormItem,
  ElInput,
  ElMessage,
  FormInstance
} from "element-plus";
import { Promotion } from "@element-plus/icons-vue";
import {
  addDepartmentUsingPost,
  deleteDepartmentUsingPost,
  getDepartmentVoByIdUsingGet,
  listDepartmentVoByPageUsingPost,
  updateDepartmentUsingPost
} from "@/api/departmentController";

// 查询参数
const queryParams = ref({
  departmentName: "",
  departmentDescription: ""
});

// 科室列表
const departmentList = ref([]);
const loading = ref<boolean>(false);

// 分页配置
const paginationConfig = ref({
  pageSize: 10,
  total: 0,
  current: 1
});

// 对话框状态
const editDialogVisible = ref(false);
const addDialogVisible = ref(false);

// 表单引用
const editFormRef = ref<FormInstance>();
const addFormRef = ref<FormInstance>();

// 编辑表单数据
const editForm = ref({
  id: 0,
  departmentName: "",
  departmentDescription: ""
});

// 添加表单数据
const addForm = ref({
  departmentName: "",
  departmentDescription: ""
});

// 获取科室列表
const getDepartmentList = async () => {
  loading.value = true;
  try {
    const res = await listDepartmentVoByPageUsingPost({
      ...queryParams.value,
      current: paginationConfig.value.current,
      pageSize: paginationConfig.value.pageSize
    });
    if (res.code === 200) {
      departmentList.value = res.data.records;
      paginationConfig.value.total = parseInt(res.data.total);
    } else {
      ElMessage.error("获取科室列表失败");
    }
  } catch (error) {
    ElMessage.error("获取科室列表失败");
  } finally {
    loading.value = false;
  }
};

// 重置查询条件
const resetQuery = () => {
  queryParams.value = {
    departmentName: "",
    departmentDescription: ""
  };
  getDepartmentList();
};

// 显示修改对话框
const showEditDialog = async (id: number) => {
  loading.value = true;
  try {
    const res = await getDepartmentVoByIdUsingGet({ id });
    if (res.code === 200) {
      editForm.value = res.data;
      editDialogVisible.value = true;
    } else {
      ElMessage.error("获取科室信息失败");
    }
  } catch (error) {
    ElMessage.error("获取科室信息失败");
  } finally {
    loading.value = false;
  }
};

// 修改科室
const editDepartment = async () => {
  try {
    const res = await updateDepartmentUsingPost(editForm.value);
    if (res.code === 200) {
      ElMessage.success("修改科室成功");
      editDialogVisible.value = false;
      await getDepartmentList();
    } else {
      ElMessage.error("修改科室失败");
    }
  } catch (error) {
    ElMessage.error("修改科室失败");
  }
};

// 添加科室
const addDepartment = async () => {
  try {
    const res = await addDepartmentUsingPost(addForm.value);
    if (res.code === 200) {
      ElMessage.success("添加科室成功");
      addDialogVisible.value = false;
      await getDepartmentList();
    } else {
      ElMessage.error("添加科室失败");
    }
  } catch (error) {
    ElMessage.error("添加科室失败");
  }
};

// 删除科室
const deleteDepartment = async (row) => {
  try {
    const res = await deleteDepartmentUsingPost({ id: row.id });
    if (res.code === 200) {
      ElMessage.success("删除科室成功");
      await getDepartmentList();
    } else {
      ElMessage.error("删除科室失败");
    }
  } catch (error) {
    ElMessage.error("删除科室失败");
  }
};

// 关闭添加对话框
const addDialogClosed = () => {
  addForm.value = { departmentName: "", departmentDescription: "" };
};

// 关闭修改对话框
const resetEditField = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  editDialogVisible.value = false;
  formEl.resetFields();
};

// 分页处理
const handleSizeChange = (size: number) => {
  paginationConfig.value.pageSize = size;
  getDepartmentList();
};

const handleCurrentChange = (page: number) => {
  paginationConfig.value.current = page;
  getDepartmentList();
};

// 取消删除
const cancelEvent = () => {
  ElMessage.success("取消删除成功");
};

// 显示添加对话框
const showAddDialog = () => {
  addDialogVisible.value = true;
};

// 初始化加载科室列表
onMounted(() => {
  getDepartmentList();
});
</script>

<style scoped>
.department-admin {
  padding: 20px;
}
</style>
