<template>
	<div class="page-validatecode pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation v-if="!isErr">
			<template v-if="modulesSort.length>0">
				<div v-for="(sort,index) in modulesSort" :key="'index_sort'+index">
			
						<template v-if="sort=='hd'">
							<!-- 活动 -->
							<hd :title="showData.hd.name" :data="modulesData.hd" :ywdy="ywdy" :ywbh="ywbh"></hd>
						</template >
						
						<template v-if="sort=='jd_gr'">
							<!-- 将登人 -->
							<gr :title="showData.jd_gr.name" :data="modulesData.jd_gr" :ywdy="ywdy" :addData="{'qllb':ywdy.hddy.hdczqllb,'sfyd':'将登'}"></gr>
						</template>
						
						<template v-if="sort=='yd_gr'">
							<!-- 已登人 -->
							<gr :title="showData.yd_gr.name" :data="modulesData.yd_gr" :ywdy="ywdy" :addData="{'qllb':ywdy.hddy.hdczqllb,'sfyd':'已登'}"></gr>
						</template>
						
						<template v-if="sort=='jd_f'">
							<!-- 将登房 -->
							<f :title="showData.jd_f.name" :data="modulesData.jd_f" :ywdy="ywdy"></f>
						</template>
						
						<template v-if="sort=='yd_f'">
							<!-- 已登房 -->
							<f :title="showData.yd_f.name" :data="modulesData.yd_f" :ywdy="ywdy"></f>
						</template>
						
						<template v-if="sort=='jd_ql'">
							<!-- 将登权 -->
							<ql title="将登权" :data="modulesData.jd_ql" :showData="showData.jd_ql" :grData="modulesData.jd_gr" :ywdy="ywdy"></ql>
						</template>
						
						<template v-if="sort=='yd_ql'">
							<!-- 已登权 -->
							<ql title="已登权" :data="modulesData.yd_ql" :showData="showData.yd_ql" :grData="modulesData.yd_gr" :ywdy="ywdy"></ql>
						</template>
						
				</div>
			</template>


			<!-- 合同 -->
			<template v-if="showData && htyl">
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="合同预览"></bit-title>
					</div>
				</div>
				<div class="modules-content">
					<v-btn class="px-0 pr-3" v-for="(ht,index) in htyl" :key="index"  depressed text color="primary" @click="goContractFn(ht)"><span style="line-height: 20px;">{{ht.mc}}</span></v-btn>
				</div>
			</template>

			<!-- 上传资料 -->
			<template v-if="showData && zjlbData.length > 0">
				<div class="modules-div">
					<!-- <up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load> -->
				</div>
			</template>

			<!-- 按钮 -->
			<template v-if="showData">
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="4" lg="2">
								<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
								<v-btn class="mt-3" x-large block color="primary" @click="saveFn">已确认,保存</v-btn>
							</v-col>
						</v-row>
					</div>
				</div>
			</template>
			
		</v-form>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
