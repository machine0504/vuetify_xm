<template>
  <div class="mask bit-inputDialog" v-if="isShow">
		<v-card outlined width="90%" max-width="650" >
			<v-card-title>
				<span>{{data.length>1?('请输入'):(data[0].type=='select'?('请选择'+data[0].text):('请输入'+data[0].text))}}</span>
			</v-card-title>
			<v-card-text>
				<v-row >
					<v-form ref="form_inputDialog" lazy-validation style="width: 100%;">
						<template v-for="(item,index) in data">
							<v-col :key="'bit_inputDialog_'+index" class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
								<template v-if="item.type=='select'">
									<bit-select auto-grow :label="item.text" v-model="dialogData[item.value]" :items="item.items" :itemText="item.itemText" :itemValue="item.itemValue" :rules="formRules.NOEmpty"></bit-select>
								</template>
								<template v-else>
									<bit-input auto-grow :label="data.length>1?item.text:''" :placeholder="item.placeholder?item.placeholder:''" v-model="dialogData[item.value]" :rules="formRules.NOEmpty">
										<template v-if="item.ocr" slot="bitappend">
											<span class="ocr-span" @click="cardOCR(item)">读卡</span>
										</template>
									</bit-input>
								</template>
							</v-col>
						</template>
					</v-form>
				</v-row>
			</v-card-text>
			<v-card-actions style="display: flex;justify-content: center;align-items: center;">
				<v-btn style="margin: 0 10px;color:#fff;background-color: #ff5252 !important;border-color: #ff5252 !important;" @click="closeFn({})">关闭</v-btn>
				<v-btn style="margin: 0 10px;color:#fff;background-color: #1976d2 !important;border-color: #1976d2 !important;" @click="okFn">确定</v-btn>
			</v-card-actions>
		</v-card>
		 <externalDevices ref="externalDevices" v-show="false"></externalDevices>
  </div>
</template>
<script>
/*eslint-disable*/
import { formRules } from '@/common/validate-rules.js';
import externalDevices from "@/components/externalDevices/externalDevices.vue";
export default {
  name: "inputDialog",
  data() {
    return {
			formRules,
			externalDevices:null,
      data: [],
      callBack: () => {},
      colseBack: () => {},
      isShow: false,
			dialogData:{}
    };
  },
  components: { externalDevices },
  created() {

	},
  methods: {
		reset() {
		  this.$refs.form_inputDialog.reset();
		},
		validate() {
		  return this.$refs.form_inputDialog.validate();
		},
    //确定
		okFn(){
			if(this.validate()){
				this.isShow = false;
				this.callBack(this.dialogData);
			}	
		},
		//返回
		closeFn(res) {
			this.isShow = false;
			this.colseBack();
		},
		//读卡
		async cardOCR(item){
			if (this.$refs.externalDevices) {
				this.externalDevices = this.$refs.externalDevices;
			}
			if(this.externalDevices){
				let params = {
				  name:'cardOCR',
				  uuid:this.$bit.uuid()
				}
				await this.externalDevices.cardOCR(params).then(res=>{
					this.dialogData[item.value] = res.value.zjhm;
					this.$forceUpdate()
				})
			}	
		},
		
		
  }
};
</script>
<style scoped>
.mask {
  width: 100%;
  height: 100%;
  position: fixed;
  z-index: 900;
  left: 0px;
  top: 0px;
  background: rgba(0, 0, 0, 0.2);
}
.bit-inputDialog{
	display: flex;
	justify-content: center;
	align-items: center;
	overflow: hidden;
}
.ocr-span{
	display: flex;
	justify-content: center;
	align-items: center;
	font-size: 14px;
	line-height: 35px;
	margin-top: -6px;
	background-color: rgb(25, 118, 210) !important;
	color: #fff;
	min-width: 62px;
	border-radius: 5px;
	cursor: pointer;
}
</style>
