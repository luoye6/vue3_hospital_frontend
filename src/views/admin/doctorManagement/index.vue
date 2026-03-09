<template>
  <div class="doctor-admin">
    <!-- 查询区域（保持不变） -->
    <el-card style="margin-bottom: 10px">
      <el-row :gutter="10">
        <el-col :span="6">
          <el-form-item label="科室">
            <el-select
              v-model="queryParams.departmentId"
              placeholder="请选择科室"
              clearable
              style="width: 100%"
            >
              <el-option
                v-for="item in departmentOptions"
                :key="item.id"
                :label="item.departmentName"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="医生姓名">
            <el-input
              v-model="queryParams.doctorName"
              placeholder="请输入医生姓名"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="医生职称">
            <el-input
              v-model="queryParams.doctorTitle"
              placeholder="请输入医生职称"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="医生简介">
            <el-input
              v-model="queryParams.doctorDescription"
              placeholder="请输入医生简介"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item>
            <el-button @click="resetQuery">重置</el-button>
            <el-button type="primary" @click="getDoctorList">查询</el-button>
            <el-button type="primary" @click="showAddDialog" :icon="Promotion">
              添加新医生
            </el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-card>

    <!-- 医生列表表格（保持不变） -->
    <el-card>
      <el-table :data="doctorList" style="width: 100%" :loading="loading">
        <el-table-column prop="id" label="id" />
        <el-table-column prop="doctorName" label="医生姓名" />
        <el-table-column prop="doctorSex" label="性别" />
        <el-table-column prop="doctorTitle" label="职称" />
        <el-table-column prop="departmentName" label="所属科室" />
        <el-table-column
          prop="doctorDescription"
          label="医生简介"
          width="200px"
          show-overflow-tooltip
        />
        <el-table-column label="头像">
          <template #default="{ row }">
            <el-image
              style="width: 50px; height: 50px"
              :src="row.doctorAvatar"
              fit="cover"
            />
          </template>
        </el-table-column>
        <el-table-column prop="isEnabled" label="状态">
          <template #default="{ row }">
            <el-tag :type="row.isEnabled === 1 ? 'success' : 'danger'">
              {{ row.isEnabled === 1 ? "启用" : "禁用" }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" />
        <el-table-column prop="updateTime" label="更新时间" />
        <el-table-column label="操作" width="200px">
          <template #default="{ row }">
            <el-button type="primary" @click="showEditDialog(row.id)"
              >修改
            </el-button>
            <el-popconfirm
              title="你确定要删除该医生吗？"
              @confirm="deleteDoctor(row)"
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

    <!-- 修改医生的对话框 -->
    <el-dialog
      title="修改医生信息"
      v-model="editDialogVisible"
      width="50%"
      @close="resetEditField(editFormRef)"
    >
      <el-form :model="editForm" ref="editFormRef" label-width="100px">
        <el-form-item label="医生姓名" prop="doctorName">
          <el-input v-model="editForm.doctorName" />
        </el-form-item>
        <el-form-item label="性别" prop="doctorSex">
          <el-radio-group v-model="editForm.doctorSex">
            <el-radio label="男">男</el-radio>
            <el-radio label="女">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="职称" prop="doctorTitle">
          <el-input v-model="editForm.doctorTitle" />
        </el-form-item>
        <el-form-item label="所属科室" prop="departmentId">
          <el-select
            v-model="editForm.departmentId"
            placeholder="请选择科室"
            style="width: 100%"
          >
            <el-option
              v-for="item in departmentOptions"
              :key="item.id"
              :label="item.departmentName"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="医生简介" prop="doctorDescription">
          <el-input type="textarea" v-model="editForm.doctorDescription" />
        </el-form-item>
        <el-form-item label="头像" prop="doctorAvatar">
          <el-input
            v-model="editForm.doctorAvatar"
            placeholder="请输入图片URL"
            clearable
          />
          <div v-if="editForm.doctorAvatar" class="avatar-preview">
            <el-image
              :src="editForm.doctorAvatar"
              :preview-src-list="[editForm.doctorAvatar]"
              style="width: 100px; height: 100px; margin-top: 10px"
              fit="cover"
              hide-on-click-modal
            />
          </div>
        </el-form-item>
        <el-form-item label="状态" prop="isEnabled">
          <el-switch
            v-model="editForm.isEnabled"
            :active-value="1"
            :inactive-value="0"
            active-text="启用"
            inactive-text="禁用"
          />
        </el-form-item>
      </el-form>
      <span class="dialog-footer">
        <slot name="footer">
          <el-button @click="resetEditField(editFormRef)">取消</el-button>
          <el-button type="primary" @click="editDoctor">确定</el-button>
        </slot>
      </span>
    </el-dialog>

    <!-- 添加医生的对话框 -->
    <el-dialog
      title="添加医生"
      v-model="addDialogVisible"
      width="50%"
      @close="addDialogClosed"
    >
      <el-form :model="addForm" ref="addFormRef" label-width="100px">
        <el-form-item label="医生姓名" prop="doctorName">
          <el-input v-model="addForm.doctorName" />
        </el-form-item>
        <el-form-item label="性别" prop="doctorSex">
          <el-radio-group v-model="addForm.doctorSex">
            <el-radio label="男">男</el-radio>
            <el-radio label="女">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="职称" prop="doctorTitle">
          <el-input v-model="addForm.doctorTitle" />
        </el-form-item>
        <el-form-item label="所属科室" prop="departmentId">
          <el-select
            v-model="addForm.departmentId"
            placeholder="请选择科室"
            style="width: 100%"
          >
            <el-option
              v-for="item in departmentOptions"
              :key="item.id"
              :label="item.departmentName"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="医生简介" prop="doctorDescription">
          <el-input type="textarea" v-model="addForm.doctorDescription" />
        </el-form-item>
        <el-form-item label="头像" prop="doctorAvatar">
          <el-input
            v-model="addForm.doctorAvatar"
            placeholder="请输入图片URL"
            clearable
          />
          <div v-if="addForm.doctorAvatar" class="avatar-preview">
            <el-image
              :src="addForm.doctorAvatar"
              :preview-src-list="[addForm.doctorAvatar]"
              style="width: 100px; height: 100px; margin-top: 10px"
              fit="cover"
              hide-on-click-modal
            />
          </div>
        </el-form-item>
        <el-form-item label="状态" prop="isEnabled">
          <el-switch
            v-model="addForm.isEnabled"
            :active-value="1"
            :inactive-value="0"
            active-text="启用"
            inactive-text="禁用"
          />
        </el-form-item>
      </el-form>
      <span class="dialog-footer" style="margin-left: 100px">
        <slot name="footer">
          <el-button @click="addDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="addDoctor">添加</el-button>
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
  ElSelect,
  ElOption,
  ElRadioGroup,
  ElRadio,
  ElSwitch,
  ElImage,
  ElTag,
  FormInstance
} from "element-plus";
import { Promotion } from "@element-plus/icons-vue";
import {
  addDoctorUsingPost,
  deleteDoctorUsingPost,
  getDoctorVoByIdUsingGet,
  listDoctorVoByPageUsingPost,
  updateDoctorUsingPost
} from "@/api/doctorController";
import { listDepartmentVoByPageUsingPost } from "@/api/departmentController";

