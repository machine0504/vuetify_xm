<template>
  <!-- 水电气有线电视 -->
  <div class="modules-div">
    <v-form ref="form_gh2" lazy-validation>
      <div v-if="!notitle" class="bit-title">
        <bit-title :title="title"></bit-title>
      </div>
      <div class="modules-content">
				<template v-for="(ldgh,index) in data.ldgh">
					<!-- 水 -->
					<v-card outlined class="mb-2" v-if="ldgh.type==='water'" :key="'water_'+index">
					  <span class="pt-2" style="margin-left: 16px; color: #aaa; display: inline-block">
					    线上过户时需填写,如不需要线上过户请勿填写
					  </span>
					  <v-card-text class="pa-1 pb-3">
					    <v-row class="pa-0 ma-0">
					      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
					        <bit-input
					          auto-grow
					          label="自来水用户号"
					          :disabled="!canEdit()"
					          v-model="ldgh.account"
										@change="changeFn(ldgh)"
					        ></bit-input>
					      </v-col>
								
					      <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
					        <div style="display: flex; align-items: center">
					          <v-checkbox style="margin: 0;height: 32px;margin-right: -2px;" v-model="ldgh.sfyx" value="1" :disabled="ldgh.account==''" :checked="ldgh.account!=''&&ldgh.sfyx=='1'" ></v-checkbox>
					          <span style="font-size: 16px">
					            <!-- 我已确认以上自来水用户号及信息无误,同意<span style="color: #1976d2;cursor: pointer;">《自来水用户过户协议》</span>及线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span> -->
											我已确认以上自来水用户号及信息无误,同意线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span>
										</span>
					        </div>
					      </v-col>
					    </v-row>
					  </v-card-text>
					</v-card>
					<!-- 电 -->
					<v-card outlined class="mb-2" v-if="ldgh.type==='electricity'" :key="'electricity_'+index">
					  <span class="pt-2" style="margin-left: 16px; color: #aaa; display: inline-block">
					    线上过户时需填写,如不需要线上过户请勿填写
					  </span>
					  <v-card-text class="pa-1 pb-3">
					    <v-row class="pa-0 ma-0">
					      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
					        <bit-input
					          auto-grow
					          label="供电用户号"
					          :disabled="!canEdit()"
					          v-model="ldgh.account"
					    			@change="changeFn(ldgh)"
					        ></bit-input>
					      </v-col>
					    	
					      <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
					        <div style="display: flex; align-items: center">
					          <v-checkbox style="margin: 0;height: 32px;margin-right: -2px;" v-model="ldgh.sfyx" value="1" :disabled="ldgh.account==''" :checked="ldgh.account!=''&&ldgh.sfyx=='1'" ></v-checkbox>
					          <span style="font-size: 16px">
					            <!-- 我已确认以上供电用户号及信息无误,同意<span style="color: #1976d2;cursor: pointer;">《供电用户过户协议》</span>及线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span> -->
											我已确认以上自来水用户号及信息无误,同意线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span>
										</span>
					        </div>
					      </v-col>
					    </v-row>
					  </v-card-text>
					</v-card>
					<!-- 气 -->
					<v-card outlined class="mb-2" v-if="ldgh.type==='gas'" :key="'gas_'+index">
					  <span class="pt-2" style="margin-left: 16px; color: #aaa; display: inline-block">
					    线上过户时需填写,如不需要线上过户请勿填写
					  </span>
					  <v-card-text class="pa-1 pb-3">
					    <v-row class="pa-0 ma-0">
					      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
					        <bit-input
					          auto-grow
					          label="燃气用户号"
					          :disabled="!canEdit()"
					          v-model="ldgh.account"
					    			@change="changeFn(ldgh)"
					        ></bit-input>
					      </v-col>
					    	
					      <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
					        <div style="display: flex; align-items: center">
					          <v-checkbox style="margin: 0;height: 32px;margin-right: -2px;" v-model="ldgh.sfyx" value="1" :disabled="ldgh.account==''" :checked="ldgh.account!=''&&ldgh.sfyx=='1'" ></v-checkbox>
					          <span style="font-size: 16px">
					            <!-- 我已确认以上燃气用户号及信息无误,同意<span style="color: #1976d2;cursor: pointer;">《燃气用户过户协议》</span>及线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span> -->
											我已确认以上自来水用户号及信息无误,同意线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span>
										</span>
					        </div>
					      </v-col>
					    </v-row>
					  </v-card-text>
					</v-card>
					<!-- 有线电视 -->
					<v-card outlined class="mb-2" v-if="ldgh.type==='tv'" :key="'tv_'+index">
					  <span class="pt-2" style="margin-left: 16px; color: #aaa; display: inline-block">
					    线上过户时需填写,如不需要线上过户请勿填写
					  </span>
					  <v-card-text class="pa-1 pb-3">
					    <v-row class="pa-0 ma-0">
					      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
					        <bit-input
					          auto-grow
					          label="有线电视用户号"
					          :disabled="!canEdit()"
					          v-model="ldgh.account"
					    			@change="changeFn(ldgh)"
					        ></bit-input>
					      </v-col>
					    	
					      <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
					        <div style="display: flex; align-items: center">
					          <v-checkbox style="margin: 0;height: 32px;margin-right: -2px;" v-model="ldgh.sfyx" value="1" :disabled="ldgh.account==''" :checked="ldgh.account!=''&&ldgh.sfyx=='1'" ></v-checkbox>
					          <span style="font-size: 16px">
					            <!-- 我已确认以上有线电视用户号及信息无误,同意<span style="color: #1976d2;cursor: pointer;">《有线电视用户过户协议》</span>及线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span> -->
											我已确认以上自来水用户号及信息无误,同意线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span>
										</span>
					        </div>
					      </v-col>
					    </v-row>
					  </v-card-text>
					</v-card>
				</template>
      </div>
    </v-form>
  </div>
