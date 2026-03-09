<template>
  <div style="display: flex; justify-content: center">
    <el-card style="width: 100%">
      <el-row style="font-size: 28px">欢迎使用智能 AI 患者就医平台 🎉</el-row>
      <el-row style="font-size: 20px; margin: 40px 0">
        智能 AI
        患者就医平台！在这里，您可以通过我们先进的医疗服务平台享受便捷的就医体验和专业的健康管理服务。
        🏥
      </el-row>
      <!-- 介绍 -->
      <el-row>
        <el-row>
          😀
          作为患者用户，您可以通过我们的平台进行预约挂号、查看医院公告、参与病友交流、症状自查、管理就诊日历、查看处方记录以及收藏健康文章。
        </el-row>
        <el-row style="margin: 20px 0">
          💻
          我们还提供智能导诊服务，帮助您快速找到合适的科室和医生，节省您的就医时间。
        </el-row>
        <el-row>
          🤝
          平台集成了丰富的医疗知识库，您可以通过症状自查功能获取初步的医疗建议，为您的健康保驾护航。
        </el-row>
        <el-row style="margin: 20px 0">
          👌
          通过就诊日历功能，您可以清晰管理自己的就医安排，处方记录功能则让您随时查看历史用药情况。
        </el-row>
        <el-row style="margin-bottom: 20px">
          🏁 无论您是患者还是医院管理员，智能 AI
          患者就医平台都致力于提供安全、高效、便捷的医疗服务，改善您的就医体验。
        </el-row>
      </el-row>
      <el-row class="card_container" style="margin: 40px 0">
        <el-card>
          <el-row style="margin: 15px 0; font-size: 20px; font-weight: bold">
            ⭐智能预约挂号
          </el-row>
          <el-row style="font-size: 16px; font-weight: bold; line-height: 24px">
            🐼平台提供便捷的在线预约挂号服务，支持按科室、医生、时间等多种方式预约，让您告别排队烦恼。
          </el-row>
        </el-card>
        <el-card>
          <el-row style="margin: 15px 0; font-size: 20px; font-weight: bold">
            ⭐症状自查导诊
          </el-row>
          <el-row style="font-size: 16px; font-weight: bold; line-height: 24px">
            🐶️基于强大的医疗知识库，平台提供智能症状自查服务，帮助您初步了解病情并推荐合适的科室。
          </el-row>
        </el-card>
        <el-card>
          <el-row style="margin: 15px 0; font-size: 20px; font-weight: bold">
            ⭐健康档案管理
          </el-row>
          <el-row style="font-size: 16px; font-weight: bold; line-height: 24px">
            🐰️平台为您建立完整的电子健康档案，记录您的就诊历史、处方信息和检查报告，方便随时查阅。
          </el-row>
        </el-card>
        <el-card>
          <el-row style="margin: 15px 0; font-size: 20px; font-weight: bold">
            ⭐病友交流社区
          </el-row>
          <el-row style="font-size: 16px; font-weight: bold; line-height: 24px">
            🐨提供安全可靠的病友交流平台，您可以分享就医经验、获取康复建议，与同病相怜的朋友互相支持。
          </el-row>
        </el-card>
        <el-card>
          <el-row style="margin: 15px 0; font-size: 20px; font-weight: bold">
            ⭐智能就医提醒
          </el-row>
          <el-row style="font-size: 16px; font-weight: bold; line-height: 24px">
            🐷平台提供智能化的就医提醒服务，包括预约提醒、用药提醒和复诊提醒，全方位守护您的健康。
          </el-row>
        </el-card>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
a {
  text-decoration: none;
  color: rgb(37, 130, 255);
  font-weight: bold;
}

.card_container {
  display: flex;
  justify-content: space-between;
  align-items: center;

  .el-card {
    height: 250px;
    flex-basis: calc(20% - 1rem);
    margin: 0 0.5rem;
  }
}
</style>
