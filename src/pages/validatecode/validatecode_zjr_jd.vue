<template>
	<div class="page-list px-4 py-3" v-if="!isLoad">
		<!-- 提示信息 -->
		<template>
			<div class="tip-div">
				<span>{{zjrData.userinfo.grqch}}({{zjrData.dwinfo.dwqch}})邀请您授权!</span>
				<span>{{nameExit(ywdy.hddy.sjywmc)}}</span>
			</div>
		</template>
		
		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType"></btn>
	</div>
</template>

<script>
import btn from '@/components/modules/btn';
import { nameExit } from '@/pages/apply/name';
export default {
	name: 'list_qf',
	components: {btn},
	data() {
		return {
			nameExit,
			isLoad:true,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			ywxh:'',
			ywbh:'',
			ywdy:{},
			confirmData:{},
			modulesData: {},
			btnType:{},
			zjrData:{}
		};
	},
	async created() {
		this.isLoad = true;
		await this.init();
	},
	watch: {},
	async beforeRouteLeave(to, from, next) {
		next();
	},
	methods: {
		//初始化
		async init(){
			if (this.$route.query.ywbh&&this.$route.query.ywxh&&this.$route.query.tokenInfo) {
				await this.$loading.show();
				this.ywbh = this.$route.query.ywbh;
				this.ywxh = this.$route.query.ywxh;
				//中介 邀请买方
				
				console.log('初始化...')
				await this.getYwdyFn(async () => {
					await this.getDetailDataFn(async ()=>{
						await this.getRightHolderConfirmData(async ()=>{
							await this.getZJRDataFn(async ()=>{
								this.btnTypeFn();
							})	
						});
					})
				});
			}else{
				this.$confirm('二维码无效!', [{ text: '知道了' }]);
				return false;
			}
		},
		
		//根据ywxh获取业务定义
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
				this.ywdy = res;
				if (this.ywdy.ywxl.length == 0) {
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
				if (callback) {
					callback();
				}
			});
		},
		//根据业务编号获取是否同意
		async getRightHolderConfirmData(callback) {
			if (this.ywbh) {
				await this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res => {
						this.confirmData = this.$bit.confirmDataFn(res,this.modulesData,this.ywdy.hddy);
						this.confirmData.isValidatecode = true;
						if(callback){
							callback();
						}
					}).catch(async err => {
						await this.$loading.hide();
					});
			} else {
				await this.$confirm('缺少业务编号', [
					{
						text: '知道了'
					}
				]);
			}
		},
		//获取业务详情
		async getDetailDataFn(callback){
			await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res=>{
				let indexModulesData = await this.$bit.modulesDataFn(res,this.ywdy.hddy);
				if(this.$bit.isJDFn(indexModulesData,this.ywdy.hddy)=='否'){
					indexModulesData = this.$bit.addJDGRFn(indexModulesData,this.ywdy.hddy);
					indexModulesData = this.$bit.addJDQLFn(indexModulesData,this.ywdy.hddy,this.grInfo);
				}
				this.modulesData = this.$bit.initKDXXFn(indexModulesData);
				if (callback) {
					callback();
				}
			})
		},
		//按钮判断
		btnTypeFn(){
			console.log('保存的数据:',this.modulesData)
			this.btnType = {
				tip:'请先选择要授权的房屋,再授权',
				btns: [
					{
						str: '不同意',
						color: 'error',
						fn: async () => {
							await this.$bit.router.back();
						}
					},
					{
						str: `授权`,
						color: 'primary',
						fn: async () => {
							await this.$loading.show();
							await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res1=>{
								await this.$loading.hide();
								await this.$confirm('授权成功',[{text:'知道了',onPress:async()=>{
									await this.$bit.router.replace('/list_lsjl');
								}}])
							})
						}
					}
				]
			}
			this.isLoad = false;
			this.$loading.hide();
		},
		//获取经纪人信息
		async getZJRDataFn(callback){
			await this.$http.post('/v2/business/getInfoByToken', { tokenInfo:this.$route.query.tokenInfo},{bitload:false}).then(async res=>{
				this.zjrData = res;
				if (callback) {
					callback();
				}
			})
		}
		
		
	}
};
</script>

<style lang="scss" scoped>
.tip-div{
	padding:0 16px;
	text-align: center;
	span{
		display: block;
	}
}
@media screen and (min-width: 960px) {
	.search-div {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: nowrap;
		flex-direction: column;
		.r {
			width: 100%;
			display: flex;
			justify-content: space-between;
			align-items: center;
			flex-wrap: nowrap;
			padding: 0 8px;
			margin-bottom: 10px;
			.search-input {
				flex: 2;
				margin-right: 20px;
			}
		}
	}
}
@media screen and (max-width: 959px) {
	.search-div {
		.r {
			text-align: right;
		}
	}
}
</style>
