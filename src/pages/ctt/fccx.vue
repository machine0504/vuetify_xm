<template>
  <v-container id="content" class="page-login" fluid>
    <v-container>
      <v-row class="applogo1" justify="center">
				<!-- <img src="@/assets/applogo1.gif" style="width: 100%;"/> -->
        <!--<v-img src="@/assets/applogo1.gif"></v-img> -->
      </v-row>
      <v-form ref="form" lazy-validation v-model="valid">
        <v-row>
          <v-col cols="12">
            <v-text-field
              prepend-icon="mdi-account"
              name="mc"
              v-model="mc"
              :rules="mcRules"
              label="全称"
              color="#9575cd"
            ></v-text-field>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12">
            <v-text-field
                prepend-icon="mdi-card"
                name="zjhm"
                v-model="zjhm"
                :rules="zjhmRules"
                label="证件号码"
                color="#9575cd"
            ></v-text-field>
          </v-col>
        </v-row>
      </v-form>
      <v-row class="mt-6" justify="center">
        <v-btn class="ma-2" dark ripple large min-width="250" color="#64B5F6" @click="testapi">
          查询
        </v-btn>
      </v-row>
      <v-row>
        <v-col cols="12">
          <v-text-field
              prepend-icon="mdi-edit"
              v-model="sfkb"
              name="sfkb"
              label="是否可办理业务"
              color="#9575cd"
              readonly=true
          ></v-text-field>
        </v-col>
      </v-row>
    </v-container>
		<v-container v-if="dqCity">
			<div class="city-div">
				<span>当前城市：</span>
				<a style="text-decoration: none;display: flex;align-items: center;color: #1976d2;" @click="showOverlayCity('/ctt/fccx')"> {{dqCity}} <v-icon size="24" style="color: #1976d2;">mdi-chevron-down</v-icon></a>
			</div>
		</v-container>
  </v-container>
</template>
<script>
import {ctt_fccxApi} from "@/apis/ctt-base";
export default {
	inject:['showOverlayCity','hideOverlayCity'],
  data() {
    return {
			hasCordova:false,
      dialog: false,
      valid: true,
      mc: "",
      pasShow: false,
      mcRules: [v => !!v || "全称不能为空"],
      zjhm: "",
      zjhmRules: [v => !!v || "证件号码不能为空"],
      //接口返回参数
      sfkb: "",
      cordovash: true,
      downUrl:''
    };
  },
  created() {

  },
	computed:{
		dqCity(){
			return window.baseConfig.versionType
		}
	},
	mounted() {
		if(window.cordova){
			this.hasCordova = true;
		}
	},
  methods: {
    async testapi() {
      this.sfkb="";
      /*if (this.$refs.form.validate()) {
        await ctt_fccxApi(this.mc, this.zjhm).then(async res => {
            if(res!=null){
              this.sfkb=res.sfkb;
            }
        })
      }*/
    }
  }
};
</script>
<style scoped>
.applogo1 {
  width: 55%;
  max-width: 250px;
  margin: 0 auto;
  padding-top: 24px;
}
#content {
  /* background: linear-gradient(to top, #64b5f6 10%, #b2ebf2 100%); */
  height: 100%;
}
.page-login{
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	align-items: center;
	flex-wrap: nowrap;
}
.city-div{
	display: flex;
	justify-content: center;
	align-items: center;
	flex-wrap: nowrap;
	margin-bottom: 10vh;
}
</style>