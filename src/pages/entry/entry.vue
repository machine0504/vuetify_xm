<template>
	<div class="page-entry px-3 py-4" v-if="!isLoad">
		<v-form ref="form">
			<v-card elevation="5" style="vertical-align: middle;">
				<!-- <v-card-title class="pa-2" style="justify-content: space-between;">
					<v-btn text color="primary"><v-icon size="20">mdi-crop-free</v-icon> <span style="line-height: 20px;">扫描产权证</span></v-btn>
					<v-btn text color="error" @click="closeFn">关闭</v-btn>
				</v-card-title> -->
				<v-card-text class="pa-0 ma-0">
					<v-row class="pa-0 ma-0">
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="权证号" v-model="entryData.ywdjzmzsh" :rules="formRules.NOEmpty"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input disabled label="权利人" v-model="entryData.grqch" :rules="formRules.NOEmpty"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input disabled auto-grow label="身份证号码" v-model="entryData.zjhm" :rules="formRules.NOEmpty"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input disabled label="共有情况" v-model="entryData.gyqk" :rules="formRules.NOEmpty"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="坐落" v-model="entryData.zl" :rules="formRules.NOEmpty"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="不动产单元号" v-model="entryData.bdcdydjdm" :rules="formRules.NOEmpty"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="权利类型" ></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="权利性质"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="规划用途" :rules="formRules.NOEmpty"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input label="建筑面积" suffix="㎡" ></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input label="套内建筑面积" suffix="㎡" ></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input label="建成时间" suffix="㎡" ></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input label="产权来源" suffix="㎡" ></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="自来水户号"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="国家电网户号"></bit-input>
						</v-col>
							<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="天燃气户号"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="有线电视户号"></bit-input>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-actions class="py-0">
					<v-row style="justify-content: flex-end;">
						<v-col cols="12" sm="12" md="3" lg="2"><v-btn color="primary" block large dark @click="submit">保存</v-btn></v-col>
					</v-row>
				</v-card-actions>
			</v-card>
		</v-form>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
	name: 'entry',
	components: {},
	data() {
		return {
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			formRules,
			isLoad:true,
			entryData:{},
			yideng: [],
			bussinfo:{},
			house:{},
			ydqlr:'',
			ywdjzmzsh:'',
			ywxh:'2102'
		};
	},
	async created() {
		await this.$loading.show();
	},
	async mounted() {
		await this.$loading.hide();
		this.entryData.grqch= this.grInfo.grqch;
		this.entryData.zjhm= this.grInfo.zjhm;
		console.log(this.grInfo)
		this.isLoad = false;
	},
	methods: {
		//关闭
		closeFn(){
			this.$bit.router.back();
		},
		//保存
		async submit() {
			if(this.$refs.form.validate()){
				let postData={house:this.house,yideng:this.yideng,bussinfo:this.bussinfo,ywxh:this.ywxh}
				await this.$http.post('/v1/business/save/step2',postData).then(async res=>{
					await this.$confirm('保存成功!',[{
						text:'知道了',
						onPress:()=>{
							this.$bit.router.back()
						}
					}])
				})
			}else{
				await this.$bit.scrollToErr();
			}
		}
	}
};
</script>
<style lang="scss" scoped></style>