// 查询参数
const queryParams = ref({
  departmentId: undefined,
  doctorName: "",
  doctorTitle: "",
  doctorDescription: ""
});

// 科室下拉选项
const departmentOptions = ref<Array<{ id: number; departmentName: string }>>(
  []
);

// 医生列表
const doctorList = ref([]);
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
  doctorName: "",
  doctorSex: "男",
  doctorTitle: "",
  departmentId: undefined,
  doctorDescription: "",
  doctorAvatar: "",
  isEnabled: 1 // 初始值改为数字类型 1启用/0禁用
});

// 添加表单数据
const addForm = ref({
  doctorName: "",
  doctorSex: "男",
  doctorTitle: "",
  departmentId: undefined,
  doctorDescription: "",
  doctorAvatar: "",
  isEnabled: 1 // 初始值改为数字类型 1启用/0禁用
});

// 获取科室列表
const getDepartmentList = async () => {
  try {
    const res = await listDepartmentVoByPageUsingPost({
      pageSize: 20,
      current: 1
    });
    if (res.code === 200) {
      departmentOptions.value = res.data.records.map((item) => ({
        id: item.id,
        departmentName: item.departmentName
      }));
    } else {
      ElMessage.error("获取科室列表失败");
    }
  } catch (error) {
    ElMessage.error("获取科室列表失败");
  }
};

