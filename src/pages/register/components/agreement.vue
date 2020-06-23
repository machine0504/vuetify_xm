<template>
  <v-container>
    <v-row dense>
      <v-col cols="12">
        <v-card color="#ECEFF1">
          <v-card-title class="headline">第一条</v-card-title>
          <v-card-subtitle>迎您进入连云港市不动产登记交易税收一体化平台，我们将为您提供安全、便捷的线上申请服务。为了能顺利使用本系统，请您仔细阅读本须知。</v-card-subtitle>
          <v-card-title class="headline">第二条</v-card-title>
          <v-card-subtitle>
            线上办理房屋买卖转移登记需要满足以下条件：1、房屋没有处于抵押状态，且未被法院查封。
            2、买卖双方均为具有完全民事行为能力的成年人。3、购房人不需享受拆迁税收减免政策。
            4、房屋位于连云港市主城区：海州区、连云区、连云港经济技术开发区、徐圩新区、连云港高新区、云台山风景名胜区。
            5、水、电、气、有线电视的欠费由房屋出卖方承担；税款支付事宜由当事人自行协商，可由当事人一方或买卖双方分开交纳，支付前请确保账户已开通网上大额支付服务功能。
          </v-card-subtitle>
          <v-card-title class="headline">第三条</v-card-title>
          <v-card-subtitle>
            线上办理流程: （1）卖方填写合同信息并提交给房屋共有人确认（2）卖方把合同信息在线分享给买方
            （3）买方补充合同信息并提交给房屋共有人确认后告知卖方（4）卖方网上提交申请（5）房产、税务、不动产进行并行审核，审核结果将由短信通知
            （6）买方将购房款转入资金监管账户（7）买卖双方在线缴纳税、费、资金（8）登记机构登簿、制证、发证（9）其中一位当事人当面签收证书
          </v-card-subtitle>
          <v-card-title class="headline">第四条</v-card-title>
          <v-card-subtitle>在提交申请时，您应对上传的信息和申请材料的真实性、合法性和有效性负责。对提供虚假信息、使用伪造、变造材料的,审核机构有权撤销本次申请，并作为个人失信记录予以记载，并由申请人承担法律责任和经济责任</v-card-subtitle>
          <v-card-title class="headline">第五条</v-card-title>
          <v-card-subtitle>审核通过后请您仔细核对缴款明细项，确认并缴费将正式进入登簿、制证环节，无法撤销本次网办业务。</v-card-subtitle>
          <v-card-title class="headline">第六条</v-card-title>
          <v-card-subtitle>欢迎您对我们的服务提出宝贵意见和建议，咨询电话：96510（自然资源和规划局），85411607（住建局），12366（税务局），85858855（铜陵一体化APP运维部）。</v-card-subtitle>
          <v-card-actions>
            <v-row justify="center">
              <v-btn color="#66BB6A" @click="returnpage" width="40%" max-width="300" dark>我已知晓</v-btn>
            </v-row>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
export default {
    data(){
        return{

        }
    },
    methods:{
        returnpage(){
            if(this.$route.query.id==='1'){
                this.$router.replace('/register')
            }else{
                this.$router.replace('/unitregister')
            }
        }
    }
}
</script>