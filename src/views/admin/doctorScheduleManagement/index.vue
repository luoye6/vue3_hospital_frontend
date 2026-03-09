<template>
  <div class="doctor-schedule-admin">
    <!-- 查询区域 -->
    <el-card style="margin-bottom: 10px">
      <el-row :gutter="10">
        <el-col :span="6">
          <el-form-item label="医生ID">
            <el-input
              v-model="queryParams.doctorId"
              placeholder="请输入医生ID"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="排班日期">
            <el-date-picker
              v-model="queryParams.scheduleDate"
              type="date"
              placeholder="选择排班日期"
              value-format="YYYY-MM-DD"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="时间段">
            <el-input
              v-model="queryParams.timeSlot"
              placeholder="请输入时间段"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item>
            <el-button @click="resetQuery">重置</el-button>
            <el-button type="primary" @click="getDoctorScheduleList"
              >查询
            </el-button>
            <el-button type="primary" @click="showAddDialog"
              >添加排班
            </el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-card>

    <!-- 排班列表表格 -->
    <el-card>
      <el-table
        :data="doctorScheduleList"
        style="width: 100%"
        :loading="loading"
      >
        <el-table-column prop="id" label="排班ID" width="100" />
        <el-table-column prop="doctorId" label="医生ID" width="100" />
        <el-table-column prop="scheduleDate" label="排班日期" width="150" />
        <el-table-column prop="timeSlot" label="时间段" width="100" />
        <el-table-column prop="maxAppointment" label="最大预约数" width="120" />
        <el-table-column
          prop="alreadyAppointment"
          label="已预约数"
          width="120"
        />
        <el-table-column prop="isEnabled" label="是否启用" width="100">
          <template #default="{ row }">
            <el-tag :type="row.isEnabled === 1 ? 'success' : 'danger'">
              {{ row.isEnabled === 1 ? "启用" : "禁用" }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="180">
          <template #default="{ row }">
            <el-button
              type="primary"
              @click="showEditDialog(row.id)"
              size="small"
              >修改
            </el-button>
            <el-popconfirm
              title="确定要删除该排班吗？"
              @confirm="deleteDoctorSchedule(row)"
            >
              <template #reference>
                <el-button type="danger" size="small">删除</el-button>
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

    <!-- 添加排班的对话框 -->
    <el-dialog
      title="添加排班"
      v-model="addDialogVisible"
      width="50%"
      @close="resetAddForm"
    >
      <el-form
        :model="addForm"
        ref="addFormRef"
        label-width="100px"
        :rules="rules"
      >
        <el-form-item label="医生ID" prop="doctorId">
          <el-input
            v-model.number="addForm.doctorId"
            placeholder="请输入医生ID"
          />
        </el-form-item>
        <el-form-item label="排班日期" prop="scheduleDate">
          <el-date-picker
            v-model="addForm.scheduleDate"
            type="date"
            placeholder="选择排班日期"
            value-format="YYYY-MM-DD"
          />
        </el-form-item>
        <el-form-item label="时间段" prop="timeSlot">
          <el-input
            v-model="addForm.timeSlot"
            placeholder="例如: 09:00-12:00"
          />
        </el-form-item>
        <el-form-item label="最大预约数" prop="maxAppointment">
          <el-input-number
            v-model.number="addForm.maxAppointment"
            :min="1"
            :max="100"
          />
        </el-form-item>
        <el-form-item label="是否启用" prop="isEnabled">
          <el-switch
            v-model="addForm.isEnabled"
            :active-value="1"
            :inactive-value="0"
            active-text="启用"
            inactive-text="禁用"
          />
        </el-form-item>
      </el-form>
      <span class="dialog-footer">
        <el-button @click="addDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="addDoctorSchedule">确定</el-button>
      </span>
    </el-dialog>

    <!-- 修改排班的对话框 -->
    <el-dialog
      title="修改排班"
      v-model="editDialogVisible"
      width="50%"
      @close="resetEditForm"
    >
      <el-form
        :model="editForm"
        ref="editFormRef"
        label-width="100px"
        :rules="rules"
      >
        <el-form-item label="医生ID" prop="doctorId">
          <el-input v-model.number="editForm.doctorId" disabled />
        </el-form-item>
        <el-form-item label="排班日期" prop="scheduleDate">
          <el-date-picker
            v-model="editForm.scheduleDate"
            type="date"
            placeholder="选择排班日期"
            value-format="YYYY-MM-DD"
          />
        </el-form-item>
        <el-form-item label="时间段" prop="timeSlot">
          <el-input
            v-model="editForm.timeSlot"
            placeholder="例如: 09:00-12:00"
          />
        </el-form-item>
        <el-form-item label="最大预约数" prop="maxAppointment">
          <el-input-number
            v-model.number="editForm.maxAppointment"
            :min="1"
            :max="100"
          />
        </el-form-item>
        <el-form-item label="已预约数" prop="alreadyAppointment">
          <el-input-number
            v-model.number="editForm.alreadyAppointment"
            :min="0"
            :max="editForm.maxAppointment"
            :disabled="true"
          />
        </el-form-item>
        <el-form-item label="是否启用" prop="isEnabled">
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
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="updateDoctorSchedule">确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { ElMessage, ElForm, ElTag, ElSwitch } from "element-plus";
import type { FormRules } from "element-plus";
import {
  listDoctorScheduleVoByPageUsingPost,
  addDoctorScheduleUsingPost,
  deleteDoctorScheduleUsingPost,
  getDoctorScheduleVoByIdUsingGet,
  updateDoctorScheduleUsingPost
} from "@/api/doctorScheduleController";

// 查询参数
const queryParams = ref({
  doctorId: undefined,
  scheduleDate: "",
  timeSlot: "",
  isEnabled: undefined
});

// 排班列表
const doctorScheduleList = ref([]);
const loading = ref(false);

// 分页配置
const paginationConfig = ref({
  pageSize: 10,
  total: 0,
  current: 1
});

// 对话框状态
const addDialogVisible = ref(false);
const editDialogVisible = ref(false);

// 表单引用
const addFormRef = ref<InstanceType<typeof ElForm>>();
const editFormRef = ref<InstanceType<typeof ElForm>>();

// 添加表单数据
const addForm = ref({
  doctorId: undefined,
  scheduleDate: "",
  timeSlot: "",
  maxAppointment: 20,
  isEnabled: 1
});

// 编辑表单数据
const editForm = ref({
  id: 0,
  doctorId: undefined,
  scheduleDate: "",
  timeSlot: "",
  maxAppointment: 20,
  alreadyAppointment: 0,
  isEnabled: 1
});

// 表单验证规则
const rules: FormRules = {
  doctorId: [{ required: true, message: "请输入医生ID", trigger: "blur" }],
  scheduleDate: [
    { required: true, message: "请选择排班日期", trigger: "blur" }
  ],
  timeSlot: [{ required: true, message: "请输入时间段", trigger: "blur" }],
  maxAppointment: [
    { required: true, message: "请输入最大预约数", trigger: "blur" }
  ]
};

// 获取排班列表
const getDoctorScheduleList = async () => {
  loading.value = true;
  try {
    const res = await listDoctorScheduleVoByPageUsingPost({
      ...queryParams.value,
      current: paginationConfig.value.current,
      pageSize: paginationConfig.value.pageSize
    });
    if (res.code === 200) {
      doctorScheduleList.value = res.data.records;
      paginationConfig.value.total = parseInt(res.data.total);
    } else {
      ElMessage.error("获取排班列表失败");
    }
  } catch (error) {
    ElMessage.error("获取排班列表失败");
  } finally {
    loading.value = false;
  }
};

// 重置查询条件
const resetQuery = () => {
  queryParams.value = {
    doctorId: undefined,
    scheduleDate: "",
    timeSlot: "",
    isEnabled: undefined
  };
  getDoctorScheduleList();
};

// 显示添加对话框
const showAddDialog = () => {
  addDialogVisible.value = true;
};

// 添加排班
const addDoctorSchedule = async () => {
  try {
    const valid = await addFormRef.value?.validate();
    if (!valid) return;

    const res = await addDoctorScheduleUsingPost({
      ...addForm.value,
      alreadyAppointment: 0
    });
    if (res.code === 200) {
      ElMessage.success("添加排班成功");
      addDialogVisible.value = false;
      await getDoctorScheduleList();
    } else {
      ElMessage.error("添加排班失败");
    }
  } catch (error) {
    ElMessage.error("添加排班失败");
  }
};

// 显示修改对话框
const showEditDialog = async (id: number) => {
  loading.value = true;
  try {
    const res = await getDoctorScheduleVoByIdUsingGet({ id });
    if (res.code === 200) {
      // 确保日期格式是 YYYY-MM-DD，去掉时间部分
      editForm.value = {
        ...res.data,
        scheduleDate: res.data.scheduleDate.split(" ")[0] // 如果后端返回带时间的日期，取日期部分
      };
      editDialogVisible.value = true;
    } else {
      ElMessage.error("获取排班信息失败");
    }
  } catch (error) {
    ElMessage.error("获取排班信息失败");
  } finally {
    loading.value = false;
  }
};

// 修改排班
const updateDoctorSchedule = async () => {
  try {
    const valid = await editFormRef.value?.validate();
    if (!valid) return;

    const res = await updateDoctorScheduleUsingPost(editForm.value);
    if (res.code === 200) {
      ElMessage.success("修改排班成功");
      editDialogVisible.value = false;
      await getDoctorScheduleList();
    } else {
      ElMessage.error("修改排班失败");
    }
  } catch (error) {
    ElMessage.error("修改排班失败");
  }
};

// 删除排班
const deleteDoctorSchedule = async (row) => {
  try {
    const res = await deleteDoctorScheduleUsingPost({ id: row.id });
    if (res.code === 200) {
      ElMessage.success("删除排班成功");
      await getDoctorScheduleList();
    } else {
      ElMessage.error("删除排班失败");
    }
  } catch (error) {
    ElMessage.error("删除排班失败");
  }
};

// 重置添加表单
const resetAddForm = () => {
  addForm.value = {
    doctorId: undefined,
    scheduleDate: "",
    timeSlot: "",
    maxAppointment: 20,
    isEnabled: 0
  };
  addFormRef.value?.resetFields();
};

// 重置编辑表单
const resetEditForm = () => {
  editForm.value = {
    id: 0,
    doctorId: undefined,
    scheduleDate: "",
    timeSlot: "",
    maxAppointment: 20,
    alreadyAppointment: 0,
    isEnabled: 0
  };
  editFormRef.value?.resetFields();
};

// 分页处理
const handleSizeChange = (size: number) => {
  paginationConfig.value.pageSize = size;
  getDoctorScheduleList();
};

const handleCurrentChange = (page: number) => {
  paginationConfig.value.current = page;
  getDoctorScheduleList();
};

// 初始化加载排班列表
onMounted(() => {
  getDoctorScheduleList();
});
</script>

<style scoped>
.doctor-schedule-admin {
  padding: 20px;
}
</style>