// 获取医生列表
const getDoctorList = async () => {
  loading.value = true;
  try {
    const res = await listDoctorVoByPageUsingPost({
      ...queryParams.value,
      current: paginationConfig.value.current,
      pageSize: paginationConfig.value.pageSize
    });
    if (res.code === 200) {
      doctorList.value = res.data.records.map((item) => {
        const department = departmentOptions.value.find(
          (d) => d.id === item.departmentId
        );
        return {
          ...item,
          departmentName: department ? department.departmentName : "未知科室"
        };
      });
      paginationConfig.value.total = parseInt(res.data.total);
    } else {
      ElMessage.error("获取医生列表失败");
    }
  } catch (error) {
    ElMessage.error("获取医生列表失败");
  } finally {
    loading.value = false;
  }
};

// 重置查询条件
const resetQuery = () => {
  queryParams.value = {
    departmentId: undefined,
    doctorName: "",
    doctorTitle: "",
    doctorDescription: ""
  };
  getDoctorList();
};

// 显示修改对话框
const showEditDialog = async (id: number) => {
  loading.value = true;
  try {
    const res = await getDoctorVoByIdUsingGet({ id });
    if (res.code === 200) {
      editForm.value = res.data;
      editDialogVisible.value = true;
    } else {
      ElMessage.error("获取医生信息失败");
    }
  } catch (error) {
    ElMessage.error("获取医生信息失败");
  } finally {
    loading.value = false;
  }
};

// 修改医生
const editDoctor = async () => {
  try {
    const res = await updateDoctorUsingPost(editForm.value);
    if (res.code === 200) {
      ElMessage.success("修改医生成功");
      editDialogVisible.value = false;
      await getDoctorList();
    } else {
      ElMessage.error("修改医生失败");
    }
  } catch (error) {
    ElMessage.error("修改医生失败");
  }
};

// 添加医生
const addDoctor = async () => {
  try {
    const res = await addDoctorUsingPost(addForm.value);
    if (res.code === 200) {
      ElMessage.success("添加医生成功");
      addDialogVisible.value = false;
      await getDoctorList();
    } else {
      ElMessage.error("添加医生失败");
    }
  } catch (error) {
    ElMessage.error("添加医生失败");
  }
};

// 删除医生
const deleteDoctor = async (row) => {
  try {
    const res = await deleteDoctorUsingPost({ id: row.id });
    if (res.code === 200) {
      ElMessage.success("删除医生成功");
      await getDoctorList();
    } else {
      ElMessage.error("删除医生失败");
    }
  } catch (error) {
    ElMessage.error("删除医生失败");
  }
};

// 关闭添加对话框
const addDialogClosed = () => {
  addForm.value = {
    doctorName: "",
    doctorSex: "男",
    doctorTitle: "",
    departmentId: undefined,
    doctorDescription: "",
    doctorAvatar: "",
    isEnabled: true
  };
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
  getDoctorList();
};

const handleCurrentChange = (page: number) => {
  paginationConfig.value.current = page;
  getDoctorList();
};

// 取消删除
const cancelEvent = () => {
  ElMessage.success("取消删除成功");
};

// 显示添加对话框
const showAddDialog = () => {
  addDialogVisible.value = true;
};

// 初始化加载
onMounted(() => {
  getDepartmentList().then(() => {
    getDoctorList();
  });
});
</script>

<style scoped>
.doctor-admin {
  padding: 20px;
}

.avatar-preview {
  margin-top: 10px;
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  padding: 5px;
  display: inline-block;
}

.avatar-preview .el-image {
  vertical-align: middle;
}
</style>
