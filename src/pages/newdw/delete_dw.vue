<template>
    <v-app>
      <!-- 顶部导航栏：返回 + 页面标题 -->
      <v-app-bar app color="primary" dark>
        <v-btn icon @click="goBack" class="mr-2">
          <v-icon>mdi-arrow-left</v-icon>
        </v-btn>
        <v-toolbar-title>单位注销</v-toolbar-title>
      </v-app-bar>
  
      <!-- 主内容区域 -->
      <v-main class="pa-4">
        <v-container fluid>
          <!-- 业务信息区域 -->
          <v-card class="mb-4" elevation="2">
            <v-card-text>
              <v-row>
                <v-col cols="12">
                  <span class="font-weight-medium">业务信息</span>
                </v-col>
                <v-col cols="12" md="6" class="mt-2">
                  <v-text-field
                    v-model="businessNo"
                    label="业务编号"
                    disabled
                    append-inner-text="保存后自动配置"
                    append-inner-class="text-caption text-secondary"
                  ></v-text-field>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
  
          <!-- 单位信息区域（只读展示已有信息） -->
          <v-card class="mb-4" elevation="2">
            <v-card-title class="bg-light-blue lighten-5 py-2">
              <span>单位信息</span>
            </v-card-title>
            <v-card-text>
              <!-- 第一行：行政区、单位类别、单位全称 -->
              <v-row class="mb-2">
                <v-col cols="12" md="4">
                  <v-text-field
                    v-model="unitInfo.district"
                    label="行政区别"
                    disabled
                    variant="outlined"
                    density="compact"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="4">
                  <v-select
                    v-model="unitInfo.category"
                    label="单位类别"
                    :items="unitCategories"
                    disabled
                    variant="outlined"
                    density="compact"
                  ></v-select>
                </v-col>
                <v-col cols="12" md="4">
                  <v-text-field
                    v-model="unitInfo.fullName"
                    label="单位全称"
                    disabled
                    variant="outlined"
                    density="compact"
                    append-inner-icon="mdi-information-outline"
                    append-inner-tooltip="展示当前单位基本信息"
                  ></v-text-field>
                </v-col>
              </v-row>
  
              <!-- 第二行：证件类别、证件号码、所属行业 -->
              <v-row class="mb-2">
                <v-col cols="12" md="4">
                  <v-select
                    v-model="unitInfo.certType"
                    label="证件类别"
                    :items="certTypes"
                    disabled
                    variant="outlined"
                    density="compact"
                  ></v-select>
                </v-col>
                <v-col cols="12" md="4">
                  <v-text-field
                    v-model="unitInfo.certNo"
                    label="证件号码"
                    disabled
                    variant="outlined"
                    density="compact"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="4">
                  <v-select
                    v-model="unitInfo.industry"
                    label="所属行业"
                    :items="industries"
                    disabled
                    variant="outlined"
                    density="compact"
                  ></v-select>
                </v-col>
              </v-row>
  
              <!-- 第三行：资质证件号码、资质生效日期、资质失效日期 -->
              <v-row class="mb-2">
                <v-col cols="12" md="4">
                  <v-text-field
                    v-model="unitInfo.qualificationCertNo"
                    label="资质证件号码"
                    disabled
                    variant="outlined"
                    density="compact"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="4">
                  <v-select
                    v-model="unitInfo.qualificationStartDate"
                    label="资质生效日期"
                    :items="qualificationDates"
                    disabled
                    variant="outlined"
                    density="compact"
                  ></v-select>
                </v-col>
                <v-col cols="12" md="4">
                  <v-select
                    v-model="unitInfo.qualificationEndDate"
                    label="资质失效日期"
                    :items="qualificationDates"
                    disabled
                    variant="outlined"
                    density="compact"
                  ></v-select>
                </v-col>
              </v-row>
  
              <!-- 第四行：法定代表人信息 -->
              <v-row class="mb-2">
                <v-col cols="12" md="4">
                  <v-text-field
                    v-model="unitInfo.legalRepName"
                    label="法定代表人姓名"
                    disabled
                    variant="outlined"
                    density="compact"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="4">
                  <v-select
                    v-model="unitInfo.legalRepCertType"
                    label="法定代表人证件类别"
                    :items="certTypes"
                    disabled
                    variant="outlined"
                    density="compact"
                  ></v-select>
                </v-col>
                <v-col cols="12" md="4">
                  <v-text-field
                    v-model="unitInfo.legalRepCertNo"
                    label="法定代表人证件号码"
                    disabled
                    variant="outlined"
                    density="compact"
                  ></v-text-field>
                </v-col>
              </v-row>
  
              <!-- 第五行：联系信息 -->
              <v-row class="mb-2">
                <v-col cols="12" md="4">
                  <v-text-field
                    v-model="unitInfo.legalRepPhone"
                    label="法定代表人联系电话"
                    disabled
                    variant="outlined"
                    density="compact"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="4">
                  <v-text-field
                    v-model="unitInfo.adminName"
                    label="单位管理员姓名"
                    disabled
                    variant="outlined"
                    density="compact"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="4">
                  <v-text-field
                    v-model="unitInfo.adminCertNo"
                    label="单位管理员证件号码"
                    disabled
                    variant="outlined"
                    density="compact"
                  ></v-text-field>
                </v-col>
              </v-row>
  
              <!-- 第六行：更多联系信息 -->
              <v-row class="mb-2">
                <v-col cols="12" md="4">
                  <v-text-field
                    v-model="unitInfo.adminPhone"
                    label="单位管理员联系电话"
                    disabled
                    variant="outlined"
                    density="compact"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="4">
                  <v-text-field
                    v-model="unitInfo.fixedPhone"
                    label="固定电话"
                    disabled
                    variant="outlined"
                    density="compact"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="4">
                  <v-text-field
                    v-model="unitInfo.address"
                    label="详细地址"
                    disabled
                    variant="outlined"
                    density="compact"
                  ></v-text-field>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
  
          <!-- 注销信息区域（可编辑） -->
          <v-card class="mb-4" elevation="2">
            <v-card-title class="bg-light-red lighten-5 py-2">
              <span>注销信息</span>
            </v-card-title>
            <v-card-text>
              <!-- 第一行：注销原因、注销申请日期、经办人姓名 -->
              <v-row class="mb-2">
                <v-col cols="12" md="4">
                  <v-select
                    v-model="cancelInfo.reason"
                    label="注销原因"
                    :items="cancelReasons"
                    variant="outlined"
                    density="compact"
                    required
                  ></v-select>
                </v-col>
                <v-col cols="12" md="4">
                  <v-select
                    v-model="cancelInfo.applyDate"
                    label="注销申请日期"
                    :items="cancelDates"
                    variant="outlined"
                    density="compact"
                    required
                  ></v-select>
                </v-col>
                <v-col cols="12" md="4">
                  <v-text-field
                    v-model="cancelInfo.operatorName"
                    label="经办人姓名"
                    variant="outlined"
                    density="compact"
                    required
                  ></v-text-field>
                </v-col>
              </v-row>
  
              <!-- 第二行：经办人证件信息 -->
              <v-row class="mb-2">
                <v-col cols="12" md="4">
                  <v-select
                    v-model="cancelInfo.operatorCertType"
                    label="经办人证件类别"
                    :items="certTypes"
                    variant="outlined"
                    density="compact"
                    required
                  ></v-select>
                </v-col>
                <v-col cols="12" md="4">
                  <v-text-field
                    v-model="cancelInfo.operatorCertNo"
                    label="经办人证件号码"
                    variant="outlined"
                    density="compact"
                    required
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="4">
                  <v-text-field
                    v-model="cancelInfo.operatorPhone"
                    label="经办人联系电话"
                    variant="outlined"
                    density="compact"
                    required
                  ></v-text-field>
                </v-col>
              </v-row>
  
              <!-- 第三行：备注说明 -->
              <v-row class="mb-2">
                <v-col cols="12">
                  <v-text-field
                    v-model="cancelInfo.remark"
                    label="备注说明"
                    variant="outlined"
                    density="compact"
                    multi-line
                    rows="2"
                  ></v-text-field>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
  
          <!-- 提交按钮 -->
          <v-row justify="center" class="mt-2">
            <v-btn
              color="primary"
              @click="submitCancel"
              elevation="2"
              large
              :loading="isSubmitting"
            >
              <v-icon left>mdi-send</v-icon>
              提交注销申请
            </v-btn>
          </v-row>
        </v-container>
      </v-main>
    </v-app>
  </template>
  
  <script>
  export default {
    data() {
      return {
        // 业务信息
        businessNo: "",
        // 单位已有信息（模拟数据）
        unitInfo: {
          district: "海城区",
          category: "开发企业",
          fullName: "测试开发企业新建",
          certType: "统一社会信用代码",
          certNo: "111111",
          industry: "房地产",
          qualificationCertNo: "",
          qualificationStartDate: "",
          qualificationEndDate: "",
          legalRepName: "",
          legalRepCertType: "居民身份证",
          legalRepCertNo: "",
          legalRepPhone: "",
          adminName: "李成洪",
          adminCertNo: "511321199702220594",
          adminPhone: "15008220983",
          fixedPhone: "",
          address: "",
        },
        // 注销信息（用户填写）
        cancelInfo: {
          reason: "",
          applyDate: "", // 默认为空，通过下拉选择
          operatorName: "",
          operatorCertType: "居民身份证",
          operatorCertNo: "",
          operatorPhone: "",
          remark: "",
        },
        // 下拉选项数据源
        unitCategories: ["开发企业", "事业单位", "政府机关", "社会组织", "其他"],
        certTypes: ["居民身份证", "统一社会信用代码", "营业执照"],
        industries: ["房地产", "科技", "教育", "医疗", "其他"],
        cancelReasons: ["业务终止", "合并重组", "依法撤销", "其他原因"],
        // 日期下拉选项（动态生成）
        cancelDates: [],
        qualificationDates: [],
        // 提交状态
        isSubmitting: false,
      };
    },
    created() {
      // 生成日期选项（近30天 + 未来7天）
      this.generateDateOptions();
    },
    methods: {
      // 生成日期下拉选项
      generateDateOptions() {
        const dates = [];
        const today = new Date();
        
        // 生成近30天的日期
        for (let i = 30; i >= 0; i--) {
          const date = new Date(today);
          date.setDate(today.getDate() - i);
          const formatted = this.formatDate(date);
          dates.push(formatted);
        }
        
        // 生成未来7天的日期
        for (let i = 1; i <= 7; i++) {
          const date = new Date(today);
          date.setDate(today.getDate() + i);
          const formatted = this.formatDate(date);
          dates.push(formatted);
        }
        
        this.cancelDates = dates;
        this.qualificationDates = [...dates]; // 资质日期使用相同的选项集
        
        // 设置默认选中今天
        this.cancelInfo.applyDate = this.formatDate(today);
      },
      
      // 格式化日期为YYYY-MM-DD
      formatDate(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
      },
      
      // 返回上一页
      goBack() {
        this.$router.go(-1); // 需结合项目路由逻辑调整
      },
      
      // 提交注销申请
      async submitCancel() {
        this.isSubmitting = true;
        try {
          // 模拟接口请求
          await new Promise((resolve) => setTimeout(resolve, 1500));
          this.$toast.success("注销申请提交成功！");
          this.goBack();
        } catch (err) {
          this.$toast.error("提交失败，请稍后重试");
        } finally {
          this.isSubmitting = false;
        }
      },
    },
  };
  </script>
  
  <style scoped>
  /* 只读字段样式区分 */
  ::v-deep .v-text-field--disabled,
  ::v-deep .v-select--disabled {
    background-color: rgba(245, 245, 245, 0.8) !important;
  }
  
  /* 日期下拉选项的样式优化 */
  ::v-deep .v-select-item {
    padding: 8px 16px;
  }
  </style>