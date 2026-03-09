<template>
  <div class="appointment-admin">
    <!-- 查询区域 -->
    <el-card style="margin-bottom: 10px">
      <el-row :gutter="10">
        <el-col :span="6">
          <el-form-item label="患者ID">
            <el-input
              v-model="queryParams.patientId"
              placeholder="请输入患者ID"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="医生排班ID">
            <el-input
              v-model="queryParams.doctorScheduleId"
              placeholder="请输入医生排班ID"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="症状描述">
            <el-input
              v-model="queryParams.symptomDescription"
              placeholder="请输入症状描述"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="预约状态">
            <el-select
              v-model="queryParams.appointmentStatus"
              placeholder="请选择预约状态"
              clearable
            >
              <el-option label="已预约" :value="0" />
              <el-option label="已完成" :value="1" />
              <el-option label="已取消" :value="2" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item>
            <el-button @click="resetQuery">重置</el-button>
            <el-button type="primary" @click="getAppointmentList"
              >查询
            </el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-card>

    <!-- 预约列表表格 -->
    <el-card>
      <el-table :data="appointmentList" style="width: 100%" :loading="loading">
        <el-table-column prop="id" label="预约挂号id" />
        <el-table-column prop="appointmentNumber" label="预约号" />
        <el-table-column prop="patientId" label="患者ID" />
        <el-table-column prop="doctorScheduleId" label="医生排班ID" />
        <el-table-column
          prop="symptomDescription"
          label="症状描述"
          show-overflow-tooltip
        />
        <el-table-column prop="paymentAmount" label="支付金额" />
        <el-table-column prop="appointmentStatus" label="预约状态">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.appointmentStatus)">
              {{ getStatusText(row.appointmentStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="payStatus" label="支付状态">
          <template #default="{ row }">
            <el-tag :type="row.payStatus === 1 ? 'success' : 'danger'">
              {{ row.payStatus === 1 ? "已支付" : "未支付" }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="cancelReason"
          label="取消原因"
          show-overflow-tooltip
        />
        <el-table-column prop="createTime" label="创建时间" />
        <el-table-column prop="updateTime" label="更新时间" />
        <el-table-column label="操作" width="250px">
          <template #default="{ row }">
            <el-button
              type="success"
              @click="showPrescriptionDialog(row)"
              :disabled="row.appointmentStatus !== 0"
            >
              开处方
            </el-button>
            <el-button type="primary" @click="showEditDialog(row.id)"
              >修改
            </el-button>
            <el-popconfirm
              title="确定要删除该预约吗？"
              @confirm="deleteAppointment(row)"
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

    <!-- 修改预约的对话框 -->
    <el-dialog
      title="修改预约"
      v-model="editDialogVisible"
      width="50%"
      @close="resetEditForm"
    >
      <el-form :model="editForm" ref="editFormRef" label-width="120px">
        <el-form-item label="预约编号" prop="appointmentNumber">
          <el-input v-model="editForm.appointmentNumber" disabled />
        </el-form-item>
        <el-form-item label="患者ID" prop="patientId">
          <el-input v-model="editForm.patientId" disabled />
        </el-form-item>
        <el-form-item label="医生排班ID" prop="doctorScheduleId">
          <el-input v-model="editForm.doctorScheduleId" disabled />
        </el-form-item>
        <el-form-item label="症状描述" prop="symptomDescription">
          <el-input type="textarea" v-model="editForm.symptomDescription" />
        </el-form-item>
        <el-form-item label="支付金额" prop="paymentAmount">
          <el-input-number
            v-model="editForm.paymentAmount"
            :min="0"
            :precision="2"
          />
        </el-form-item>
        <el-form-item label="预约状态" prop="appointmentStatus">
          <el-select
            v-model="editForm.appointmentStatus"
            placeholder="请选择预约状态"
          >
            <el-option label="已预约" :value="0" />
            <el-option label="已完成" :value="1" />
            <el-option label="已取消" :value="2" />
          </el-select>
        </el-form-item>
        <el-form-item label="支付状态" prop="payStatus">
          <el-switch
            v-model="editForm.payStatus"
            :active-value="1"
            :inactive-value="0"
            active-text="已支付"
            inactive-text="未支付"
          />
        </el-form-item>
        <el-form-item
          label="取消原因"
          prop="cancelReason"
          v-if="editForm.appointmentStatus === 2"
        >
          <el-input type="textarea" v-model="editForm.cancelReason" />
        </el-form-item>
      </el-form>
      <span class="dialog-footer">
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="updateAppointment">确定</el-button>
      </span>
    </el-dialog>

    <!-- 开处方的对话框 -->
    <el-dialog
      title="开具处方"
      v-model="prescriptionDialogVisible"
      width="50%"
      @close="resetPrescriptionForm"
    >
      <el-form
        :model="prescriptionForm"
        ref="prescriptionFormRef"
        label-width="120px"
      >
        <el-form-item label="预约编号" prop="appointmentNumber">
          <el-input v-model="prescriptionForm.appointmentId" disabled />
        </el-form-item>
        <el-form-item label="患者ID" prop="patientId">
          <el-input v-model="prescriptionForm.patientId" disabled />
        </el-form-item>
        <el-form-item label="支付金额" prop="paymentAmount" required>
          <el-input-number
            v-model="prescriptionForm.paymentAmount"
            :min="0"
            :precision="2"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="诊断结果" prop="diagnosticResult" required>
          <el-input
            type="textarea"
            v-model="prescriptionForm.diagnosticResult"
          />
        </el-form-item>
        <el-form-item label="处方内容" prop="prescriptionContent" required>
          <el-input
            type="textarea"
            v-model="prescriptionForm.prescriptionContent"
            :rows="4"
          />
        </el-form-item>
        <el-form-item label="注意事项" prop="precautions">
          <el-input type="textarea" v-model="prescriptionForm.precautions" />
        </el-form-item>
      </el-form>
      <span class="dialog-footer">
        <el-button @click="prescriptionDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitPrescription">提交</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { ElMessage, FormInstance } from "element-plus";
import {
  listAppointmentVoByPageUsingPost,
  deleteAppointmentUsingPost,
  getAppointmentVoByIdUsingGet,
  updateAppointmentUsingPost
} from "@/api/appointmentController";
import { addPrescriptionUsingPost } from "@/api/prescriptionController";

// 查询参数
const queryParams = ref({
  patientId: "",
  doctorScheduleId: "",
  symptomDescription: "",
  appointmentStatus: undefined as number | undefined
});

// 预约列表
const appointmentList = ref([]);
const loading = ref(false);

// 分页配置
const paginationConfig = ref({
  pageSize: 10,
  total: 0,
  current: 1
});

// 编辑对话框状态
const editDialogVisible = ref(false);
const editFormRef = ref<FormInstance>();
const editForm = ref({
  id: 0,
  appointmentNumber: 0,
  patientId: 0,
  doctorScheduleId: 0,
  symptomDescription: "",
  paymentAmount: 0,
  appointmentStatus: 0,
  payStatus: 0,
  cancelReason: ""
});

// 处方对话框状态
const prescriptionDialogVisible = ref(false);
const prescriptionFormRef = ref<FormInstance>();
const prescriptionForm = ref({
  appointmentId: 0,
  patientId: 0,
  paymentAmount: 0,
  diagnosticResult: "",
  prescriptionContent: "",
  precautions: ""
});
const currentAppointmentId = ref(0);

// 获取预约状态文本
const getStatusText = (status: number) => {
  const statusMap = ["已预约", "已完成", "已取消"];
  return statusMap[status] || "未知状态";
};

// 获取预约状态标签类型
const getStatusTagType = (status: number) => {
  const typeMap = ["", "success", "danger"];
  return typeMap[status] || "";
};

// 获取预约列表
const getAppointmentList = async () => {
  loading.value = true;
  try {
    const res = await listAppointmentVoByPageUsingPost({
      ...queryParams.value,
      current: paginationConfig.value.current,
      pageSize: paginationConfig.value.pageSize
    });
    if (res.code === 200) {
      appointmentList.value = res.data.records;
      paginationConfig.value.total = parseInt(res.data.total);
    } else {
      ElMessage.error(res.message || "获取预约列表失败");
    }
  } catch (error) {
    ElMessage.error("获取预约列表失败");
  } finally {
    loading.value = false;
  }
};

// 重置查询条件
const resetQuery = () => {
  queryParams.value = {
    patientId: "",
    doctorScheduleId: "",
    symptomDescription: "",
    appointmentStatus: undefined
  };
  paginationConfig.value.current = 1;
  getAppointmentList();
};

// 显示修改对话框
const showEditDialog = async (id: number) => {
  loading.value = true;
  try {
    const res = await getAppointmentVoByIdUsingGet({ id });
    if (res.code === 200) {
      editForm.value = {
        id: res.data.id,
        appointmentNumber: res.data.appointmentNumber,
        patientId: res.data.patientId,
        doctorScheduleId: res.data.doctorScheduleId,
        symptomDescription: res.data.symptomDescription,
        paymentAmount: res.data.paymentAmount,
        appointmentStatus: res.data.appointmentStatus,
        payStatus: res.data.payStatus,
        cancelReason: res.data.cancelReason || ""
      };
      editDialogVisible.value = true;
    } else {
      ElMessage.error(res.message || "获取预约信息失败");
    }
  } catch (error) {
    ElMessage.error("获取预约信息失败");
  } finally {
    loading.value = false;
  }
};

// 更新预约信息
const updateAppointment = async () => {
  try {
    const res = await updateAppointmentUsingPost(editForm.value);
    if (res.code === 200) {
      ElMessage.success("更新预约成功");
      editDialogVisible.value = false;
      await getAppointmentList();
    } else {
      ElMessage.error(res.message || "更新预约失败");
    }
  } catch (error) {
    ElMessage.error("更新预约失败");
  }
};

// 删除预约
const deleteAppointment = async (row) => {
  try {
    const res = await deleteAppointmentUsingPost({ id: row.id });
    if (res.code === 200 && res.data) {
      ElMessage.success("删除预约成功");
      await getAppointmentList();
    } else {
      ElMessage.error(res.message || "删除预约失败");
    }
  } catch (error) {
    ElMessage.error("删除预约失败");
  }
};

// 显示开具处方对话框
const showPrescriptionDialog = (row) => {
  currentAppointmentId.value = row.id;
  prescriptionForm.value = {
    appointmentId: row.id,
    patientId: row.patientId,
    paymentAmount: row.paymentAmount || 0,
    diagnosticResult: "",
    prescriptionContent: "",
    precautions: ""
  };
  prescriptionDialogVisible.value = true;
};

// 提交处方信息
const submitPrescription = async () => {
  try {
    // 1. 添加处方记录
    const prescriptionRes = await addPrescriptionUsingPost({
      appointmentId: currentAppointmentId.value,
      patientId: prescriptionForm.value.patientId,
      diagnosticResult: prescriptionForm.value.diagnosticResult,
      prescriptionContent: prescriptionForm.value.prescriptionContent,
      precautions: prescriptionForm.value.precautions
    });

    if (prescriptionRes.code !== 200) {
      throw new Error(prescriptionRes.message || "添加处方失败");
    }

    // 2. 更新预约状态为已完成
    const updateRes = await updateAppointmentUsingPost({
      id: currentAppointmentId.value,
      appointmentStatus: 1, // 设置为已完成
      paymentAmount: prescriptionForm.value.paymentAmount,
      payStatus: 1 // 设置为已支付
    });

    if (updateRes.code !== 200) {
      throw new Error(updateRes.message || "更新预约状态失败");
    }

    ElMessage.success("处方开具成功");
    prescriptionDialogVisible.value = false;
    await getAppointmentList();
  } catch (error: any) {
    ElMessage.error(error.message || "处方开具失败");
  }
};

// 重置编辑表单
const resetEditForm = () => {
  editForm.value = {
    id: 0,
    appointmentNumber: 0,
    patientId: 0,
    doctorScheduleId: 0,
    symptomDescription: "",
    paymentAmount: 0,
    appointmentStatus: 0,
    payStatus: 0,
    cancelReason: ""
  };
};

// 重置处方表单
const resetPrescriptionForm = () => {
  prescriptionForm.value = {
    appointmentId: 0,
    patientId: 0,
    paymentAmount: 0,
    diagnosticResult: "",
    prescriptionContent: "",
    precautions: ""
  };
  currentAppointmentId.value = 0;
};

// 分页处理
const handleSizeChange = (size: number) => {
  paginationConfig.value.pageSize = size;
  getAppointmentList();
};

const handleCurrentChange = (page: number) => {
  paginationConfig.value.current = page;
  getAppointmentList();
};

// 初始化加载预约列表
onMounted(() => {
  getAppointmentList();
});
</script>

<style scoped>
.appointment-admin {
  padding: 20px;
}
</style>