import baseUrl from '@/common/baseurl.js';
import hd from '@/components/modules/hd.vue';
import gr from '@/components/modules/gr.vue';
import f from '@/components/modules/f.vue';
import ql from '@/components/modules/ql.vue';
export default {
	components: { hd,gr,f,ql },
	data() {
		return {
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			formRules,
			isLoad: true,
			isErr: false,
			ywdy: null,
			hdjdydm: '',
			ywxh: '',
			ywbh: '',
			modulesData: {},
			modulesSort:[],
			showData: null,
			gyqkOpts: [],
			zjlbData: [],
			htyl:null
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		//必须得登录
		if (!this.$bit.storage.getItem('isToken')) {
			this.$confirm('你还没有登陆,请先登录!', [{ text: '知道了',onPress:()=>{this.$bit.router.replace('/index')}}]);
			return false;
		} else {
			if (this.$route.query.ywbh && this.$route.query.ywxh) {
				let validatecode = await this.$bit.session.getItem('validatecode');
				if (validatecode != 'NoRefresh'||grInfo.zjhm != this.grInfo.zjhm || this.ywbh + '' != this.$route.query.ywbh + '' || this.ywxh + '' != this.$route.query.ywxh + '') {
					this.grInfo = grInfo;
					this.init();
				}
			} else {
				this.$confirm('参数错误!', [{ text: '知道了',onPress:()=>{this.$bit.router.replace('/index')}}]);
			}
		}
	},
	async beforeRouteLeave(to, from, next) {
		if (to.path.indexOf('/ctt/ht')!=-1||to.path.indexOf('/pdf-view')!=-1) {
			await this.$bit.session.setItem('validatecode','NoRefresh');
		}else{
			await this.$bit.session.removeItem('validatecode');
			if(this.$refs.form){
				this.$refs.form.resetValidation();
			}
		}
		next();
	},
	methods: {
		//初始化
		async init() {
			this.ywbh = this.$route.query.ywbh;
			this.ywxh = this.$route.query.ywxh;
			this.hd = {};
			this.modulesData = {};
			this.zjlbData = {};
			this.gyqkOpts = [];
			this.isLoad = true;
			this.isErr = false;
			await this.getDetailDataFn();
		},
		//根据ywbh获取详情
		async getDetailDataFn() {
			await this.$loading.show();
			await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
				this.ywdy = res;
				if (this.ywdy.ywxl.length == 0) {
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
				await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res1 => {
						this.ywxh = res1.ywxh;
						this.ywbh = res1.ywbh;
						let moduleConfig =  this.$bit.moduleConfig(this.ywdy.hddy,res1)
						this.showData = moduleConfig.returnShowData;
						this.modulesData = moduleConfig.returnModuleData;
						this.modulesSort = moduleConfig.returnModulesSort;
						console.log('模块展示:', this.showData);
						console.log('数据:', this.modulesData);
						//添加将登
						this.setGrToJdFn();
						//获取资料
						await this.$api.getZjList({ ywbh: this.ywbh }).then(async res => {
								this.zjlbData = res.total;
								this.isLoad = false;
								this.isErr = false;
								console.log('数据:', this.modulesData);
								await this.$loading.hide();
							}).catch(async err => {});
					}).catch(async err => {
						this.isLoad = false;
						this.isErr = true;
						await this.$loading.hide();
					});
				await this.queryhtpageFn();
			});
		},
		//将当前人添加到将登人
		setGrToJdFn(){
			if(this.modulesData.jd_gr.length>0){
				let isExist = false;
				this.modulesData.jd_gr.forEach(val=>{
					if(val.zjhm == this.grInfo.zjhm){
						isExist = true;
					}
				});
				if(!isExist){
					this.modulesData.jd_gr.push({
						grlb:'受让方',
						qllb:this.ywdy.hddy.hdczqllb=='所有权抵押权'?'所有权':this.ywdy.hddy.hdczqllb,
						grqch:this.grInfo.dwinfo?this.grInfo.dwinfo.dwqch:this.grInfo.grqch,
						zjlb:this.grInfo.dwinfo?this.grInfo.dwinfo.zjlb:this.grInfo.zjlb,
						zjhm:this.grInfo.dwinfo?this.grInfo.dwinfo.zjhm:this.grInfo.zjhm,
						lxdh:this.grInfo.dwinfo?this.grInfo.dwinfo.lxdh:this.grInfo.lxdh,
						hj:this.grInfo.dwinfo?this.grInfo.dwinfo.hj:this.grInfo.hj,
						wxno:this.grInfo.dwinfo?this.grInfo.dwinfo.wxno:this.grInfo.wxno,
						dz:this.grInfo.dwinfo?this.grInfo.dwinfo.dz:this.grInfo.dz,
						mz:this.grInfo.dwinfo?this.grInfo.dwinfo.mz:this.grInfo.mz,
						gj:this.grInfo.dwinfo?this.grInfo.dwinfo.gj:this.grInfo.gj,
						sshy:this.grInfo.dwinfo?this.grInfo.dwinfo.sshy:this.grInfo.sshy,
						fzjg:this.grInfo.dwinfo?this.grInfo.dwinfo.fzjg:this.grInfo.fzjg,
						sfyx:'1'
					});
				}
			}else{
				this.modulesData.jd_gr.push({
					grlb:'受让方',
					qllb:this.ywdy.hddy.hdczqllb=='所有权抵押权'?'所有权':this.ywdy.hddy.hdczqllb,
					grqch:this.grInfo.dwinfo?this.grInfo.dwinfo.dwqch:this.grInfo.grqch,
					zjlb:this.grInfo.dwinfo?this.grInfo.dwinfo.zjlb:this.grInfo.zjlb,
					zjhm:this.grInfo.dwinfo?this.grInfo.dwinfo.zjhm:this.grInfo.zjhm,
					lxdh:this.grInfo.dwinfo?this.grInfo.dwinfo.lxdh:this.grInfo.lxdh,
					hj:this.grInfo.dwinfo?this.grInfo.dwinfo.hj:this.grInfo.hj,
					wxno:this.grInfo.dwinfo?this.grInfo.dwinfo.wxno:this.grInfo.wxno,
					dz:this.grInfo.dwinfo?this.grInfo.dwinfo.dz:this.grInfo.dz,
					mz:this.grInfo.dwinfo?this.grInfo.dwinfo.mz:this.grInfo.mz,
					gj:this.grInfo.dwinfo?this.grInfo.dwinfo.gj:this.grInfo.gj,
					sshy:this.grInfo.dwinfo?this.grInfo.dwinfo.sshy:this.grInfo.sshy,
					fzjg:this.grInfo.dwinfo?this.grInfo.dwinfo.fzjg:this.grInfo.fzjg,
					sfyx:'1'
				});
			}
		},
		//根据ywbh获取合同
		async queryhtpageFn(){
			let dqwqlb = '';
			if(this.ywdy.hddy.hdczqllb=='所有权抵押权'){
				dqwqlb = '所有权';
			}else{
				dqwqlb = this.ywdy.hddy.hdczqllb;
			}
			await this.$api.queryhtpage({ ywbh: `${this.ywbh}`,dqwqlb}).then(async res=>{
				this.htyl = res.htyl.length>0?res.htyl:null
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//预览合同
		goContractFn(ht){
			this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(baseUrl.baseUrl + ht.lj)});
		},
		//保存业务
		async saveFn() {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				//验证提交数据的时候至少有一个受让方
				let canSave = false;
				let canSaveTip="";
				this.modulesData.jd_gr.forEach(val=>{
					if(this.ywdy.hddy.hdczqllb=='所有权抵押权'&&val.grlb=='受让方'){
						canSave = true;
						canSaveTip = '受让方';
					}else if(this.ywdy.hddy.hdczqllb=='所有权'&&val.grlb=='受让方'){
						canSave = true;
						canSaveTip = '受让方';
					}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.grlb=='抵押权人'){
						canSave = true;
						canSaveTip = '抵押权人';
					}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.grlb=='承租方'){
						canSave = true;
						canSaveTip = '承租方';
					}
				})
				if(canSave){
					await this.$api.saveData(this.modulesData).then(async res => {
							this.ywbh = res;
							await this.$loading.hide();
							this.$message.success('保存成功');
							this.$bit.router.replace('/index',{_topath:'/list'});
						}).catch(async err => {});
				}else{
					await this.$loading.hide();
					await this.$confirm(`至少有一个${canSaveTip}`,[{text:'知道了'}]);
				}
				
			} else {
				await this.$bit.scrollToErr();
			}
		}
	}
};
</script>
<style lang="scss" scoped>
.modules-content {
	margin: 8px auto;
}
.zj-title {
	padding: 0 10px;
	color: #999;
}
</style>
