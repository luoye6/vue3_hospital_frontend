<template>
  <div class="doctor-rank-container">
    <el-card shadow="hover" class="rank-card">
      <template #header>
        <div class="card-header">
          <span>医生出诊排行榜</span>
        </div>
      </template>

      <div class="rank-content">
        <div class="chart-container">
          <div ref="pieChart" style="width: 100%; height: 400px"></div>
        </div>

        <div class="table-container">
          <el-table
            :data="rankData"
            border
            stripe
            style="width: 100%"
            :header-cell-style="{ background: '#f5f7fa' }"
          >
            <el-table-column prop="doctorName" label="医生姓名" width="180" />
            <el-table-column
              prop="scheduleCount"
              label="出诊次数"
              width="180"
              sortable
            />
            <el-table-column label="排名">
              <template #default="{ $index }">
                <el-tag type="success">
                  {{ $index + 1 }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作">
              <template #default="{ row }">
                <el-button
                  type="primary"
                  size="small"
                  @click="showDoctorDetail(row.doctorId)"
                >
                  查看详情
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </el-card>

    <!-- 医生详情对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="`医生详情 - ${doctorDetail.doctorName || ''}`"
      width="50%"
      center
    >
      <el-descriptions border :column="2" v-if="doctorDetail.id">
        <el-descriptions-item label="医生头像">
          <el-avatar
            :size="100"
            :src="doctorDetail.doctorAvatar"
            v-if="doctorDetail.doctorAvatar"
          />
          <el-avatar :size="100" :icon="UserFilled" v-else />
        </el-descriptions-item>
        <el-descriptions-item label="医生姓名">
          {{ doctorDetail.doctorName }}
        </el-descriptions-item>
        <el-descriptions-item label="医生性别">
          {{ doctorDetail.doctorSex || "未知" }}
        </el-descriptions-item>
        <el-descriptions-item label="医生职称">
          {{ doctorDetail.doctorTitle || "未知" }}
        </el-descriptions-item>
        <el-descriptions-item label="所属科室">
          {{ departmentName || "未知" }}
        </el-descriptions-item>
        <el-descriptions-item label="医生简介" :span="2">
          {{ doctorDetail.doctorDescription || "暂无简介" }}
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">
          {{ formatTime(doctorDetail.createTime) }}
        </el-descriptions-item>
        <el-descriptions-item label="更新时间">
          {{ formatTime(doctorDetail.updateTime) }}
        </el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="dialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from "vue";
import * as echarts from "echarts";
import { getDoctorScheduleRankTop10UsingGet } from "@/api/doctorScheduleController";
import { getDoctorVoByIdUsingGet } from "@/api/doctorController";
import { UserFilled } from "@element-plus/icons-vue";
import { ElMessage } from "element-plus";
import { getDepartmentVoByIdUsingGet } from "@/api/departmentController";

// 图表引用
const pieChart = ref<HTMLElement | null>(null);

// 排行榜数据
const rankData = ref([]);

// 对话框控制
const dialogVisible = ref(false);
const doctorDetail = ref({});
const departmentName = ref("");

// 初始化图表
let chartInstance: echarts.ECharts | null = null;

// 获取排行榜数据
const fetchRankData = async () => {
  try {
    const res = await getDoctorScheduleRankTop10UsingGet();
    if (res.code === 200 && res.data) {
      rankData.value = res.data;
      initChart();
    }
  } catch (error) {
    console.error("获取医生出诊排行榜失败:", error);
    ElMessage.error("获取医生出诊排行榜失败");
  }
};

// 初始化饼图
const initChart = () => {
  if (!pieChart.value || rankData.value.length === 0) return;

  // 准备图表数据
  const chartData = rankData.value.map((item) => ({
    name: item.doctorName,
    value: item.scheduleCount
  }));

  // 初始化图表实例
  chartInstance = echarts.init(pieChart.value);

  // 设置图表配置
  const option = {
    title: {
      text: "医生出诊次数占比",
      left: "center"
    },
    tooltip: {
      trigger: "item",
      formatter: "{a} <br/>{b}: {c}次 ({d}%)"
    },
    legend: {
      orient: "vertical",
      left: "left",
      data: chartData.map((item) => item.name)
    },
    series: [
      {
        name: "出诊次数",
        type: "pie",
        radius: ["50%", "70%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: "#fff",
          borderWidth: 2
        },
        label: {
          show: false,
          position: "center"
        },
        emphasis: {
          label: {
            show: true,
            fontSize: "18",
            fontWeight: "bold",
            formatter: "{b}\n{c}次 ({d}%)"
          }
        },
        labelLine: {
          show: false
        },
        data: chartData
      }
    ],
    color: [
      "#5470c6",
      "#91cc75",
      "#fac858",
      "#ee6666",
      "#73c0de",
      "#3ba272",
      "#fc8452",
      "#9a60b4",
      "#ea7ccc",
      "#60c0dd"
    ]
  };

  chartInstance.setOption(option);

  // 响应式调整
  window.addEventListener("resize", () => {
    chartInstance?.resize();
  });
};

// 格式化时间
const formatTime = (timeStr?: string) => {
  if (!timeStr) return "未知";
  return new Date(timeStr).toLocaleString();
};

// 显示医生详情
const showDoctorDetail = async (doctorId: number) => {
  try {
    const res = await getDoctorVoByIdUsingGet({ id: doctorId });
    if (res.code === 200 && res.data) {
      doctorDetail.value = res.data;
      // 这里可以根据departmentId获取科室名称，如果需要的话
      const department = await getDepartmentVoByIdUsingGet({
        id: res.data.departmentId
      });
      console.log(department);
      departmentName.value = department.data.departmentName;
      // departmentName.value = await getDepartmentName(res.data.departmentId);
      dialogVisible.value = true;
    } else {
      ElMessage.error("获取医生详情失败");
    }
  } catch (error) {
    console.error("获取医生详情失败:", error);
    ElMessage.error("获取医生详情失败");
  }
};

// 组件挂载时获取数据
onMounted(() => {
  fetchRankData();
});

// 组件卸载时销毁图表
onUnmounted(() => {
  if (chartInstance) {
    chartInstance.dispose();
    chartInstance = null;
  }
});
</script>

<style scoped>
.doctor-rank-container {
  padding: 20px;
}

.rank-card {
  border-radius: 8px;
}

.card-header {
  font-size: 18px;
  font-weight: bold;
}

.rank-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.chart-container {
  background-color: #fff;
  border-radius: 8px;
  padding: 10px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.table-container {
  margin-top: 20px;
}

@media (max-width: 768px) {
  .rank-content {
    flex-direction: column;
  }

  .chart-container {
    width: 100%;
  }
}

/* 对话框样式调整 */
:deep(.el-dialog__body) {
  padding: 20px;
}

:deep(.el-descriptions) {
  margin-top: 20px;
}

:deep(.el-descriptions__label) {
  width: 100px;
  text-align: right;
  font-weight: bold;
}
</style>
