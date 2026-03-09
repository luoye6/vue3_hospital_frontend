<template>
  <div class="appointment-container">
    <el-row :gutter="20" v-loading="loading">
      <el-col
        v-for="(schedule, index) in doctorSchedules"
        :key="index"
        :xs="24"
        :sm="12"
        :md="8"
        :lg="6"
      >
        <el-card class="doctor-card">
          <template #header>
            <div class="card-header">
              <el-avatar :size="60" :src="schedule.doctor?.doctorAvatar" />
              <div class="doctor-info">
                <h3>{{ schedule.doctor?.doctorName }}</h3>
                <p>{{ schedule.doctor?.doctorTitle }}</p>
                <p>科室：{{ schedule.doctor?.department?.departmentName }}</p>
                <!-- 新增科室展示 -->
              </div>
            </div>
          </template>

          <div class="schedule-info">
            <p>
              <strong>日期：</strong>{{ formatDate(schedule.scheduleDate) }}
            </p>
            <p><strong>时间段：</strong>{{ schedule.timeSlot }}</p>
            <p>
              <strong>可预约数：</strong
              >{{ schedule.maxAppointment - schedule.alreadyAppointment }}
            </p>
            <p><strong>预约费用：</strong>10元</p>
            <p>医生简介：{{ schedule.doctor?.doctorDescription }}</p>
            <!-- 新增医生简介展示 -->
          </div>

          <template #footer>
            <el-button
              type="primary"
              @click="handleAppointment(schedule)"
              :disabled="schedule.maxAppointment <= schedule.alreadyAppointment"
            >
              {{
                schedule.maxAppointment <= schedule.alreadyAppointment
                  ? "已约满"
                  : "预约挂号"
              }}
            </el-button>
          </template>
        </el-card>
      </el-col>
    </el-row>

    <el-dialog v-model="dialogVisible" title="预约挂号" width="30%">
      <el-form :model="appointmentForm" label-width="100px">
        <el-form-item label="症状描述">
          <el-input
            v-model="appointmentForm.symptomDescription"
            type="textarea"
            :rows="3"
            placeholder="请简要描述您的症状"
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmAppointment"
          >确认预约
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from "vue";
import { ElMessage } from "element-plus";

import dayjs from "dayjs";
import { listDoctorScheduleVoByPageUsingPost } from "@/api/doctorScheduleController";
import { bookAppointmentUsingPost } from "@/api/appointmentController";
import { getDoctorVoByIdUsingGet } from "@/api/doctorController";
import { GET_ID } from "@/utils/token";
import { getDepartmentVoByIdUsingGet } from "@/api/departmentController";

// 当日医生排班数据
const doctorSchedules = ref([]);
const loading = ref(false);

// 预约表单
const dialogVisible = ref(false);
const appointmentForm = ref({
  doctorScheduleId: 0,
  symptomDescription: "",
  paymentAmount: 10
});

// 获取当日医生排班
const fetchDoctorSchedules = async () => {
  try {
    loading.value = true;
    const today = dayjs().format("YYYY-MM-DD");

    const res = await listDoctorScheduleVoByPageUsingPost({
      scheduleDate: today,
      pageSize: 100 // 获取足够多的数据
    });

    if (res.code === 200 && res.data?.records) {
      doctorSchedules.value = res.data.records;

      // 获取每个排班的医生信息
      await Promise.all(
        doctorSchedules.value.map(async (schedule) => {
          if (schedule.doctorId) {
            const doctorRes = await getDoctorVoByIdUsingGet({
              id: schedule.doctorId
            });
            if (doctorRes.code === 200 && doctorRes.data) {
              schedule.doctor = doctorRes.data;

              // 获取医生的科室信息
              if (doctorRes.data.departmentId) {
                const departmentRes = await getDepartmentVoByIdUsingGet({
                  id: doctorRes.data.departmentId
                });
                if (departmentRes.code === 200 && departmentRes.data) {
                  schedule.doctor.department = departmentRes.data;
                }
              }
            }
          }
        })
      );
    }
  } catch (error) {
    ElMessage.error("获取排班信息失败");
    console.error(error);
  } finally {
    loading.value = false;
  }
};

// 格式化日期
const formatDate = (dateStr: string | undefined) => {
  if (!dateStr) return "";
  return dayjs(dateStr).format("YYYY年MM月DD日");
};

// 点击预约按钮
const handleAppointment = (schedule) => {
  appointmentForm.value = {
    doctorScheduleId: schedule.id || 0,
    symptomDescription: "",
    paymentAmount: 10
  };
  dialogVisible.value = true;
};

// 确认预约
const confirmAppointment = async () => {
  try {
    if (!appointmentForm.value.symptomDescription) {
      ElMessage.warning("请填写症状描述");
      return;
    }

    const res = await bookAppointmentUsingPost({
      doctorScheduleId: appointmentForm.value.doctorScheduleId,
      patientId: GET_ID(),
      paymentAmount: appointmentForm.value.paymentAmount,
      symptomDescription: appointmentForm.value.symptomDescription
    });

    if (res.code === 200 && res.data) {
      ElMessage.success("预约成功");
      dialogVisible.value = false;
      // 刷新排班数据
      await fetchDoctorSchedules();
    } else {
      ElMessage.error(res.message || "预约失败");
    }
  } catch (error) {
    ElMessage.error("预约失败");
    console.error(error);
  }
};

// 初始化加载数据
onMounted(() => {
  fetchDoctorSchedules();
  ElMessage.info({
    message: "注意只获取当日排班的医生信息表",
    duration: 1500
  });
});
</script>

<style scoped>
.appointment-container {
  padding: 20px;
}

.doctor-card {
  margin-bottom: 20px;
  height: 100%;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 15px;
}

.doctor-info h3 {
  margin: 0;
  font-size: 18px;
}

.doctor-info p {
  margin: 5px 0 0;
  color: #666;
}

.schedule-info {
  line-height: 1.8;
}

.schedule-info strong {
  color: #333;
}
</style>
