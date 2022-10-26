<template>
	<div class="page-detail" ref="pageDetail" v-if="!isLoad" :style="{width:versionType.indexOf('汉中')!=-1?'calc(100% - 256px)':'100%',left:versionType.indexOf('汉中')!=-1?'256px':'100%'}">
		<v-tabs v-model="tab" class="bit-tabs" dark center-active :centered="false" :prev-icon="undefined" :next-icon="undefined" ref="bitTabsRef">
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
												<bit-select disabled label="业务名称" v-model="ywData.hd.ywxlxh" :items="ywdy.ywxl" itemText="llywmc" itemValue="ywdyxh"></bit-select>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywData.hd.ywbh" :hint="'保存后回显业务编号'"></bit-input></v-col>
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
					<template v-for="(gr, index) in ywData.jd_gr">
						<!-- 开发企业 -->
						<div v-if="gr.js === '开发企业'" :key="index">
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="开发企业名称" v-model="gr.dwqch"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="开发企业信用代码" v-model="gr.zjhm"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input :disabled="!canEditFn()" auto-grow label="开发企业地址" v-model="gr.dz"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input :disabled="!canEditFn()" auto-grow label="开发企业电话" v-model="gr.lxdh"></bit-input>
											</v-col>
											<!-- 法定代表人 -->
											<template v-for="(fd, index2) in gr.grxx">
												<template v-if="fd.grlb === '法定代表人'">
													<v-col :key="index2 + '1'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn()" auto-grow label="法定代表人全称" v-model="fd.grqch"></bit-input>
													</v-col>
													<v-col :key="index2 + '2'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn()" auto-grow label="法定代表人身份证号码" v-model="fd.zjhm"></bit-input>
													</v-col>
													<v-col :key="index2 + '3'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn()" auto-grow label="法定代表人电话" v-model="fd.lxdh"></bit-input>
													</v-col>
												</template>
											</template>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
							<!-- 代理人 -->
							<template v-for="(dl, index1) in gr.grxx">
								<div class="modules-content mt-2" :key="index1" v-if="dl.grlb === '代理人'">
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input :disabled="!canEditFn()" auto-grow label="代理人全称" v-model="dl.grqch"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input :disabled="!canEditFn()" auto-grow label="代理人身份证号码" v-model="dl.zjhm"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input :disabled="!canEditFn()" auto-grow label="代理人电话" v-model="dl.lxdh"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</template>
						</div>
					</template>
				</v-tab-item>
			</template>
			<!-- 项目 -->
			<template >
				<v-tab href="#tab_xm_0">
					<span>项目</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_xm_0`">
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="项目名称" v-model="ywData.yd_f.xmmc"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="项目推广名" v-model="ywData.yd_f.xmtgm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="项目坐落" v-model="ywData.yd_f.xmzl"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="区县" v-model="ywData.yd_f.qx"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="板块/区位" v-model="ywData.yd_f.bk"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="占地面积" suffix="㎡" v-model="ywData.yd_f.zdmj"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="建筑面积" suffix="㎡" v-model="ywData.yd_f.jzmj"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="总幢数" v-model="ywData.yd_f.zzs"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="开工日期" v-model="ywData.yd_f.kgrq"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="项目概算" suffix="万元" uppercase v-model="ywData.yd_f.xmgs"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="项目总投资" suffix="万元" uppercase v-model="ywData.yd_f.xmztz"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</v-tab-item>
			</template>
			<!-- 幢 -->
			<template >
				<v-tab href="#tab_zh_0">
					<span>幢</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_zh_0`" style="width: 100%;height: 100%;">
					<div class="list-div">
						<div class="list-div-l">
							1111
						</div>
						<div class="list-div-r">
							{{listDivW}}
							{{listDivH}}
						</div>
					</div>
				</v-tab-item>
			</template>
			<!-- 附件 -->
			<template >
				<v-tab href="#tab_fj_0">
					<span>附件</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_fj_0`">
					<template v-if="ywbh">
						<up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="ywData.hd.ywxlxh" :uploadAble="ywdy.hddy.hdwzh == '首活动'"></up-load>
					</template>
					<template>
						<span style="display: flex;justify-content: center;align-items: center;color: rgba(0,0,0,.6);line-height: 50px;">保存后显示附件列表</span>
					</template>
				</v-tab-item>
			</template>
		</v-tabs>
		
		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType"></btn>
		
	</div>
</template>
<script>
	
import btn from '@/components/modules/btn';
import upLoad from '@/components/uploads/zjdata';

export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: { btn,upLoad },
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
			dwinfoData:{},
			zjlbData: [],
			listData:[],
			tablePageData: {
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
			listDivW:0,
			listDivH:0,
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
				await this.getDwInfo(async()=>{
					await this.getLpbZh1Fn(async()=>{
						if(this.ywbh){
							await this.getDetailDataFn(async()=>{
								await this.getZjlbFn(async () => {
									this.btnTypeFn();
								});
							})
						}else{
							this.ywData = await this.$bit.modulesDataFn({});
							this.ywData.hd = this.ywdy.ywxl[0];
							this.ywData.jd_gr = [{
								dwlb: '开发企业',
								js: '开发企业',
								dwqch: this.dwinfoData.dwqch,
								zjlb: this.dwinfoData.zjlb,
								zjhm: this.dwinfoData.zjhm,
								lxdh:this.dwinfoData.lxdh,
								dz:this.dwinfoData.dz,
								grxx: [
									{
										grlb: '法定代表人',
										grqch:this.dwinfoData.fddbr?this.dwinfoData.fddbr.grqch:'',
										zjhm:this.dwinfoData.fddbr?this.dwinfoData.fddbr.zjhm:'',
										zjlb:this.dwinfoData.fddbr?this.dwinfoData.fddbr.zjlb:'',
										lxdh:this.dwinfoData.fddbr?this.dwinfoData.fddbr.lxdh:'',
										wxno:this.dwinfoData.fddbr?this.dwinfoData.fddbr.wxno:'',
									},
									{
										grlb: '代理人',
										dwlb:this.grInfo.dwinfo.dwlb,
										dwqch:this.grInfo.dwinfo.dwqch,
										grqch:this.grInfo.grqch,
										zjhm:this.grInfo.zjhm,
										zjlb:this.grInfo.zjlb,
										lxdh:this.grInfo.lxdh,
										wxno:this.grInfo.wxno,
									}
								]
							}]
							this.ywData.yd_f = this.xmData;
							this.ywData.yd_f.zhlist = [];	
							console.log(88555,this.ywData)
							await this.getZjlbFn(async () => {
								this.btnTypeFn();
							});
						}
					})
				})
			});
		},
		//获取单位详细信息
		async getDwInfo(callback) {
			await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
				this.dwinfoData = res ? res : {};
			});
			if (callback) {
				callback();
			}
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
		//查询交易系统楼盘数据：businesslpb/getLpbZh1Leach
		//{"grqch":"汉中华方房地产开发有限公司","zjhm":"71973565-7","dqdwlb":"开发企业","ywxh":"7923","llywmc":"幢新建"}
		async getLpbZh1Fn(callback){
			if(this.ywdy.hddy.hdwzh=='首活动'){
				await this.$http.post('businesslpb/getLpbZh1Leach',{...this.tablePageData,grqch:this.grInfo.dwinfo.dwqch,zjhm:this.grInfo.dwinfo.zjhm,dqdwlb:this.grInfo.dwinfo.dwlb,"ywxh":"8029","llywmc":"幢新建"},{ bitload: false }).then(async res=>{
					if(this.tablePageData.currPageNo==1){
						this.listData = res.zhList.filter(val=>{val.uuid = this.$bit.uuid(); return val});
					}else{
						this.listData = [...this.listData,...res.zhList.filter(val=>{val.uuid = this.$bit.uuid(); return val})];
					}
					if(callback){
						callback();
					}
				})
			}else{
				if(callback){
					callback();
				}
			}	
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
							console.log(this.ywData)
							if(this.ywData.yd_f&&this.ywData.yd_f.zhlist&&this.ywData.yd_f.zhlist.length>0){
								
							}else{
								await this.$message.warning('请先选择幢！')
								this.tab = 'tab_zh_0';
							}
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
				this.listDivW = (this.$refs.bitTabsRef.$el.offsetWidth - 20)/2;
				this.listDivH = this.$refs.bitTabsRef.$el.offsetHeight -52;
			},0);
			this.hiddenLoadFn(false)
			await this.$loading.hide();
		},
		//是否可编辑
		canEditFn(zd) {
			if(this.ywdy.hddy.hdwzh=='首活动'){
				return true;
			}else{
				return false;
			}
		},
		//区域联动
		areaChangeFn(data) {
			this.ywData.yd_f.sheng = data.sheng;
			this.ywData.yd_f.shi = data.shi;
			this.ywData.yd_f.qx = data.qx;
		},
		//获取资料上传列表
		async getZjlbFn(callback) {
			this.zjlbData = [];
			if(this.ywbh){
				await this.$api.getZjList({ ywbh: `${this.ywbh}` }).then(async res => {
					this.zjlbData = res.total;
					if (callback) {
						callback();
					} else {
						await this.$loading.hide();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
			}else{
				if (callback) {
					callback();
				} else {
					await this.$loading.hide();
				}
			}	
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
.list-div{
	width: 100%;
	height: 100%;
	position: relative;
	box-sizing: border-box;
	display: flex;
	justify-content: center;
	align-items: center;
	flex-wrap: nowrap;
	.list-div-l{
		flex: 1;
		position: relative;
		box-sizing: border-box;
		height: 100%;
		outline: 1px solid red;
		
	}
	.list-div-r{
		flex: 1;
		position: relative;
		box-sizing: border-box;
		height: 100%;
		outline: 1px solid red;
		
	}
}
</style>
