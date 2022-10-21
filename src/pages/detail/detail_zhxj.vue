<template>
	<div class="page-detail" ref="pageDetail" v-if="!isLoad" :style="{width:versionType.indexOf('汉中')!=-1?'calc(100% - 256px)':'100%',left:versionType.indexOf('汉中')!=-1?'256px':'100%'}">
		<v-tabs v-model="tab" class="bit-tabs" dark center-active :centered="false" :prev-icon="undefined" :next-icon="undefined">
		
			<!-- 业务 -->
			<template >
				<v-tab href="#tab_hd_0">
					<span>业务</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_hd_0`">
					<div class="modules-div">
						<v-form ref="form_hd_1" lazy-validation>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select disabled label="业务名称" v-model="ywData.hd.ywxlxh" :items="ywdy.ywxl" itemText="sjywmc" itemValue="ywdyxh"></bit-select>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywData.hd.ywbh"></bit-input></v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</v-form>
					</div>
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
			<!-- 项目 -->
			<template >
				<v-tab href="#tab_xm_0">
					<span>项目</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_xm_0`">
					333
				</v-tab-item>
			</template>
			<!-- 幢 -->
			<template >
				<v-tab href="#tab_zh_0">
					<span>幢</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_zh_0`">
					444
				</v-tab-item>
			</template>
			<!-- 附件 -->
			<template >
				<v-tab href="#tab_fj_0">
					<span>附件</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_fj_0`">
					55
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
			ywData:{},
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
			this.ywbh = this.$route.query.ywbh;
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
				if(this.ywbh){
					await this.getDetailDataFn(async()=>{
						this.btnTypeFn();
					})
				}else{
					this.ywData = await this.$bit.modulesDataFn({});
					this.ywData.hd = this.ywdy.ywxl[0];
					console.log(88555,this.ywData)
					this.btnTypeFn();
				}
				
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
				this.ywData = await this.$bit.modulesDataFn(res);
				console.log(956,this.ywData)
				this.isFQR = this.$bit.isFQRFn(this.ywData,this.ywdy.hddy);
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
