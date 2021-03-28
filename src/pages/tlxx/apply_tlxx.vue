<template>
	<div class="page-apply pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation >
			<!-- 模块 所有权抵押权 所有权 转移 注释将登-->
			<template v-if="pageConfig.sort &&pageConfig.sort.length>0">
				<div v-for="(sort,index) in pageConfig.sort" :key="'index_sort'+index">
						<!-- 活动 -->
						<template v-if="sort.module=='hd'">
							<div class="modules-div">
								<div class="bit-title"><bit-title :title="sort.showName"></bit-title></div>
								<div class="modules-content">
									<v-card outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input disabled auto-grow label="业务大类名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-select
															label="业务细类名称"
															v-model="modulesData.hd.ywxlxh"
															@change="ywxlChangeFn"
															:items="ywdy.ywxl"
															itemText="hdmc"
															itemValue="ywdyxh"
														></bit-select>
													</v-col>
												<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移')!=-1 && ywdy.hddy.hdczqllb.indexOf('所有权')!=-1">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-date required auto-grow date label="合同生效日期" v-model="modulesData.yd_ql.syq[0].htsxrq" :rules="formRules.NOEmpty"></bit-date>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input required uppercase auto-grow label="成交价格" v-model="modulesData.yd_ql.syq[0].cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
													</v-col>
												</template>
												<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移')!=-1 && ywdy.hddy.hdczqllb.indexOf('用益权')!=-1">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input required uppercase auto-grow label="出租价格" v-model="modulesData.hd.jd_cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
													</v-col>
												</template>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
						</template >
						
						<!-- 将登人 -->
						<template v-if="sort.module=='jd_gr'">
							<jd-gr :ywbh="ywbh" :title="sort.showName" :canEdit="canEdit" ref="jdgr" :data="modulesData.jd_gr" :config="{qllb:sort.qllb,...ywdy.hddy}"></jd-gr>
						</template>
						
						<!-- 已登人 -->
						<template v-if="sort.module=='yd_gr'">
							<yd-gr :ywbh="ywbh" :title="sort.showName" :canEdit="canEdit" :data="modulesData.yd_gr" :config="{qllb:sort.qllb,...ywdy.hddy}"></yd-gr>
						</template>
						
						<!-- 将登房 -->
						<template v-if="sort.module=='jd_f'">
							<jd-f :title="sort.showName" :canEdit="canEdit" :data="modulesData.jd_f" :config="{qllb:sort.qllb,...ywdy.hddy}"></jd-f>
						</template>
						
						<!-- 已登房 -->
						<template v-if="sort.module=='yd_f'">
							<yd-f :title="sort.showName" :canEdit="canEdit" :data="modulesData.yd_f" :config="{qllb:sort.qllb,...ywdy.hddy}"></yd-f>
						</template>
						
						<!-- 将登权 -->
						<template v-if="sort.module=='jd_ql'">
							<jd-ql :title="sort.showName" :canEdit="canEdit" :data="modulesData.jd_ql" :grData="modulesData.jd_gr" :config="{qllb:sort.qllb,...ywdy.hddy}" :qlDefaultData="qlDefaultData.jd" :watchhd="modulesData.hd" :htsxrq="modulesData.yd_ql.syq[0].htsxrq" :cjjg="modulesData.yd_ql.syq[0].cjjg"></jd-ql>
						</template>
						
						<!-- 已登权 -->
						<template v-if="sort.module=='yd_ql'">
							<yd-ql  :title="sort.showName" :data="modulesData.yd_ql" :grData="modulesData.yd_gr" :config="{qllb:sort.qllb,ql:sort.ql,...ywdy.hddy}"></yd-ql>
						</template>
						
				</div>
			</template>
			
			<!-- 收款信息 -->
			<!-- <template>
				<ydht title="收款信息" :item="modulesData.yd_gr" v-if="modulesData.yd_gr.length>0" :data="modulesData.businessinfo" :hdjg="modulesData.hd"></ydht>
			</template> -->

			<!-- EMS -->
			<template v-if="window.baseConfig.versionType.indexOf('连云港')==-1">
				<ems title="EMS" :data="modulesData.kdxx"></ems>
			</template>


			<!-- 水电气有线电视过户-卖方 -->
			<!-- <template>
				<gh title="水、电、气、有线电视联动过户" v-if="modulesData.yd_gr.length>0&& ywdy.hddy.llywmc.indexOf('存量房转移') !== -1" :data="modulesData.ldgh"></gh>
			</template> -->
			
			<!-- 下一步 填写合同-->
			<template v-if="this.ywbh == ''">
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="5" lg="3">
								<bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap></bit-tip>
								<v-btn class="mt-3" x-large block color="primary" @click="goNextFn">下一步</v-btn>
							</v-col>
						</v-row>
					</div>
				</div>
			</template>
			
			<!-- 从维护合同返回后 -->
			<template v-if="this.ywbh != ''">
				<!-- 维护合同 -->
				<div class="modules-div" v-if="htwh.length>0">
					<div class="bit-title">
						<bit-title title="合同维护"></bit-title>
					</div>
					<div class="modules-content pa-2">
						<v-btn class="px-0 pr-3" v-for="(ht,index) in htwh" :key="index"  depressed text color="primary" @click="goContractFn(ht)">
							<span style="line-height: 20px;font-size: 16px;">{{ht.mc}}</span>
						</v-btn>
					</div>
				</div>
				<!-- 预览合同 -->
				<div class="modules-div" v-if="htyl.length>0">
					<div class="bit-title">
						<bit-title title="合同预览"></bit-title>
					</div>
					<div class="modules-content pa-2">
						<v-btn class="px-0 pr-3" v-for="(ht,index) in htyl" :key="index"  depressed text color="primary" @click="goContractFn(ht)">
							<span style="line-height: 20px;font-size: 16px;">{{ht.mc}}</span>
						</v-btn>
					</div>
				</div>
				<!-- 缴费项目名称 -->
				<!-- <template v-if="ywbh&&fyData.length>0">
					<div class="modules-div">
						<div class="bit-title"><bit-title title="缴费项目名称"></bit-title></div>
						<div class="modules-content">
							<v-card outlined>
								<v-card-text class="pa-2 pb-3">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-for="(fy,index) in fyData" :key="index">
											<bit-input required uppercase auto-grow :label="fy.sfzjlb" v-model="fy.xzhbqfs" suffix="元" :rules="formRules.moneyRules"></bit-input>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
					</div>
				</template> -->
				<!-- 上传资料-->
				<div class="modules-div">
					<template v-if="zjlbLoadSt != 'success'">
						<div class="bit-title"><bit-title title="附件资料"></bit-title></div>
						<!-- 骨架加载 -->
						<v-skeleton-loader class="bit-skeleton-title mx-0" type="heading"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-title mx-0" type="heading"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2"></v-skeleton-loader>
					</template>
					<template v-if="zjlbLoadSt == 'success'&&zjlbData.length>0">
						<up-load :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="modulesData.hd.ywxlxh"></up-load>
					</template>
				</div>
				
				<!-- 按钮 -->
				<template v-if="ywdy.hddy.xtmc=='一体化' && ywdy.hddy.hdwzh=='首活动'">
					<div class="modules-div">
						<div class="btn-div">
							<v-row justify="center">
								<template v-if="btnType.type=='share'">
									<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
										<bit-tip tip="请确认以上信息及合同真实有效" center nowrap></bit-tip>
										<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
											<v-btn class="px-3" x-large color="primary" @click="submitFn">提交管理部门</v-btn>
											<!-- <v-btn class="px-3" x-large color="primary" @click="goSignPage">提交管理部门</v-btn> -->

											<!-- 在申请页面上签了名，提交前先让客户确认签字信息 -->
											<!-- <v-btn class="px-3" x-large color="primary" @click="confirmDialog = true">提交管理部门</v-btn> -->
										</div>
									</v-col>
								</template>
							</v-row>
						</div>
					</div>
				</template>
				
			</template>
			
			<tlxxDevice :config="{qllb:'所有权',...ywdy.hddy}" :jdGrData="modulesData.jd_gr" :ydGrData="modulesData.yd_gr" :htwh="htwh" :ywbh="ywbh" :zjlbDataYtj="zjlbData"></tlxxDevice>

		</v-form>
		<v-dialog
		v-model="dialogSign0"
		persistent
		width="600"
		>
		<v-card>
			<v-card-title class="headline">
			请输入一体机上面的联机编号
			</v-card-title>
			<v-card-text>
				<v-row>
					<v-col cols="12">
						<v-text-field prefix="联机编号："
									v-model="machineCode"></v-text-field>
					</v-col>
				</v-row>	
			</v-card-text>
			<v-card-actions>
			<v-spacer></v-spacer>
			<v-btn
				color="green darken-1"
				text
				@click="goSignPage"
			>
				确定
			</v-btn>
			<v-btn
				color="green darken-1"
				text
				@click="dialogSign0 = false"
			>
				取消
			</v-btn>
			</v-card-actions>
		</v-card>
		</v-dialog>
		<v-dialog
		v-model="dialogSign"
		persistent
		width="600"
		>
		<v-card>
			<v-card-title class="headline">
			</v-card-title>
			<v-card-text>
			<v-row>
				<v-col cols="12">
					<!-- <v-btn color="primary"
						class="ml-2"
						@click="goIndexPage">返回主页
					</v-btn> -->
					<v-btn color="primary"
						class="ml-2"
						@click="readSignImg">读取签字图片
					</v-btn>
					<v-btn color="primary"
						class="ml-2"
						@click="clearSignImg">清空
					</v-btn>
				</v-col>
			</v-row>
			<v-row class="mx-6"
				v-if="pageInfo === 'sign'">
				<v-col cols="6">
					<v-img :src="signImg"></v-img>
				</v-col>
			</v-row>
			</v-card-text>
			<v-card-actions>
			<v-spacer></v-spacer>
			<v-btn
				color="green darken-1"
				text
				@click="signOk"
			>
				确定
			</v-btn>
			<v-btn
				color="green darken-1"
				text
				@click="dialogSign = false"
			>
				取消
			</v-btn>
			</v-card-actions>
		</v-card>
		</v-dialog>

		<v-dialog
		v-model="confirmDialog"
		persistent
		width="600"
		>
		<v-card>
			<v-card-title class="headline">
				请确认所有转出方和转入方均已完成签名，所有签名完成后已再次点击合同查看！
			</v-card-title>
			<v-card-text>
				
			</v-card-text>
			<v-card-actions>
			<v-spacer></v-spacer>
			<v-btn
				color="green darken-1"
				text
				@click="submitFn"
			>
				确定
			</v-btn>
			<v-btn
				color="green darken-1"
				text
				@click="confirmDialog = false"
			>
				取消
			</v-btn>
			</v-card-actions>
		</v-card>
		</v-dialog>
	</div>
