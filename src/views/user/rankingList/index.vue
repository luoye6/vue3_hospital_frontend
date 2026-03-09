<template>
  <div class="page-container">
    <div class="main-content">
      <DoctorScheduleRank />
    </div>
  </div>
</template>

<script lang="ts" setup>
import DoctorScheduleRank from "@/components/doctorRankList/index.vue";
</script>

<style scoped>
.page-container {
  padding: 20px;
}

.main-content {
  margin-top: 20px;
}
</style>
