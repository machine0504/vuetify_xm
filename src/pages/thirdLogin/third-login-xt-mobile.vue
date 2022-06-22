<template>
    <v-container>
    <v-row dense>
      <v-col cols="12">
        <v-card elevation="12" v-if="showagrument">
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
  data() {
    return {
      showagrument:false
    }
  },
  created() {
    //邢台app-便利邢
    let queObj;
    queObj = JSON.parse(JSON.stringify(this.$route.query));
    this.xtlogin(queObj)
  },
  methods: {
    async xtlogin(queObj) {
      if (queObj.code) {
        this.$bit.storage.clear()
        this.$bit.session.clear()
        this.$store.commit('isLogin', false)
        await this.$http.get('/hbxt/yttdl?code=' + queObj.code).then(async (res1) => {
            //第一次登录
            if(res1.resgister){
                this.showagrument=true
                await this.$bit.storage.setItem('isLogin', true)
                await this.$bit.storage.setItem('isToken', res1.token)
                await this.$bit.storage.setItem('_fromLogin','/third-login-xt-mobile' + this.$bit.transformObjToUrl(this.$route.query))
                await this.$store.commit('isLogin', true)
            }else{
              await this.$bit.storage.setItem('isLogin', true)
              await this.$bit.storage.setItem('isToken', res1.token)
              await this.$bit.storage.setItem('_fromLogin','/third-login-xt-mobile' + this.$bit.transformObjToUrl(this.$route.query))
              await this.$store.commit('isLogin', true)
              //存到vuex
              await this.$api.getGrInfo().then(async (res2) => {
                res2.userinfo.dqdwlb = res2.dqdwlb[0].dwlb
                await this.$store.commit('userInfo/set', res2)
                await this.$bit.router.replace('/index');
              })
            }
          }).catch(async (err) => {
            await this.$loading.hide()
            await this.$confirm('获取个人信息失败,请退出重试。015HZJ', [
              { text: '知道了' },
            ])
          })
      } else {
        await this.$confirm('code不存在!', [
          {
            text: '知道了',
          },
        ])
      }
    },
    async returnpage(){
      await this.$api.getGrInfo().then(async (res2) => {
        res2.userinfo.dqdwlb = res2.dqdwlb[0].dwlb
        await this.$store.commit('userInfo/set', res2)
        await this.$bit.router.replace('/index');
      })
    }
  },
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