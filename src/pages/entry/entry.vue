<template>
	<div class="page-entry px-3 py-4">
		<v-form ref="form">
			<v-card elevation="5" style="vertical-align: middle;">
				<v-card-title class="pa-2" style="justify-content: space-between;">
					<v-btn text color="primary"><v-icon size="20">mdi-crop-free</v-icon> <span style="line-height: 20px;">扫描产权证</span></v-btn>
					<v-btn text color="error" @click="closeFn">关闭</v-btn>
				</v-card-title>
				<v-card-text class="pa-0 ma-0">
					<v-row class="pa-0 ma-0">
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="权证号"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="权利人"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="身份证号码"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="手机"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="共有情况"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="坐落"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="不动产单元号"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="权利类型"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="权利性质"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="用途"></bit-input>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
							<bit-input label="建筑面积" suffix="㎡"></bit-input>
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
/*eslint-disable*/
import { NOEmpty } from '@/common/validate-rules.js';
export default {
	name: 'entry',
	components: {},
	data() {
		return {
			rules: {
				NOEmpty
			},
			yideng: [],
			bussinfo:{},
			house:{},
			ydqlr:'',
			ywdjzmzsh:'',
			ywxh:'2102'
		};
	},
	methods: {
		//关闭
		closeFn(){
			this.$bit.router.back();
		},
		//保存
		async submit() {
			if(this.$refs.form.validate()){
				// let postData={house:this.house,yideng:this.yideng,bussinfo:this.bussinfo,ywxh:this.ywxh}
				let postData={
					house:{
						zl:'安徽省铜陵市官渡山区伯爵世家酒店',
						hdjdydm:'320706008206GB00125F00060011',
						ghyt:'城镇住宅用地/其他',
						jzmj:110.55
					},
					yideng:[{
						grqch:'谭远疆',
						zjlb:'居民身份证',
						zjhm:'513021198907262174'
					}],
					jiangdeng:[],
					bussinfo:{
						gyqk:''
					},
					ywxh:this.ywxh,
				}
				await this.$http.post('/v1/business/save/step2',postData).then(async res=>{
					await this.$confirm('保存成功!',[{
						text:'知道了',
						onPress:()=>{
							this.$bit.router.back()
						}
					}])
				})
			}
		}
	}
};
</script>
<style lang="scss" scoped></style>