</template>
<script>
import { formRules } from "@/common/validate-rules.js";
export default {
  name: "hd2",
  props: {
    config: {
      type: Object,
      default: () => {
        return {};
      },
    },
    data: {
      type: Object,
      default: () => {
        return {};
      },
    },
    confirm: {
      type: Object,
      default: () => {
        return {};
      },
    },
    title: {
      type: String,
      default: "",
    },
    ywbh: {
      type: [String, Number],
      default: "",
    },
    ywdy: {
      type: Object,
      default: () => {
        return {};
      },
    },
    notitle: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  components: {},
  data() {
    return {
      formRules,
      versionType: window.baseConfig.versionType,
			isMiddleman:this.$bit.isMiddlemanFn(this.data,this.ywdy.hddy),
			isStaff:this.$bit.isStaffFn(this.data,this.ywdy.hddy),
			isAgent:this.$bit.isAgentFn(this.data,this.ywdy.hddy)
    };
  },
  created() {
    //初始赋值
		let waterExist = false,electricityExist = false,gasExist = false,tvExist = false;
		this.data.ldgh.forEach(val=>{
			if(val.type&&val.type==='water'){
				waterExist = true;
				if(val.account!=''&&val.account!=null&&val.account!=undefined){
					val.sfyx = '1';
				}
			}
			if(val.type&&val.type==='electricity'){
				electricityExist = true;
				if(val.account!=''&&val.account!=null&&val.account!=undefined){
					val.sfyx = '1';
				}
			}
			if(val.type&&val.type==='gas'){
				gasExist = true;
				if(val.account!=''&&val.account!=null&&val.account!=undefined){
					val.sfyx = '1';
				}
			}
			if(val.type&&val.type==='tv'){
				tvExist = true;
				if(val.account!=''&&val.account!=null&&val.account!=undefined){
					val.sfyx = '1';
				}
			}
		})
		if(!waterExist){
			this.data.ldgh.push({
				type:'water',
				account:'',
				zl: "",
				ye:'',
				sfyx: "0"
			})
		}
		if(!electricityExist){
			this.data.ldgh.push({
				type:'electricity',
				account:'',
				zl: "",
				ye:'',
				sfyx: "0"
			})
		}
		if(!gasExist){
			this.data.ldgh.push({
				type:'gas',
				account:'',
				zl: "",
				ye:'',
				sfyx: "0"
			})
		}
		if(!tvExist){
			this.data.ldgh.push({
				type:'tv',
				account:'',
				zl: "",
				ye:'',
				sfyx: "0"
			})
		}
  },
  mounted() {},
  methods: {
    reset() {
      this.$refs.form_gh2.reset();
    },
    validate() {
      return this.$refs.form_gh2.validate();
    },
		//changeFn
		changeFn(ldgh){
			if(ldgh.account==''||ldgh.account==null||ldgh.account==undefined){
				ldgh.sfyx = '0';
			}
		},
		canEdit() {
			if(this.ywdy.hddy.llywmc.indexOf('现房')!=-1&&this.data.hd.jfjfz&&this.data.hd.jfjfz=='是'){
				if(this.ywdy.hddy.hdwzh=='首活动'&&this.data.hd.hdwzh=='首活动'&&this.$bit.isFQRFn(this.data,this.ywdy.hddy)=='是'){
					return true;
				}else{
					return false;
				}
			}else  if (this.ywdy.hddy.llywmc.indexOf('期房') != -1 && this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
				return false;
			}else if (this.data.hd.wqzt == '已备案' || this.data.hd.wqzt == '已网签') {
				return false;
			} else {
				if (this.isMiddleman == '是') {
					if (this.confirm.jd_hasty == '是' || this.confirm.yd_hasty == '是') {
						return false;
					} else {
						return true;
					}
				} else if (this.isStaff == '是') {
					if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
						return true;
					} else {
						return false;
					}
				} else {
					return this.$bit.canEditYDFn(this.data, this.confirm);
				}
			}
		}
  }
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin-top: 4px;
  margin-bottom: 8px;
  position: relative;
}
.add-btn {
  min-width: initial !important;
  padding: 0 !important;
  margin-right: 4px;
}
.del-btn-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: -16px;
}
.del-btn {
  position: relative;
  right: 9px;
  top: 2px;
  z-index: 1;
  min-width: initial !important;
  padding: 0 !important;
}
</style>
