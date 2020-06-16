<template>
	<div class="page-entry px-3 py-4">
		<v-form ref="form">
			<v-card elevation="5" class="px-1">
				<v-card-title class="pa-2 ma-0 pb-0" style="justify-content: space-between;">
					<span>录入我的房屋信息:</span>
					<v-btn text color="error" replace to="index">关闭</v-btn>
				</v-card-title>
				<v-card-text class="pa-0 ma-0">
					<v-row class="pa-0 ma-0">
						<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="12" lg="12">
							<v-textarea auto-grow rows="1" hide-details="auto" class="bit-input-textarea ma-0 pa-0" prefix="权证号" :rules="rules.NOEmpty" v-model="ywdjzmzsh"></v-textarea>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
							<v-textarea auto-grow rows="1" hide-details="auto" class="bit-input-textarea ma-0 pa-0" prefix="权利人" :rules="rules.NOEmpty" v-model="ydqlr"></v-textarea>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
							<v-textarea auto-grow rows="1" hide-details="auto" class="bit-input-textarea ma-0 pa-0" prefix="证件号码(外星人)" :rules="rules.NOEmpty" v-model="ydqlr"></v-textarea>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
							<v-textarea auto-grow rows="1" hide-details="auto" class="bit-input-textarea ma-0 pa-0" prefix="共有情况" :rules="rules.NOEmpty" v-model="bussinfo.ydgyqk"></v-textarea>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="12" lg="12">
							<v-textarea auto-grow rows="1" hide-details="auto" class="bit-input-textarea ma-0 pa-0" prefix="坐落" :rules="rules.NOEmpty" v-model="house.zl"></v-textarea>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
							<v-textarea auto-grow rows="1" hide-details="auto" class="bit-input-textarea ma-0 pa-0" prefix="不动产单元号" :rules="rules.NOEmpty" v-model="house.hdjdydm"></v-textarea>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
							<v-textarea auto-grow rows="1" hide-details="auto" class="bit-input-textarea ma-0 pa-0" prefix="权利类型"></v-textarea>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
							<v-textarea auto-grow rows="1" hide-details="auto" class="bit-input-textarea ma-0 pa-0" prefix="权利性质"></v-textarea>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
							<v-textarea auto-grow rows="1" hide-details="auto" class="bit-input-textarea ma-0 pa-0" prefix="用途" :rules="rules.NOEmpty" v-model="house.ghyt"></v-textarea>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
							<v-textarea auto-grow rows="1" hide-details="auto" class="bit-input-textarea ma-0 pa-0" prefix="面积(㎡)" :rules="rules.NOEmpty" v-model="house.jzmj"></v-textarea>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
							<v-textarea auto-grow rows="1" hide-details="auto" class="bit-input-textarea ma-0 pa-0" prefix="使用期限"></v-textarea>
						</v-col>
						<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="12" lg="12">
							<v-textarea auto-grow rows="1" hide-details="auto" class="bit-input-textarea ma-0 pa-0" prefix="权利其他情况"></v-textarea>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-actions class="py-0">
					<v-row style="justify-content: flex-end;">
						<v-col cols="12" sm="12" md="3" lg="2"><v-btn color="primary" block x-large dark @click="submit">保存</v-btn></v-col>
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
							this.$router.replace('index')
						}
					}])
				})
			}
		}
	}
};
</script>
<style lang="scss" scoped></style>
