<template>
  <div class="prescription-admin">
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
          <el-form-item label="预约ID">
            <el-input
              v-model="queryParams.appointmentId"
              placeholder="请输入预约ID"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="诊断结果">
            <el-input
              v-model="queryParams.diagnosticResult"
              placeholder="请输入诊断结果"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="处方内容">
            <el-input
              v-model="queryParams.prescriptionContent"
              placeholder="请输入处方内容"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item>
            <el-button @click="resetQuery">重置</el-button>
            <el-button type="primary" @click="getPrescriptionList"
              >查询
            </el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-card>

    <!-- 处方列表表格 -->
    <el-card>
      <el-table :data="prescriptionList" style="width: 100%" :loading="loading">
        <el-table-column prop="id" label="处方ID" width="100" />
        <el-table-column prop="patientId" label="患者ID" width="100" />
        <el-table-column prop="appointmentId" label="预约ID" width="100" />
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
        <el-table-column prop="updateTime" label="更新时间" width="180" />
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button
              type="primary"
              @click="showEditDialog(row.id)"
              size="small"
              >修改
            </el-button>
            <el-popconfirm
              title="确定要删除该处方吗？"
              @confirm="deletePrescription(row)"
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

    <!-- 修改处方的对话框 -->
    <el-dialog
      title="修改处方"
      v-model="editDialogVisible"
      width="50%"
      @close="resetEditForm"
    >
      <el-form :model="editForm" ref="editFormRef" label-width="100px">
        <el-form-item label="患者ID" prop="patientId">
          <el-input v-model="editForm.patientId" disabled />
        </el-form-item>
        <el-form-item label="预约ID" prop="appointmentId">
          <el-input v-model="editForm.appointmentId" disabled />
        </el-form-item>
        <el-form-item label="诊断结果" prop="diagnosticResult">
          <el-input type="textarea" v-model="editForm.diagnosticResult" />
        </el-form-item>
        <el-form-item label="处方内容" prop="prescriptionContent">
          <el-input type="textarea" v-model="editForm.prescriptionContent" />
        </el-form-item>
        <el-form-item label="注意事项" prop="precautions">
          <el-input type="textarea" v-model="editForm.precautions" />
        </el-form-item>
      </el-form>
      <span class="dialog-footer">
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="updatePrescription">确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { ElMessage, ElForm } from "element-plus";
import {
  listPrescriptionVoByPageUsingPost,
  deletePrescriptionUsingPost,
  getPrescriptionVoByIdUsingGet,
  updatePrescriptionUsingPost
} from "@/api/prescriptionController";

// 查询参数
const queryParams = ref({
  patientId: "",
  appointmentId: "",
  diagnosticResult: "",
  prescriptionContent: "",
  precautions: ""
});

// 处方列表
const prescriptionList = ref([]);
const loading = ref(false);

// 分页配置
const paginationConfig = ref({
  pageSize: 10,
  total: 0,
  current: 1
});

// 对话框状态
const editDialogVisible = ref(false);

// 表单引用
const editFormRef = ref<InstanceType<typeof ElForm>>();

// 编辑表单数据
const editForm = ref({
  id: 0,
  patientId: "",
  appointmentId: "",
  diagnosticResult: "",
  prescriptionContent: "",
  precautions: ""
});

// 获取处方列表
const getPrescriptionList = async () => {
  loading.value = true;
  try {
    const res = await listPrescriptionVoByPageUsingPost({
      ...queryParams.value,
      current: paginationConfig.value.current,
      pageSize: paginationConfig.value.pageSize
    });
    if (res.code === 200) {
      prescriptionList.value = res.data.records;
      paginationConfig.value.total = parseInt(res.data.total);
    } else {
      ElMessage.error("获取处方列表失败");
    }
  } catch (error) {
    ElMessage.error("获取处方列表失败");
  } finally {
    loading.value = false;
  }
};

// 重置查询条件
const resetQuery = () => {
  queryParams.value = {
    patientId: "",
    appointmentId: "",
    diagnosticResult: "",
    prescriptionContent: "",
    precautions: ""
  };
  getPrescriptionList();
};

// 显示修改对话框
const showEditDialog = async (id: number) => {
  loading.value = true;
  try {
    const res = await getPrescriptionVoByIdUsingGet({ id });
    if (res.code === 200) {
      editForm.value = res.data;
      editDialogVisible.value = true;
    } else {
      ElMessage.error("获取处方信息失败");
    }
  } catch (error) {
    ElMessage.error("获取处方信息失败");
  } finally {
    loading.value = false;
  }
};

// 修改处方
const updatePrescription = async () => {
  try {
    const res = await updatePrescriptionUsingPost(editForm.value);
    if (res.code === 200) {
      ElMessage.success("修改处方成功");
      editDialogVisible.value = false;
      await getPrescriptionList();
    } else {
      ElMessage.error("修改处方失败");
    }
  } catch (error) {
    ElMessage.error("修改处方失败");
  }
};

// 删除处方
const deletePrescription = async (row) => {
  try {
    const res = await deletePrescriptionUsingPost({ id: row.id });
    if (res.code === 200) {
      ElMessage.success("删除处方成功");
      await getPrescriptionList();
    } else {
      ElMessage.error("删除处方失败");
    }
  } catch (error) {
    ElMessage.error("删除处方失败");
  }
};

// 重置编辑表单
const resetEditForm = () => {
  editForm.value = {
    id: 0,
    patientId: "",
    appointmentId: "",
    diagnosticResult: "",
    prescriptionContent: "",
    precautions: ""
  };
};

// 分页处理
const handleSizeChange = (size: number) => {
  paginationConfig.value.pageSize = size;
  getPrescriptionList();
};

const handleCurrentChange = (page: number) => {
  paginationConfig.value.current = page;
  getPrescriptionList();
};

// 初始化加载处方列表
onMounted(() => {
  getPrescriptionList();
});
</script>

<style scoped>
.prescription-admin {
  padding: 20px;
}
</style>
