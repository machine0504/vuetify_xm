<template>
	<div class="page-detail" ref="pageDetail" v-if="!isLoad">
		<v-tabs v-model="tab" class="bit-tabs" :class="{ vertical: $bit.deviceType == 'PC' }" dark center-active :centered="false" :vertical="$bit.deviceType == 'PC' ? true : false" :grow="$bit.deviceType == 'PC' ? false : true" :prev-icon="undefined" :next-icon="undefined">
		
			<!-- 业务 -->
			<template >
				<v-tab href="#tab_hd_0">
					<span>业务</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_hd_0`">
					11111111111111
				</v-tab-item>
			</template>
			<!-- 开发企业 -->
			<template >
				<v-tab href="#tab_kfqy_0">
					<span>开发企业</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_kfqy_0`">
					222222222222
				</v-tab-item>
			</template>
		</v-tabs>
		
		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType"></btn>
		
	</div>
</template>
<script>
	
import btn from '@/components/modules/btn';
export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: { btn },
	data() {
		return {
			tab:'tab_hd_0',
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad: true,
			ywbh: '',
			ywxh: '',
			ywdy: null,
			paramId:null,
			paramData:null,
			xmData:{},
			btnType:{},
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		this.grInfo = grInfo;
		if (this.$route.query.ywbh && this.$route.query.ywxh) {
			this.ywxh = this.$route.query.ywxh;
			this.ywbh = this.$route.query.ywbh;	
		}else if(this.$route.query.paramId){
			this.paramId = this.$route.query.paramId;
			this.paramData = JSON.parse(this.$bit.session.getItem(`${this.paramId}`));
			this.xmData = this.paramData.xmData;
			this.ywxh = this.paramData.ywxh;
		}
		if (this.ywxh) {
			await this.init();
		} else {
			await this.$loading.hide();
			await this.$confirm('参数错误,缺少ywxh!', [
				{
					text: '知道了'
				}
			]);
		}
	},
	async beforeRouteLeave(to, from, next) {
		this.hiddenLoadFn(false);
		next();
	},
	methods: {
		//初始化
		async init() {
			await this.$loading.show();
			this.hiddenLoadFn(true);
			this.isLoad = true;
			await this.getYwdyFn(async () => {
				this.btnTypeFn();
			});
		},
		//根据ywxh获取ywdy
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					if (callback) {
						callback();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		
		//获取业务详情
		async getDetailDataFn(callback){
			await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res=>{
				this.modulesData = await this.$bit.modulesDataFn(res);
				console.log(956,this.modulesData)
				this.isFQR = this.$bit.isFQRFn(res,this.ywdy.hddy);
			})
			if (callback) {
				callback();
			}
		},
		//按钮判断
		async btnTypeFn(){
			this.btnType = {
			  tip: `请确认以上信息,如实无误!`,
			  btns: [
			    {
			      str: `保存`,
			      color: '#FF9652',
			      fn: async () => {
			      }
			    },
			    {
			      str: `提交管理部门审核`,
			      color: '#FF9652',
			      fn: async () => {
			        
			      }
			    }
			  ]
			};
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight?this.$refs.btn.$el.offsetHeight:0;
				this.$refs.pageDetail.style.height = `calc(100% - ${btnHeight+60}px)`;
			},0);
			this.hiddenLoadFn(false)
			await this.$loading.hide();
		},
		
	}
};
</script>
<style lang="scss" scoped>
.page-detail{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
}
</style>
