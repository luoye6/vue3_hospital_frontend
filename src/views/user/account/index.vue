<template>
  <div class="personalHomePage">
    <el-card>
      <el-tabs v-model="activeName" class="demo-tabs">
        <el-tab-pane label="个人信息" name="first">
          <!-- 原有个人信息内容保持不变 -->
          <el-card style="margin-bottom: 20px">
            <template #header>
              <el-row>
                <el-col :span="22" style="font-weight: bold"
                  >个人信息设置
                </el-col>
                <el-col :span="2">
                  <el-button size="default" @click="updateUserInfo"
                    >提交修改
                  </el-button>
                </el-col>
              </el-row>
            </template>
            <el-row :gutter="20" style="margin-bottom: 20px">
              <el-col>
                用户头像：
                <img
                  v-if="user.userAvatar"
                  :src="user.userAvatar"
                  class="avatar"
                  style="height: 64px; width: 64px; border-radius: 50%"
                />
              </el-col>
            </el-row>
            <el-row>
              <el-col>
                修改用户头像：
                <el-input
                  style="margin: 10px 0"
                  placeholder="请输入一个http在线图片链接，例如:https://www.xiaobaitiao.top/logo.png"
                  v-model="newUserAvatar"
                ></el-input>
              </el-col>
            </el-row>
            <el-row style="margin-bottom: 20px"> 用户ID: {{ user.id }}</el-row>
            <el-row style="margin-bottom: 20px">
              <el-col>
                昵称:
                <el-text v-if="!isEditing">{{ user.userName }}</el-text>
                <el-input
                  v-else
                  v-model="newUserName"
                  style="width: 200px"
                  @blur="saveEdit"
                ></el-input>
                <el-button
                  style="margin-left: 10px"
                  size="small"
                  type="primary"
                  v-if="!isEditing"
                  icon="Edit"
                  @click="startEditing"
                ></el-button>
              </el-col>
            </el-row>
            <el-row style="margin-bottom: 20px">
              用户简介：
              <el-input
                type="textarea"
                v-model="user.userProfile"
                style="margin-top: 20px"
              ></el-input>
            </el-row>
            <el-row style="margin-bottom: 20px">
              用户身份：
              <el-input
                disabled
                v-model="user.userRole"
                style="margin-top: 20px"
              ></el-input>
            </el-row>
          </el-card>
        </el-tab-pane>
        <el-tab-pane label="收藏帖子" name="second">
          <Post></Post>
        </el-tab-pane>
        <el-tab-pane label="我的评论" name="third">
          <MyComment></MyComment>
        </el-tab-pane>
        <el-tab-pane label="我的处方" name="fourth">
          <el-card>
            <el-table
              :data="prescriptionList"
              style="width: 100%"
              :loading="loading"
            >
              <el-table-column prop="id" label="处方ID" width="80" />
              <el-table-column prop="appointmentId" label="预约ID" width="80" />
              <el-table-column prop="patientId" label="患者ID" width="80" />
              <el-table-column
                prop="diagnosticResult"
                label="诊断结果"
                show-overflow-tooltip
              />
              <el-table-column
                prop="prescriptionContent"
                label="处方内容"
                show-overflow-tooltip
              />
              <el-table-column
                prop="precautions"
                label="注意事项"
                show-overflow-tooltip
              />
              <el-table-column prop="createTime" label="创建时间" width="180" />
              <el-table-column label="操作" width="120">
                <template #default="{ row }">
                  <el-button
                    type="primary"
                    size="small"
                    @click="viewPrescriptionDetail(row)"
                  >
                    详情
                  </el-button>
                </template>
              </el-table-column>
            </el-table>

            <!-- 分页 -->
            <el-pagination
              style="margin-top: 20px"
              background
              layout="total, sizes, prev, pager, next, jumper"
              :page-sizes="[5, 10, 15, 20]"
              :current-page="pagination.current"
              :total="pagination.total"
              :page-size="pagination.pageSize"
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
            />
          </el-card>
        </el-tab-pane>
        <el-tab-pane label="就诊日历" name="fifth">
          <el-card>
            <VisitCalendar :data="chartData" :year="selectedYear" />
          </el-card>
        </el-tab-pane>
        <el-tab-pane label="我的预约" name="sixth">
          <el-card>
            <el-table
              :data="appointmentList"
              style="width: 100%"
              :loading="appointmentLoading"
            >
              <el-table-column prop="id" label="预约ID" width="80" />
              <el-table-column
                prop="appointmentNumber"
                label="预约号"
                width="80"
              />
              <el-table-column
                prop="doctorScheduleId"
                label="排班ID"
                width="80"
              />
              <el-table-column
                prop="appointmentStatus"
                label="状态"
                width="100"
              >
                <template #default="{ row }">
                  <el-tag :type="getStatusTagType(row.appointmentStatus)">
                    {{ getStatusText(row.appointmentStatus) }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="payStatus" label="支付状态" width="100">
                <template #default="{ row }">
                  <el-tag :type="row.payStatus === 1 ? 'success' : 'danger'">
                    {{ row.payStatus === 1 ? "已支付" : "未支付" }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column
                prop="paymentAmount"
                label="支付金额"
                width="100"
              >
                <template #default="{ row }">
                  {{ row.paymentAmount }}元
                </template>
              </el-table-column>
              <el-table-column
                prop="symptomDescription"
                label="症状描述"
                show-overflow-tooltip
              />
              <el-table-column prop="createTime" label="创建时间" width="180" />
              <el-table-column label="操作" width="150">
                <template #default="{ row }">
                  <el-button
                    v-if="row.appointmentStatus === 0"
                    type="danger"
                    size="small"
                    @click="showCancelDialog(row)"
                  >
                    取消预约
                  </el-button>
                  <el-button v-else type="info" size="small" disabled>
                    已取消/完成
                  </el-button>
                </template>
              </el-table-column>
            </el-table>

            <!-- 分页 -->
            <el-pagination
              style="margin-top: 20px"
              background
              layout="total, sizes, prev, pager, next, jumper"
              :page-sizes="[5, 10, 15, 20]"
              :current-page="appointmentPagination.current"
              :total="appointmentPagination.total"
              :page-size="appointmentPagination.pageSize"
              @size-change="handleAppointmentSizeChange"
              @current-change="handleAppointmentCurrentChange"
            />
          </el-card>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 处方详情对话框 -->
    <el-dialog title="处方详情" v-model="detailDialogVisible" width="50%">
      <el-descriptions :column="1" border>
        <el-descriptions-item label="处方ID"
          >{{ currentPrescription.id }}
        </el-descriptions-item>
        <el-descriptions-item label="预约ID"
          >{{ currentPrescription.appointmentId }}
        </el-descriptions-item>
        <el-descriptions-item label="患者ID"
          >{{ currentPrescription.patientId }}
        </el-descriptions-item>
        <el-descriptions-item label="诊断结果">
          <el-input
            type="textarea"
            v-model="currentPrescription.diagnosticResult"
            readonly
            :rows="3"
          />
        </el-descriptions-item>
        <el-descriptions-item label="处方内容">
          <el-input
            type="textarea"
            v-model="currentPrescription.prescriptionContent"
            readonly
            :rows="5"
          />
        </el-descriptions-item>
        <el-descriptions-item label="注意事项">
          <el-input
            type="textarea"
            v-model="currentPrescription.precautions"
            readonly
            :rows="2"
          />
        </el-descriptions-item>
        <el-descriptions-item label="创建时间"
          >{{ currentPrescription.createTime }}
        </el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
    <!-- 取消预约对话框 -->
    <el-dialog title="取消预约" v-model="cancelDialogVisible" width="30%">
      <el-form>
        <el-form-item label="预约信息">
          <div>预约ID: {{ currentAppointment.id }}</div>
          <div>预约号: {{ currentAppointment.appointmentNumber }}</div>
        </el-form-item>
        <el-form-item label="取消原因" required>
          <el-input
            type="textarea"
            v-model="cancelReason"
            placeholder="请输入取消预约的原因"
            :rows="3"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="cancelDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="cancelAppointment"
          >确认取消
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { GET_ID } from "@/utils/token";
import Post from "@/components/Post/index.vue";
import MyComment from "@/components/MyComment/index.vue";
import {
  getUserVoByIdUsingGet,
  updateMyUserUsingPost
} from "@/api/userController";
import { listMyPrescriptionVoByPageUsingPost } from "@/api/prescriptionController";
import { ElMessage } from "element-plus";
import useUserStore from "@/store/modules/user";
import VisitCalendar from "@/components/CalendarChart/index.vue";
import {
  cancelAppointmentUsingPost,
  getAppointmentCalendarDataUsingGet,
  listMyAppointmentVoByPageUsingPost
} from "@/api/appointmentController";
// 定义响应式数据
const activeName = ref("fifth");
const userStore = useUserStore();
const newUserAvatar = ref();
const newUserName = ref("");
const isEditing = ref(false);
const user = ref({
  id: 0,
  userAvatar: "",
  userName: "",
  userProfile: "",
  userRole: ""
});
const selectedYear = ref("2025"); // 假设默认年份为 2025
// 处方相关数据
const prescriptionList = ref([]);
const loading = ref(false);
const pagination = ref({
  current: 1,
  pageSize: 10,
  total: 0
});
const detailDialogVisible = ref(false);
const currentPrescription = ref({
  id: 0,
  appointmentId: 0,
  patientId: 0,
  diagnosticResult: "",
  prescriptionContent: "",
  precautions: "",
  createTime: ""
});
// 预约相关数据
const appointmentList = ref([]);
const appointmentLoading = ref(false);
const appointmentPagination = ref({
  current: 1,
  pageSize: 10,
  total: 0
});
const cancelDialogVisible = ref(false);
const currentAppointment = ref({
  id: 0,
  appointmentStatus: 0,
  appointmentNumber: 0,
  doctorScheduleId: 0,
  patientId: 0,
  payStatus: 0,
  paymentAmount: 0,
  symptomDescription: "",
  createTime: ""
});
const cancelReason = ref("");

// 获取预约列表
const getAppointmentList = async () => {
  appointmentLoading.value = true;
  try {
    const res = await listMyAppointmentVoByPageUsingPost({
      patientId: GET_ID(),
      current: appointmentPagination.value.current,
      pageSize: appointmentPagination.value.pageSize
    });
    if (res.code === 200) {
      appointmentList.value = res.data.records;
      appointmentPagination.value.total = parseInt(res.data.total);
    } else {
      ElMessage.error(res.message || "获取预约列表失败");
    }
  } catch (error) {
    ElMessage.error("获取预约列表失败");
  } finally {
    appointmentLoading.value = false;
  }
};

// 显示取消预约对话框
const showCancelDialog = (row) => {
  currentAppointment.value = { ...row };
  cancelDialogVisible.value = true;
};

// 取消预约
const cancelAppointment = async () => {
  if (!cancelReason.value) {
    ElMessage.warning("请输入取消原因");
    return;
  }

  try {
    const res = await cancelAppointmentUsingPost({
      id: currentAppointment.value.id,
      cancelReason: cancelReason.value
    });

    if (res.code === 200) {
      ElMessage.success("取消预约成功");
      cancelDialogVisible.value = false;
      cancelReason.value = "";
      getAppointmentList(); // 刷新列表
    } else {
      ElMessage.error(res.message || "取消预约失败");
    }
  } catch (error) {
    ElMessage.error("取消预约失败");
  }
};

// 分页处理
const handleAppointmentSizeChange = (size: number) => {
  appointmentPagination.value.pageSize = size;
  appointmentPagination.value.current = 1;
  getAppointmentList();
};

const handleAppointmentCurrentChange = (page: number) => {
  appointmentPagination.value.current = page;
  getAppointmentList();
};

// 预约状态文本
const getStatusText = (status: number) => {
  switch (status) {
    case 0:
      return "已预约";
    case 1:
      return "已完成";
    case 2:
      return "已取消";
    default:
      return "未知状态";
  }
};

// 预约状态标签类型
const getStatusTagType = (status: number) => {
  switch (status) {
    case 0:
      return "primary";
    case 1:
      return "success";
    case 2:
      return "info";
    default:
      return "warning";
  }
};

onMounted(() => {
  getUserInformationById();
  getPrescriptionList();
  fetchVisitRecords();
  getAppointmentList(); // 新增
});
const chartData = ref([]);

// 模拟从API获取数据
const fetchVisitRecords = async () => {
  try {
    const res = await getAppointmentCalendarDataUsingGet({
      patientId: GET_ID()
    });
    if (res.code === 200) {
      chartData.value = res.data;
      console.log("获取到的日历数据:", chartData.value); // 调试日志
    }
  } catch (error) {
    console.error("获取就诊日历数据失败:", error);
  }
};
// 获取用户信息
const getUserInformationById = async () => {
  const id = GET_ID();
  let result: any = await getUserVoByIdUsingGet({
    id: id
  });
  if (result.code == 200) {
    user.value = result.data;
  }
};

// 更新用户信息
const updateUserInfo = async () => {
  const res = await updateMyUserUsingPost({
    userAvatar: newUserAvatar.value || user.value.userAvatar,
    userName: user.value.userName,
    userProfile: user.value.userProfile
  });
  if (res.code !== 200) {
    return ElMessage.error({
      duration: 1000,
      message: "更新用户信息失败"
    });
  }
  await userStore.updateAvatar(newUserAvatar.value || user.value.userAvatar);
  ElMessage.success({
    duration: 1000,
    message: "更新用户信息成功"
  });
  await getUserInformationById();
};

// 编辑昵称
const startEditing = () => {
  isEditing.value = true;
  newUserName.value = user.value.userName;
};

const saveEdit = () => {
  isEditing.value = false;
  user.value.userName = newUserName.value;
};

// 获取处方列表
const getPrescriptionList = async () => {
  loading.value = true;
  try {
    const res = await listMyPrescriptionVoByPageUsingPost({
      patientId: GET_ID(),
      current: pagination.value.current,
      pageSize: pagination.value.pageSize
    });
    if (res.code === 200) {
      prescriptionList.value = res.data.records;
      pagination.value.total = parseInt(res.data.total);
    } else {
      ElMessage.error(res.message || "获取处方列表失败");
    }
  } catch (error) {
    ElMessage.error("获取处方列表失败");
  } finally {
    loading.value = false;
  }
};

// 查看处方详情
const viewPrescriptionDetail = (row) => {
  currentPrescription.value = { ...row };
  detailDialogVisible.value = true;
};

// 分页处理
const handleSizeChange = (size: number) => {
  pagination.value.pageSize = size;
  pagination.value.current = 1;
  getPrescriptionList();
};

const handleCurrentChange = (page: number) => {
  pagination.value.current = page;
  getPrescriptionList();
};
</script>

<style lang="scss">
.el-card__header {
  background-color: #fafafa;
}

.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 50%;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 96px;
  height: 96px;
  text-align: center;
}

.prescription-detail {
  .el-descriptions__body {
    background-color: #f5f7fa;
  }

  .el-textarea.is-disabled .el-textarea__inner {
    background-color: #fff;
    color: #606266;
    border-color: #e4e7ed;
    cursor: text;
  }
}
</style>
