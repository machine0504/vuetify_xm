<template>
  <v-container>
    <v-row dense>
      <v-col cols="12">
        <v-card elevation="12" v-if="versionType.indexOf('邢台')!=-1">
          <v-card-title class="headline" style="text-indent: 48px;">尊敬的用户，欢迎并敬请仔细阅读本协议：</v-card-title>
          <v-card-title class="headline" style="text-indent: 48px;">我们将依据本协议的规定提供服务，本协议具有合同法律效力。您必须完全同意以下所有条款并完成个人资料的填写。您使用本项服务的行为将视为对本协议的认同，并同意接受本协议各项条款的约束。</v-card-title>
          <v-card-subtitle>（1）申请人承诺所提交的申请材料、信息真实、合法、有效，如有不实，由申请人承担一切法律责任。</v-card-subtitle>
          <v-card-subtitle>（2）申请交易事项为申请人真实意思表示，申请人已对交易房屋的客观状态及法律属性全面了解。</v-card-subtitle>
          <v-card-subtitle>（3）出卖人应当就合同重大事项对买受人尽到提示义务。买受人应当审慎签订合同，在签订本合同前，要仔细阅读合同条款，特别是审阅其中具有选择性、补充性、修改性的内容，注意防范潜在的市场风险和交易风险。如遇延期交房纠纷，应按照合同约定的方式履行赔偿。</v-card-subtitle>
          <v-card-subtitle>（4）申请查询房屋交易与产权管理信息的，录入身份信息即可自行在邢台市房屋交易与产权管理中心或房屋交易便民服务点设置的自助打印机上自助打印《房屋交易与产权管理信息查询证明》。</v-card-subtitle>
          <v-card-subtitle>（5）申请房屋交易网签并经备案办结后,申请人可在邢台市房屋交易与产权管理中心或房屋交易便民服务点设置的自助打印机上自助打印房屋交易确认书，也可到邢台市房屋交易与产权管理中心相应服务窗口打印房屋交易网签合同、备案确认书。</v-card-subtitle>
          <v-card-title class="headline dwtitle" style="justify-content: flex-end;">邢台市房屋交易与产权管理中心</v-card-title>
          <v-card-actions>
            <v-row justify="center">
              <v-btn color="#3B94FF" @click="returnpage" width="40%" max-width="300" dark>我已知晓</v-btn>
            </v-row>
          </v-card-actions>
        </v-card>
         <v-card elevation="12" v-else>
          <v-card-title class="headline">第一条</v-card-title>
          <v-card-subtitle>欢迎您进入不动产登记交易税收一体化平台，我们将为您提供安全、便捷的线上申请服务。为了能顺利使用本系统，请您仔细阅读本须知。</v-card-subtitle>
          <v-card-title class="headline">第二条</v-card-title>
          <v-card-subtitle>
            线上办理房屋买卖转移登记需要满足以下条件：1、房屋没有处于抵押状态，且未被法院查封。
            2、买卖双方均为具有完全民事行为能力的成年人。3、购房人不需享受拆迁税收减免政策。
            4、水、电、气、有线电视的欠费由房屋出卖方承担；税款支付事宜由当事人自行协商，可由当事人一方或买卖双方分开交纳，支付前请确保账户已开通网上大额支付服务功能。
          </v-card-subtitle>
          <v-card-title class="headline">第三条</v-card-title>
          <v-card-subtitle>
            线上办理流程: （1）卖方填写合同信息并提交给房屋共有人确认（2）卖方把合同信息在线分享给买方
            （3）买方补充合同信息并提交给房屋共有人确认后告知卖方（4）卖方网上提交申请（5）房产、税务、不动产进行并行审核，审核结果将由短信通知
            （6）买方将购房款转入资金监管账户（7）买卖双方在线缴纳税、费、资金（8）登记机构登簿、制证、发证（9）其中一位当事人当面签收证书。
          </v-card-subtitle>
          <v-card-title class="headline">第四条</v-card-title>
          <v-card-subtitle>在提交申请时，您应对上传的信息和申请材料的真实性、合法性和有效性负责。对提供虚假信息、使用伪造、编造材料的,审核机构有权撤销本次申请，并作为个人失信记录予以记载，并由申请人承担法律责任和经济责任。</v-card-subtitle>
          <v-card-title class="headline">第五条</v-card-title>
          <v-card-subtitle>审核通过后请您仔细核对缴款明细项，确认并缴费将正式进入登簿、制证环节，无法撤销本次网办业务。</v-card-subtitle>
          <v-card-actions>
            <v-row justify="center">
              <v-btn color="#3B94FF" @click="returnpage" width="40%" max-width="300" dark>我已知晓</v-btn>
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
          versionType:window.baseConfig.versionType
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
<style scoped>
p{
  text-indent: 16px;
}
.dwtitle{
  font-size: 20px !important;
}
</style>