<template>
  <v-container id="content">
    <v-form ref="form" lazy-validation v-model="valid">
      <v-row>
        <v-col cols="12" sm="12">
          <v-select
              dense
              :items="['0','0.25','0.5','0.75','1']"
              color="#9575cd"
              label="完成率"
              v-model="wcl"
              :rules="wclrules"
              prepend-icon="mdi-label-percent"
          ></v-select>
        </v-col>
      </v-row>

      <v-row>
        <v-col cols="12" sm="12">
          <v-select
              dense
              :items="['优秀','良好','一般','较差']"
              color="#9575cd"
              label="评价"
              v-model="pj"
              :rules="pjrules"
              prepend-icon="mdi-chat-processing"
          ></v-select>
        </v-col>
      </v-row>

      <v-row justify="center" align="center">
        <v-btn class="ma-2" color="#64b5f6" dark ripple large min-width="250" @click="pjFn">
          提交评价
        </v-btn>
      </v-row>
    </v-form>
  </v-container>

</template>

<script>
import moment from "moment";
export default {
  name: "wyd_yh_pl",
  data(){
    return{
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      valid:true,
      wcl:'',
      pj:'',
      wclrules: [v => !!v || "完成率不能为空"],
      pjrules:[v => !!v || "评价不能为空"],

      wydinfo:{}
    }
  },
  async mounted() {
    this.wydinfo = this.$route.query.wydinfo
  },
  methods: {
    //提交评价
    async pjFn() {
      this.wydinfo.wcl = this.wcl
      this.wydinfo.pj = this.pj
      this.wydinfo.pjsj =new moment().format("YYYY-MM-DD HH:mm:ss")

      await this.$http.post("/wyd/updateWydNotSupportNullEmptyString",this.wydinfo).then(async (res)=>{
        console.log(res)
        await this.$message.success("提交评价成功!",3000)
        this.$bit.router.push("/wyd_yh_list")
      })
    }
  }


}
</script>

<style scoped>

</style>