</template>
<script>
import modulesConfig from './components/modulesConfig.js';
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
import tlxxDevice from '@/pages/ext-device/tlxxDevice';
import ydGr from './components/yd-gr.vue';
import jdGr from './components/jd-gr.vue';
import ydF from './components/yd-f.vue';
import jdF from './components/jd-f.vue';
import ydQl from './components/yd-ql.vue';
import jdQl from './components/jd-ql.vue';
// import ydht from "./components/ydht.vue";
import ems from "./components/ems.vue";
// import gh from "./components/gh.vue";
import axios from 'axios';
import {nameExit} from '@/pages/apply/name';
import MachineCodeUtil from '@/pages/ext-device/MachineCodeUtil'
import {updateContractContent} from '@/pages/ctt/ht/edit-contract/update-contract-behind';
export default {
	components: { ydGr,jdGr,ydF,jdF,ydQl,jdQl,upLoad,ems,tlxxDevice},
	data() {
		return {
			nameExit,
			window:window,
			updateContractContent,
			confirmDialog:false,
			//签字版信息
			singBase64:'',
            signImg: '',
			dialogSign:false,
			pageInfo: 'index',
			machineCode: '',
			dialogSign0:false,
			formRules,
			hdjdydm:null,
			grInfo:JSON.parse(this.$bit.storage.getItem('_userinfo')),
			isLoad:true,
			pageConfig:null,
			ywbh:'',
			ywxh:'',
			hxh:'',
			ywdy:null,
			modulesData:{},
			zjlbData: [],
			zjlbLoadSt: '',
			htwh:[],
			htyl:[],
			ldgh:{shh:'',dhh:'',qhh:'',yxdshh:''},
			confirmData:{},
			btnType:{
				type:'',
				str:'',
				path:'',
				param:''
			},
			qlDefaultData:{
				jd:{
					syq:{},
					dyq:{},
					yyq:{},
					xzq:{}
				},
				yd:{
					syq:{},
					dyq:{},
					yyq:{},
					xzq:{}
				}
			},
			fyData:[],
			canEdit:true,
		};
	},
	watch: {
		machineCode(val) {
			if(val){
				this.ip = MachineCodeUtil(val)
				if (this.ip) {
						window.localStorage.setItem('ext-device-code', val)
				}
			}  
		}
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		let apply = await this.$bit.session.getItem('apply');
		if ((apply != 'NoRefresh')||(grInfo.zjhm != this.grInfo.zjhm) || (this.hdjdydm + '' != JSON.parse(this.$route.query.item).hdjdydm + '') || (this.ywxh + '' != JSON.parse(this.$route.query.item).ywxh + '')) {
			this.grInfo = grInfo;
			await this.init();
		}else{
			if(this.ywbh!=''&&this.zjlbData.length==0){
				this.getZjlbFn();
			}
		}

	},
	async beforeRouteLeave(to, from, next) {
		if (to.path.indexOf('/ctt/ht')!=-1||to.path.indexOf('/pdf-view')!=-1||to.path.indexOf('/export')!=-1) {
			await this.$bit.session.setItem('apply','NoRefresh');
		}else{
			await this.$bit.session.removeItem('apply');
			if(this.$refs.form){
				this.$refs.form.resetValidation();
			}
		}
		next();
	},
    created() {
        this.http = axios.create()
        this.http.interceptors.request.use( config => {
           config.headers['Content-Type'] = 'text/plain'
            if(config.method === 'post'){
                config.data = JSON.stringify(config.data)
            }
            return config
        },error => {
            return Promise.reject(error)
        })
        this.http.interceptors.response.use(async response => {
            console.log(response)
            let res = response.data
            if (res.type == 'success') {
                console.log(res)
                return Promise.resolve(res.data);
            } else {
                console.log(res.msg)
                return Promise.reject(res.msg)
            }
        }, error => Promise.reject(error))
        this.machineCode = window.localStorage.getItem('ext-device-code')
    },
	methods: {
		test(){
			console.log("jd---");
			console.log(this.modulesData.jd_gr);
			console.log("yd---");
			console.log(this.modulesData.yd_gr);
		},
        //清空签字版
        clearSignImg() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/clearSign')).then(respData => {
					this.signImg = "";
                    this.$message.success("已清空")
                    this.pageInfo = 'sign'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },
        //读取签名图片，回显
        readSignImg() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/signImg')).then(respData => {
					console.log('signImage', respData)
					this.singBase64 = respData.img;
					this.signImg = this.base64ToUrl(respData.img)
                    this.pageInfo = 'sign'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
		},
		signOk(){
			//将签名图片传给后台
			this.$http.post(
					'/file/upload',
					{
						zjxh: 15,
						ywbh: this.ywbh,
						zjmc: '电子签名',
						ywmcxh: -1,
						czzt: this.grInfo.grqch,
						czztdm: this.grInfo.zjhm,
						imgdata: this.singBase64,
						suffix: 'png'
					},
					{
						bitload: false
					}
				)
				.then(res => {
					updateContractContent(this.ywbh);//更新合同
					this.submitFn();
				});
		},
		//发送请求进入签字版页面
		goSignPage(){
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/device2/index')).then(respData => {//先进入主界面
                    this.pageInfo = 'index'
					this.http.get(this.getServerUrl('/device2/sign2')).then(respData => {
						this.pageInfo = 'sign'
						this.$message.info("调用成功请签名")
						this.dialogSign0 = false;
						this.dialogSign = true;
					})
                }).catch(err => {
					this.$message.error('连接失败，请重新连接！')
					this.dialogSign0 = true;
                })
            } else {
				this.$message.error('请输入正确的连接码！')
				this.dialogSign0 = true;
            }
		},
        //拼接URL
        getServerUrl(url) {
            return `http://${this.ip}:8795${url}`
		},
        //将base64字符串转换位url
        base64ToUrl(base64, type = 'image/jpeg') {
            let imgBytes = window.atob(base64)
            let ab = new ArrayBuffer(imgBytes.length);
            // 生成视图（直接针对内存）：8位无符号整数，长度1个字节
            let ia = new Uint8Array(ab);

            for (let i = 0; i < imgBytes.length; i++) {
                ia[i] = imgBytes.charCodeAt(i);
            }

            return URL.createObjectURL(new Blob([ab], {
                type,
            }))
		},
		
		//初始化
		async init() {
			await this.$loading.show();
			this.hdjdydm = null;
			this.pageConfig = null;
			this.ywbh = '';
			this.ywxh = '';
			this.hxh = '';
			this.ywdy = null;
			this.modulesData = {};
			this.zjlbData =  [];
			this.zjlbLoadSt =  '';
			this.htwh = [];
			this.htyl = [];
			this.ldgh = {shh:'',dhh:'',qhh:'',yxdshh:''};
			this.confirmData = {};
			this.btnType = {
				type:'',
				str:'',
				path:'',
				param:''
			};
			this.qlDefaultData={
				jd:{
					syq:{},
					dyq:{},
					yyq:{},
					xzq:{}
				},
				yd:{
					syq:{},
					dyq:{},
					yyq:{},
					xzq:{}
				}
			};
			if(JSON.parse(this.$route.query.item).ywxh){
				this.isLoad = true;
				this.hdjdydm = JSON.parse(this.$route.query.item).hdjdydm?JSON.parse(this.$route.query.item).hdjdydm:'';
				this.ywxh = JSON.parse(this.$route.query.item).ywxh;
				this.hxh = JSON.parse(this.$route.query.item).hxh?JSON.parse(this.$route.query.item).hxh:'';
				await this.getYwdyFn(async()=>{
					await this.getPageConfigFn(async ()=>{
						await this.getHouseDetail();
					})
				})
			}else{
				await this.$loading.hide();
				await this.$confirm('参数错误',[{text:'知道了'}]);
			}
		},
		//根据ywxh获取pageConfig
		async getPageConfigFn(callback,ywxlxh){
			if (!ywxlxh) {
				ywxlxh = this.ywdy.ywxl[0].ywdyxh;
			}
			await this.$bit.returnModulesConfigFn(this.ywdy, this.ywxh,ywxlxh).then(async res=>{
				if (res.sort.length > 0) {
					this.pageConfig = res;
					if(callback){callback()}
				}else{
					await this.$loading.hide();
					await this.$confirm('未获取到页面配置信息', [
						{
							text: '知道了'
						}
					]);
				}
			})
		},
		//根据ywxh获取ywdy
		async getYwdyFn(callback){
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
				this.ywdy = res;
				if (this.ywdy.ywxl.length == 0) {
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
				console.log('gov申请')
				if(callback){callback()}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//根据hdjdydm hxh获取房屋信息
		async getHouseDetail() {
			// let data = {...JSON.parse(this.$route.query.item),...{ywxh:this.ywxh,hdjdydm:this.hdjdydm,hxh:this.hxh}};
			let data = {...(JSON.parse(this.$route.query.item))};
			let url;
			if(this.ywdy.hddy.llywmc.indexOf('存量房')!=-1){
				url = '/businesslpb/getHouseDetail';
			}else if(this.ywdy.hddy.llywmc.indexOf('期房')!=-1){
				url = '/businesslpb/getHouseDetail';
			}else if(this.ywdy.hddy.llywmc.indexOf('现房')!=-1){
				url = '/spxf/business/house/info';
			}
			await this.$http.post(url,data,{bitload:false}).then(async res => {
				this.modulesData = await this.$bit.modulesDataFn(res);
				//判断房屋是否存在
				if((JSON.stringify(this.modulesData.yd_f)=='{}')||(!this.modulesData.yd_f.zhlist)||(this.modulesData.yd_f.zhlist.length==0)){
					await this.$loading.hide();
					await this.$confirm('未获取到房屋信息!',[{text:'知道了',onPress:()=>{
						this.$bit.router.back();
					}}]);
					return false;
				}
				//初始赋值
				
				this.qlDefaultData.jd.syq = this.modulesData.jd_ql.syq[0]?this.modulesData.jd_ql.syq[0]:{};
				this.qlDefaultData.jd.dyq = this.modulesData.jd_ql.dyq[0]?this.modulesData.jd_ql.dyq[0]:{};
				this.qlDefaultData.jd.yyq = this.modulesData.jd_ql.yyq[0]?this.modulesData.jd_ql.yyq[0]:{};
				this.qlDefaultData.jd.xzq = this.modulesData.jd_ql.xzq[0]?this.modulesData.jd_ql.xzq[0]:{};
				this.qlDefaultData.yd.syq = this.modulesData.yd_ql.syq[0]?this.modulesData.yd_ql.syq[0]:{};
				this.qlDefaultData.yd.dyq = this.modulesData.yd_ql.dyq[0]?this.modulesData.yd_ql.dyq[0]:{};
				this.qlDefaultData.yd.yyq = this.modulesData.yd_ql.yyq[0]?this.modulesData.yd_ql.yyq[0]:{};
				this.qlDefaultData.yd.xzq = this.modulesData.yd_ql.xzq[0]?this.modulesData.yd_ql.xzq[0]:{};
				
				this.qlDefaultData.jd.syq.cjjg = this.modulesData.hd.jd_cjjg?this.modulesData.hd.jd_cjjg:'';
				this.qlDefaultData.jd.syq.htsxrq = this.modulesData.hd.jd_htsxrq?this.modulesData.hd.jd_htsxrq:'';
				this.qlDefaultData.jd.syq.qlqsrq = this.modulesData.yd_ql.syq?this.modulesData.yd_ql.syq[0].qlqsrq:'';
				this.qlDefaultData.jd.syq.qljsrq = this.modulesData.yd_ql.syq?this.modulesData.yd_ql.syq[0].qljsrq:'';
				this.qlDefaultData.jd.syq.qllx = this.modulesData.yd_ql.syq?this.modulesData.yd_ql.syq[0].qllx:'';
				this.qlDefaultData.jd.syq.qlxz = this.modulesData.yd_ql.syq?this.modulesData.yd_ql.syq[0].qlxz:'';
				
				if(this.ywdy.hddy.hdczqllb.indexOf('所有权')!=-1&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1){
					this.qlDefaultData.jd.syq.djywzmzsh = (this.modulesData.jd_ql&&this.modulesData.jd_ql.syq.length>0)?this.modulesData.jd_ql.syq[0].djywzmzsh:'';
				}else{
					this.qlDefaultData.jd.syq.djywzmzsh = this.modulesData.yd_ql.syq?this.modulesData.yd_ql.syq[0].djywzmzsh:'';
				}
				
				
				//ems-----------
				if(!this.modulesData.kdxx || this.modulesData.kdxx.length == 0){
					this.modulesData.kdxx = [];
					let kdxx = {};
					kdxx.grqch = '';
					kdxx.yzbm = '';
					kdxx.yddhhm = '';
					kdxx.lxs = '';
					kdxx.lxshi = '';
					kdxx.lxqx = '';
					kdxx.lxxxdz = '';
					this.modulesData.kdxx.push(kdxx);
				}
				//ems-----------
				
				this.isLoad = false;
				await this.$loading.hide();
				// this.$refs.jdgr.forEach(val=>{
				// 	val.addGrFn()
				// })
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//根据业务编号获取是否同意
		async getRightHolderConfirmData(callback){
			if(this.ywbh){
				await this.$api.getRightHolderConfirmData({ywbh:`${this.ywbh}`}).then(res=>{
					this.confirmData = res;
					let hasCoowner = false;
					let brsfty = false;
					this.btnType.type = 'share';
					this.btnType.str = '转入方';
					this.btnType.path = '/validatecode';
					this.btnType.param = 'autofill=jd_syq';
					console.log('confirmData',this.confirmData)
					if(callback){callback()}
				}).catch(async err=>{
					await this.$loading.hide();
				})
			}else{
				await this.$confirm('缺少业务编号',[{text:'知道了'}]);
			}
			
		},
		//保存业务
		async saveFn(callback) {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				if(this.ywdy.hddy.hdbgdnr.indexOf('所有权')!=-1&&this.ywdy.hddy.llywmc.indexOf('存量房')!=-1){
					this.modulesData.ldgh = this.ldgh;
				}
				//验证数据
				let canSave = true;

				//保存数据
				if(canSave){

					//ems-----------
						//输出确认修改未选择EMS，数据保存不带默认的省、市、区(县)
					for(let i = 0; this.modulesData.kdxx.length > i; i++){
						if(!this.modulesData.kdxx[i].grqch && !this.modulesData.kdxx[i].lxxxdz && !this.modulesData.kdxx[i].yddhhm){
							this.modulesData.kdxx[i].lxs = '';
							this.modulesData.kdxx[i].lxshi = '';
							this.modulesData.kdxx[i].lxqx = '';
						}
					}
					//ems-----------

					await this.$api.saveData(this.modulesData).then(async res=>{
						this.ywbh = res;
						if(callback){callback()}
					}).catch(async err=>{
						await this.$loading.hide();
					})
				}else{
					await this.$loading.hide();
					await this.$confirm(`已登缺少角色!`,[{text:'知道了'}]);
				}
				
			}else{
				await this.$loading.hide();
				await this.$bit.scrollToErr();
			}
			//console.log(this.modulesData)
		},
		//下一步填写合同
		async goNextFn() {
			console.log("this.modulesData=====");
			console.log(this.modulesData);
			await this.$loading.show();
			//验证数据
			let canSave1 = false;
			this.modulesData.jd_gr.forEach(val=>{
				if(this.ywdy.hddy.hdczqllb=='所有权'&&val.grlb=='受让方'){
					canSave1 = true;
				}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.grlb=='抵押权人'){
					canSave1 = true;
				}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.grlb=='承租方'){
					canSave1 = true;
				}else if(this.ywdy.hddy.hdczqllb=='限制权'&&val.grlb=='限制方'){
					canSave1 = true;
				}
			});
			let canSave3 = false;
			this.modulesData.yd_gr.forEach(val=>{
				if(this.ywdy.hddy.hdczqllb=='所有权'&&val.grlb=='出让方'){
					canSave3 = true;
				}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.grlb=='抵押人'){
					canSave3 = true;
				}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.grlb=='出租方'){
					canSave3 = true;
				}else if(this.ywdy.hddy.hdczqllb=='限制权'&&val.grlb=='被限制方'){
					canSave3 = true;
				}
			});
			let canSave4 = true;
			this.modulesData.yd_f.zhlist.forEach(val=>{
				val.hlist.forEach(val1=>{
					if(!val1.qsc&&val1.qsc!=0){
						canSave4 = false;
					}
				})
			});
			let canSave5 = false;
			if(this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1){
				if(this.ywdy.hddy.hdczqllb=='所有权'&&this.modulesData.jd_ql.syq.length>0){
					canSave5 = true;
				}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&this.modulesData.jd_ql.dyq.length>0){
					canSave5 = true;
				}else if(this.ywdy.hddy.hdczqllb=='用益权'&&this.modulesData.jd_ql.yyq.length>0){
					canSave5 = true;
				}else if(this.ywdy.hddy.hdczqllb=='限制权'&&this.modulesData.jd_ql.xzq.length>0){
					canSave5 = true;
				}
			}else{
				canSave5 = true;
			}
			
			if(!canSave1){
				await this.$loading.hide();
				await this.$confirm(`请添加权利人信息`,[{text:'知道了'}]);
				return false;
			}
			if(!canSave3){
				await this.$loading.hide();
				await this.$confirm(`请添加义务人信息`,[{text:'知道了'}]);
				return false;
			}
			if(!canSave4){
				await this.$loading.hide();
				await this.$confirm(`房屋所在层不能为空`,[{text:'知道了'}]);
				return false;
			}
			if(!canSave5){
				await this.$loading.hide();
				await this.$confirm(`请添加权利信息!`,[{text:'知道了'}]);
				return false;
			}
			this.modulesData.hd.cdly = 'tl';
			//保存数据
			console.log(111118899)
			await this.saveFn(async()=>{
				await this.getRightHolderConfirmData(async ()=>{
					await this.dealBdcFeiYongFn(async ()=>{
						//获取合同
						await this.queryhtpageFn(async()=>{
							if(this.htwh&&this.htwh.length>0){
								await this.$loading.hide();
								await this.goContractFn(this.htwh[0]);
							}else if(this.htyl&&this.htyl.length>0){
								await this.$loading.hide();
								await this.goContractFn(this.htyl[0]);
							}else{
								await this.getZjlbFn();
							}
							//避免冲突3秒后更新合同
							setTimeout(() => {
                            	updateContractContent(this.ywbh);
							},3000)
						});
					})
				})
			});
		},
		//根据ywbh计算登记费和工本费
		async dealBdcFeiYongFn(callback){
			if (callback) {
				callback();
			}
			// await this.$http.post('/sfzj/dealBdcFeiYong',{ywbh:this.ywbh},{bitload:false}).then(async res=>{
			// 	this.fyData = res;
			// 	if(callback){callback()}
			// }).catch(async err=>{
			// 	await this.$loading.hide();
			// })
		},
		//保存登记费和工本费
		async saveBdcFeiYongFn(callback){
			if (callback) {
				callback();
			}
			// await this.$http.post('/sfzj/saveBdcFeiYong',{ywbh:this.ywbh,bdcfy:this.fyData},{bitload:false}).then(async res=>{
			// 	if(callback){callback()}
			// }).catch(async err=>{
			// 	await this.$loading.hide();
			// })
		},
		//根据ywbh获取合同
		async queryhtpageFn(callback){
			let dqwqlb = '';
			if (this.ywdy.hddy.hdczqllb == '所有权抵押权') {
				dqwqlb = '所有权';
			} else {
				dqwqlb = this.ywdy.hddy.hdczqllb;
			}
			let ydjd='已登将登';
			let sfkbj = 1;
			await this.$api.queryhtpage({ ywbh: `${this.ywbh}`,dqwqlb,sfkbj }).then(async res=>{
				if(res.htwh){
					this.htwh = res.htwh?res.htwh:[];
				}
				if(res.htyl){
					this.htyl = res.htyl?res.htyl:[];
				}
				if(callback){callback()}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//合同
		async goContractFn(ht) {
			if (ht.lj.indexOf('editContract') != -1) {
				await this.$bit.router.push(`${ht.lj}`);
			} else {
				await this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + ht.lj) });
			}
		},
		//获取资料上传列表
		async getZjlbFn() {
			await this.$loading.show();
			await this.$api.getZjList({ ywbh: `${this.ywbh}` }).then(async res => {
				this.zjlbData = res.total;
				this.zjlbLoadSt = 'success';
				await this.$loading.hide();
			}).catch(async err => {
				await this.$loading.hide();
			});
		},
		//提交审核
		async submitFn(){
			await this.$loading.show();
			//验证数据
			let canSave1 = false;
			this.modulesData.jd_gr.forEach(val=>{
				if(this.ywdy.hddy.hdczqllb=='所有权'&&val.grlb=='受让方'){
					canSave1 = true;
				}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.grlb=='抵押权人'){
					canSave1 = true;
				}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.grlb=='承租方'){
					canSave1 = true;
				}else if(this.ywdy.hddy.hdczqllb=='限制权'&&val.grlb=='限制方'){
					canSave1 = true;
				}
			});
			let canSave3 = false;
			this.modulesData.yd_gr.forEach(val=>{
				if(this.ywdy.hddy.hdczqllb=='所有权'&&val.grlb=='出让方'){
					canSave3 = true;
				}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&val.grlb=='抵押人'){
					canSave3 = true;
				}else if(this.ywdy.hddy.hdczqllb=='用益权'&&val.grlb=='出租方'){
					canSave3 = true;
				}else if(this.ywdy.hddy.hdczqllb=='限制权'&&val.grlb=='被限制方'){
					canSave3 = true;
				}
			});
			let canSave4 = true;
			this.modulesData.yd_f.zhlist.forEach(val=>{
				val.hlist.forEach(val1=>{
					if(!val1.qsc&&val1.qsc!=0){
						canSave4 = false;
					}
				})
			});
			let canSave5 = false;
			if(this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1){
				if(this.ywdy.hddy.hdczqllb=='所有权'&&this.modulesData.jd_ql.syq.length>0){
					canSave5 = true;
				}else if(this.ywdy.hddy.hdczqllb=='抵押权'&&this.modulesData.jd_ql.dyq.length>0){
					canSave5 = true;
				}else if(this.ywdy.hddy.hdczqllb=='用益权'&&this.modulesData.jd_ql.yyq.length>0){
					canSave5 = true;
				}else if(this.ywdy.hddy.hdczqllb=='限制权'&&this.modulesData.jd_ql.xzq.length>0){
					canSave5 = true;
				}
			}else{
				canSave5 = true;
			}
			
			if(!canSave1){
				await this.$loading.hide();
				await this.$confirm(`请添加权利人信息`,[{text:'知道了'}]);
				return false;
			}
			if(!canSave3){
				await this.$loading.hide();
				await this.$confirm(`请添加义务人信息`,[{text:'知道了'}]);
				return false;
			}
			if(!canSave4){
				await this.$loading.hide();
				await this.$confirm(`房屋所在层不能为空`,[{text:'知道了'}]);
				return false;
			}
			if(!canSave5){
				await this.$loading.hide();
				await this.$confirm(`请添加权利信息!`,[{text:'知道了'}]);
				return false;
			}
			await this.saveFn(async ()=>{
				await this.saveBdcFeiYongFn(async ()=>{
					await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
						await this.$loading.hide();
						await this.$confirm('提交成功!',[{text:'知道了',onPress:async ()=>{
							await this.$bit.session.removeItem('_keyword');
							await this.$bit.router.back();
						}}])
					}).catch(async err=>{
						await this.$loading.hide();
					});
				})
			})
		},
		//业务细类change
		async ywxlChangeFn(e){
			if(!this.isLoad){
				this.groupData = [];
				await this.getPageConfigFn(async()=>{},e)
			}
		}
		
	}
};
</script>
<style lang="scss" scoped>
.modules-content {
	margin: 8px auto;
	position: relative;
}
</style>
