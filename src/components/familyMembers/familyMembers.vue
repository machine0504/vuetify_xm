<template>
	<v-dialog content-class="bit-jtcy-dialog" v-model="dialogFamilyMembers" v-if="show" persistent max-width="90%" min-height="65%">
		<v-card style="height: 100%;">
			<v-card-title class="grey lighten-2 px-5 py-3" style="line-height: 20px;display: flex;justify-content: space-between;align-items: center;">
				<span style="font-size: 1.2rem;line-height: 1.25rem;">添加家庭成员</span>
				<span style="color: #ff5252;font-size: 18px;cursor: pointer;padding: 0 5px;margin-top: -1px;" @click="cancelFn">关闭</span>
			</v-card-title>
			<v-card-text class="px-3">
				<div class="members-div">
					<div class="member-div" v-for="(family,index1) in familyMenbersData" :key="'index1_'+index1">
						<div class="member-title">
							<div class="bit-title">
								<bit-title :title="family.familyName">
									<template slot="btn">
										<!-- <v-checkbox class="pa-0 ma-0" hide-details label="新增未成年子女"></v-checkbox> -->
										<v-btn title="添加" class="px-1" style="min-width: initial;margin-right: -5px;" depressed text color="primary" @click="addFn(family.familyNo)"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
									</template>
								</bit-title>
							</div>
						</div>
						<!-- 家庭成员 -->
						<div v-for="(member,index2) in family.familyMenbers" :key="'index2_'+index2">
							<v-card outlined class="my-1">
								<v-card-text class="pa-0 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled auto-grow label="姓名" v-model="member.grqch"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled auto-grow label="证件号码" v-model="member.zjhm"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled auto-grow label="联系电话" v-model="member.lxdh"></bit-input>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
					</div>
				</div>
			</v-card-text>
			<v-divider></v-divider>
			<v-card-actions class="pa-1">
				<div style="width: 100%;display: flex;justify-content: center;align-items: center;">
					<v-btn color="primary" class="bit-button px-2 mx-2" x-large min-width="100"  @click="okFn">保存</v-btn>
				</div>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>
<script>
export default {
	name: 'FamilyMembers',
	components: {},
	props:{
		dialogFamilyMembers:{
			type:Boolean,
			default:false
		},
		init:{
			type:Object,
			default:()=>{
				return {}
			}
		}
	},
	data() {
		return {
			show:false,
			familyMenbersData:[]
		};
	},
	watch:{
		dialogFamilyMembers(nVal,oVal){
			console.log(999666,this.init); 
			if(nVal==true){
				this.getAllFamilyMenbersFn();
			}
		}
	},
	methods: {
		cancelFn(){
			this.$emit('cancel');
		},
		okFn(){
			this.$emit('ok');
		},
		//获取家庭成员列表
		async getAllFamilyMenbersFn(callback) {
			this.show = false;
			await this.$loading.show();
			await this.$api.getAllFamilyMenbers({
					persons: this.init.getData
				})
				.then(async res => {
					//处理数据
					this.familyMenbersData = [];
					res.forEach(val=>{
						let lsObj = {};
						val.grs.forEach(val1=>{
							if(val1.roleid==50){
								lsObj.familyName = val1.grqch + '的家庭';
								lsObj.familyNo = val1.zjhm;
								lsObj.familyMenbers = val.grs;
							}
						});
						this.familyMenbersData.push(lsObj);
					})
					this.show = true;
					await this.$loading.hide();
					console.log('获取的家庭成员信息:', res);
				});
		},
		//添加家庭成员
		addFn(no){
			this.familyMenbersData.forEach(val=>{
				if(val.familyNo==no){
					val.grs.push({
						grqch:'',
						zjlb:'居民身份证',
						zjhm:'',
						lxdh:''
					})
				}
			})
		}
	}
};
</script>
<style lang="scss" scoped></style>
