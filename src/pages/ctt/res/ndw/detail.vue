<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<div v-if="!paramObj||!paramObj.dwxh">
			<bit-hd :data="yw_obj" :ifEdit="!is_success"></bit-hd>
		</div>
		<!-- 单位信息 -->
		<template>
			<div class="bit-title"><bit-title title="单位信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-form ref="form" v-model="valid">
						<v-card class="mb-5 blue lighten-5" v-for="(dwItem,i) in bussinfoItems" :key="i">
							<v-card-text>
								<bit-res-dw @changedwt='dwChangeFile' :dw="dwItem" class_in="pa-0 px-2" :ifEdit="!is_success" :isAdd="isAdd" :ywbh="yw_obj.ywbh"></bit-res-dw>
							</v-card-text>
							<div >
								<div v-if='zjlbData.length>0' style='padding-top:10px'><v-btn @click='fujianshowbox=true'>文件拖曳预览</v-btn></div>
								<template v-if="zjlbData && zjlbData.length>0" >
									<up-load :ywbh="yw_obj.ywbh" :uploadAble="uploadEdit" :zjlbData="zjlbData" :refreshOrupload='false'></up-load>
								</template>
							</div>
						</v-card>
					</v-form>
					<v-row class="pa-0 ma-0">
						<v-col class="py-0 d-flex justify-space-around" cols="12">
							<v-btn color="primary" v-show="is_show_btn" @click="save()">保存</v-btn>
							<v-btn v-if="ywxh==7643 && yw_obj.ywbh" color="primary" @click="shenpi('submit')">提交</v-btn>
							<v-btn color="primary" v-show="is_btn_zx" @click="cancel()">注销</v-btn>
							<!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
						</v-col>
					</v-row>
				</div>
			</div>
		</template>
		<div v-if="dialog.flag">
			<bit-res-txyj :click_item="click_item" @doFresh="doFresh" :dialog="dialog" :handle="handle"></bit-res-txyj>
		</div>
		<xuanfukuang :showbox='fujianshowbox' @cancelShowfujian='fujianshowbox=false'  :imgArr='zjlbData'></xuanfukuang>
	</div>
</template>

<script>
	import Vue from 'vue';
	import {
		zy_add,
		zyCancel,
		zy_query,
		zy_queryywdetail,
		zy_queryFkxx
	} from '@/apis/ctt-yw/zy.js'
	import upLoad from '@/components/uploads/zjdata';
	import xuanfukuang from '@/components/XuanFuKuang/index.vue';
	export default {
		components: {upLoad,xuanfukuang},
		data: () => ({
			isAdd:true,//是否新建
			panel: 0,
			//form表单校验结果
			valid: true,
			//上传图片是否可编辑
			uploadEdit:true,
			is_success: true,//默认不可编辑,不保存
			is_show_btn: false,
			is_btn_zx: false,
			ywxh: null,//相当于原来的业务大类
			ywdl: null,
			fkywbh:null,
			paramObj: null,
			zjlbData: [],
			yw_obj:{},
			bussinfoItems: [{
				lx:[{
					lxs:"",
					lxshi:"",
					lxqx:"",
				}]
			}],
			click_item:{},
			dialog:{
				flag:false
			},
			handle:"",
			grInfo:JSON.parse(localStorage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			filelist:[],
			fujianshowbox:false,
			
		}),
		created() {
			this.paramObj = this.$bit.router.get(this);
			if(this.$route.query.ywdl && this.$route.query.ywxh){
				this.paramObj = {
					ywdl:this.$route.query.ywdl,
					ywxh:this.$route.query.ywxh,
				}
				this.yw_obj.ywdl = this.$route.query.ywdl;
				this.yw_obj.ywxh = this.$route.query.ywxh;
			}
			if(this.paramObj && this.paramObj.params){
				this.registerParam = this.paramObj.params;
				console.log('注册页面传参=====',this.registerParam)
			}
			console.log('列表至详细的参数',this.paramObj)
			this.ywdl = this.paramObj.ywdl
			this.ywxh = this.paramObj.ywxh
			this.fkywbh=this.paramObj.ywbh
			//this.zjlbData = [];
			this.setTitle()
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj&&(this.paramObj.dwxh || this.paramObj.ywbh)){
				this.getZdAndYw(()=>{
			        this.getZjlbFn(this.paramObj.ywbh)
				})
				
			}else{
				this.checkIfEdit()
			}
		},
		mounted(){
			this.$getTop()
			
		},
		watch: {
		},

		methods: {
			setTitle(){
				if (this.ywdl == 6518) {
					this.$setAppBar("单位新建详情")
				} else if (this.ywdl == 6523) {
					this.$setAppBar("单位注销详情")
				} else {
					this.$setAppBar("单位详情")
				}
			},
			async getZjlbFn(ywbh) {
				await this.$loading.show();
				await this.$api.getZjList({ 'ywbh': ywbh }).then(async res => {
						if(this.versionType.indexOf('重庆') != -1){
							this.zjlbData = res.total;
							this.filelist = JSON.parse(JSON.stringify(res.total))
							this.fileSort()
							this.dwChangeFile( this.bussinfoItems[0].dwlb)
						}else{
							this.zjlbData = res.total.filter(item=>{
								return item.wjmc!='电子签名'
							})
						}
						this.$loading.hide();
						this.$forceUpdate();
					}).catch(async err => {
						this.$loading.hide();
					});
			},
			//根据单位类别来改变附件数组
			dwChangeFile(e){
				if(this.filelist.length<=0&&this.zjlbData.length<=0){
					return false
				}
				if(e=='开发企业'){
					let obj = {}
					let addfile = true
                    this.zjlbData.forEach(item=>{
						if(item.wjmc=='《房地产开发资质等级证书》'){
                            addfile = false
						}
					})
					if(addfile){
						this.filelist.forEach(item=>{
							if(item.wjmc=='《房地产开发资质等级证书》'){
								obj = JSON.parse(JSON.stringify(item))
							}
						})
						if(obj.wjmc){
                            this.zjlbData.unshift(obj)
						}
						
					}
					this.zjlbData = this.zjlbData.filter(item=>{
						return item.wjmc!='经纪机构备案证明'
					})
					this.$forceUpdate();
				}
			    else if(e=='经纪企业'){
					let obj = {}
					let addfile = true
                    this.zjlbData.forEach(item=>{
						if(item.wjmc=='经纪机构备案证明'){
                            addfile = false
						}
					})
					if(addfile){
						this.filelist.forEach(item=>{
							if(item.wjmc=='经纪机构备案证明'){
								obj = JSON.parse(JSON.stringify(item))
							}
						})
						if(obj.wjmc){
                            this.zjlbData.unshift(obj)
						}
					}
					this.zjlbData = this.zjlbData.filter(item=>{
						return item.wjmc!='《房地产开发资质等级证书》'
					})
					this.$forceUpdate();
				}
			    else{
					this.zjlbData = this.zjlbData.filter(item=>{
						return item.wjmc!='《房地产开发资质等级证书》'&& item.wjmc!='经纪机构备案证明'
					})
					console.log(this.zjlbData)
					this.$forceUpdate();
				}
				
				
			
			},
			//获取单位法人信息
			async getDwfrInfo(ywbh) {
				await this.$http.get(`/get/legalRepresentative/info?ywbh=${ywbh}`).then(res=>{
					if(res){
						for(let i = 0; res.length > i; i++){
							if(res[i].type == '法定代表人'){
								this.bussinfoItems[0].grzjhm = res[i].id;
								this.bussinfoItems[0].grqch = res[i].name;
								this.bussinfoItems[0].grlxdh = res[i].telephone;
								this.bussinfoItems[0].grzjlb=res[i].zjlb;
							}
							if(res[i].type=='委托代理人' || res[i].type=='单位管理员'){
								this.bussinfoItems[0].dlrzjhm = res[i].id;
								this.bussinfoItems[0].dlrqch = res[i].name;
								this.bussinfoItems[0].dlrlxdh = res[i].telephone;
								
							}
						}
					}
				})
			},
			//查询数据
			getZdAndYw(callback){
				let postData = {}
				if(this.paramObj.dwxh){
					if(this.paramObj.type==='zyfk'){
						postData.ywbh = this.fkywbh
						zy_queryywdetail('dw',postData).then(resp => {
							//获取数据并校验数据
							this.yw_obj = resp;
							if(!this.yw_obj.ywdl){
								this.yw_obj.ywdl = this.paramObj.ywdl;
							}
							if(resp && resp.dw && resp.dw.length>0){
								this.bussinfoItems = resp.dw
							}
							if(callback){callback()}
							this.getDwfrInfo(this.fkywbh);
							this.checkIfEdit();
						})
					}else{
						postData.dwxh = this.paramObj.dwxh
						postData.issfyx = "1"
						zy_query('dw',postData).then(resp => {
							//获取数据并校验数据
							this.yw_obj = resp
							if(resp && resp.rows && resp.rows.length>0){
								this.bussinfoItems = resp.rows
							}
							this.checkIfEdit()
						})
					}
					
				}else if(this.paramObj.ywbh){
					postData.ywbh = this.paramObj.ywbh
					zy_queryywdetail('dw',postData).then(resp => {
						//获取数据并校验数据
						this.yw_obj = resp;
						if(!this.yw_obj.ywdl){
							this.yw_obj.ywdl = this.paramObj.ywdl;
						}
						if(resp && resp.dw && resp.dw.length>0){
							this.bussinfoItems = resp.dw
						}
						if(callback){callback()}
						this.getDwfrInfo(this.paramObj.ywbh);
						this.checkIfEdit();
					})
					console.log("获取单位法人信息bussinfoItems22222",this.bussinfoItems)
				}
			},
			//校验是否编辑
			checkIfEdit(){
				Vue.prototype.if_entered_detail = true;
				if(this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 7643){
						if(this.versionType.indexOf('重庆') !== -1 && this.grInfo.dwinfo.dwlb== "住建/房管"){
							this.is_success = true
							this.is_show_btn=false
							this.uploadEdit=false
						}else{
							this.is_success = false
							this.is_show_btn=true
							this.uploadEdit=true
						}
					}else if(this.ywxh == 7653){
						this.isAdd = false
					}
				}else if(this.ywxh == 7653){//注销first
					this.is_btn_zx=true
					this.isAdd = false
					this.uploadEdit=false
				}else if(this.ywxh == 7643 && !this.paramObj.type){//新建first
					this.is_success = false
					this.is_show_btn = true
					if(this.registerParam){
						this.bussinfoItems[0].dwlb=this.registerParam.dwlb
						this.bussinfoItems[0].lx[0].yddhhm=this.registerParam.dwlxdh
						this.bussinfoItems[0].dwqch=this.registerParam.dwqch
						this.bussinfoItems[0].fddbrqc=this.registerParam.fddbrqc
						this.bussinfoItems[0].fddbrzjhm=this.registerParam.fddbrzjhm
						this.bussinfoItems[0].fddbrzjlb=this.registerParam.fddbrzjlb
						this.bussinfoItems[0].fzrlxdh=this.registerParam.fzrlxdh
						this.bussinfoItems[0].fzrqch=this.registerParam.fzrqch
						this.bussinfoItems[0].fzrzjhm=this.registerParam.fzrzjhm
						this.bussinfoItems[0].zzzjhm=this.registerParam.qyzzzsh
						this.bussinfoItems[0].sshy=this.registerParam.sshy
						this.bussinfoItems[0].lx[0].lxxxdz=this.registerParam.txdz
						this.bussinfoItems[0].yyzz=this.registerParam.yyzz
						this.bussinfoItems[0].zjhm=this.registerParam.zjhm
						this.bussinfoItems[0].zjlb=this.registerParam.zjlb
						this.bussinfoItems[0].zzjgdm=this.registerParam.zzjgdm	
					}
				}else{
					this.isAdd = false
					this.is_success = true
					this.is_show_btn = false
					this.is_btn_zx = false
					this.uploadEdit=false
				}
			},

			/**
			 * 保存
			 */
			save() {
                this.$refs.form.resetValidation();
				console.log(this.bussinfoItems)
                setTimeout(() => {
                    if (this.$refs.form.validate()) {
                        const postData = {
                            ywxh: this.ywxh,
                            ywbh: this.yw_obj.ywbh,
                            xzqhdm: this.yw_obj.xzqhdm,
                            dw: this.bussinfoItems
                        }
                        zy_add('dw', postData).then(resp => {
                            if(resp){
                                this.yw_obj = resp;
								if(!this.yw_obj.ywdl){
									this.yw_obj.ywdl = this.paramObj.ywdl;
								}
								this.getZjlbFn(this.yw_obj.ywbh,()=>{
                                    this.dwChangeFile( this.bussinfoItems[0].dwlb)
								})
								this.saveDwfrInfo();
								//this.$router.back();
                            }
                            this.$message.success("操作成功")
                        }).catch((err) => {
                            //this.$message.error(err);
                        });
						
                    } else {
                        this.$message.error("输入校验不合格!");
                    }
                },200)
			},
			
			//保存单位法人代表
			async saveDwfrInfo() {
				let postData_fr = {
				    id: this.bussinfoItems[0].grzjhm,
				    name: this.bussinfoItems[0].grqch,
					zjlb:this.bussinfoItems[0].grzjlb?this.bussinfoItems[0].grzjlb:'居民身份证',
				    telephone: this.bussinfoItems[0].grlxdh,
					ywbh: this.yw_obj.ywbh,
					type: "法定代表人",
				}
				let wtdlOrdwgl="委托代理人";
				if(this.versionType.indexOf('北海') !== -1){
					wtdlOrdwgl="单位管理员";
				}
				let postData_dl = {
				    id: this.bussinfoItems[0].dlrzjhm,
				    name: this.bussinfoItems[0].dlrqch,
				    telephone: this.bussinfoItems[0].dlrlxdh,
					zjlb:this.bussinfoItems[0].dlrzjlb?this.bussinfoItems[0].dlrzjlb:'居民身份证',
					ywbh: this.yw_obj.ywbh,
					type: wtdlOrdwgl
				}
				let postData = [];
				postData.push(postData_fr);
				postData.push(postData_dl);
				await this.$http.post("/save/legalRepresentative/info", postData).then(async res => {
					if(res){
						console.log("保存单位法人代表res",res);
					}
					this.$loading.hide();
					}).catch(async err => {
						console.log("err");
						await this.$loading.hide();
					});
			},
			
			/**
			 * 20220507重庆需求,对经纪机构和租赁企业的备案通过市租赁平台进行核验
			 */
			async validateZlxx() {
				let  Zlvalidate = false;
				let dwlb;
				if(this.bussinfoItems[0].dwlb.indexOf("经纪")!=-1){
					dwlb='02';
				}else if(this.bussinfoItems[0].dwlb.indexOf("租赁")!=-1){
					dwlb='01';
				}else{
					dwlb='99';
				}
				let sendzl_Post={
					"DWQCH":this.bussinfoItems[0].dwqch,
					"ZJHM":this.bussinfoItems[0].zjhm,
					"DWLB":dwlb
				}
				await this.$http.post("/adiAllPost/rent-check-jjjgzzba", sendzl_Post).then(async res => {
					if(res.ZZBAXX && res.ZZBAXX.length>0){
							res.ZZBAXX.forEach( val => {
								console.log('租赁接口返回信息',val);
								if (val.ZT =='已备案') {
									console.log('已备案');
									Zlvalidate = true;
								}
							});
						}
					}).catch(async err => {
						console.log("err");
						await this.$loading.hide();
					});
				return  Zlvalidate;
			},
			/**
			 * 20220214重庆需求,保存后提交并增加附件校验
			 */
			async shenpi(handle) { 
				//验证附件是否上传完毕
				let fujianBoolean =await this.validatefile();
				if(!fujianBoolean){
					this.$message.error('请先上传附件')
					return false;
				}else{
					if (this.$refs.form.validate()) {
						if(this.versionType.indexOf('重庆') !== -1 && (this.bussinfoItems[0].dwlb=='租赁企业' || this.bussinfoItems[0].dwlb=='经纪企业')){
							let zlbzBoolean = await this.validateZlxx();
							if(!zlbzBoolean){
								await this.$confirm('请登录【重庆市住房租赁服务平台(http://fwgl.zfcxjw.cq.gov.cn:8989/hlscs-web/toCq_b?city=cq)】，办理房地产经纪机构备案！', [{text: '知道了',onPress: async () => {
											return false;
										}
									}
								]);								
							}else{
								this.click_item.ywxh = this.ywxh;
								this.click_item.ywbh = this.yw_obj.ywbh;
								this.click_item.handle = handle;
								//重庆注册经纪企业，提交下一步，弹出填写意见框。应不需要注册人填写意见
								this.$ctt_workflow_submit(this.ywxh, this.yw_obj.ywbh, '经纪企业同意').then(resp => {
									this.$message.success(this.$CT.OPER_SUCCESS);
									this.$bit.router.replace('/index');
								});
							}
						}else{
							//莫可衡20220624-003 先提交法人扫码 再由法人提交住建审核
							if(this.versionType.indexOf('北海') !== -1||this.versionType.indexOf('济源') !== -1||this.versionType.indexOf('铜陵') !== -1){
								let shareConfig = {
									config4: `请分享此二维码给法定代表人审核`,
								};
								let sessionId = "shareConfig_" + this.$bit.uuid();
								this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
								this.$loading.hide();
								this.$bit.router.replace("/share", {
									share: `bitscan/unitfr_ctt?ywbh=${this.yw_obj.ywbh}&hdxh=${this.ywxh}`,
									shareType: sessionId,
								});
							}else{
								this.click_item.ywxh = this.ywxh;
								this.click_item.ywbh = this.yw_obj.ywbh;
								this.click_item.handle = handle;
								//重庆注册经纪企业，提交下一步，弹出填写意见框。应不需要注册人填写意见
								if(this.versionType.indexOf('重庆') == -1){
									this.dialog.flag = true;
								}else{
									this.$ctt_workflow_submit(this.ywxh, this.yw_obj.ywbh, '同意').then(resp => {
										this.$message.success(this.$CT.OPER_SUCCESS);
										this.$bit.router.replace('/index');
									});
								}
							}
						}
					}else{
						this.$message.error("输入校验不合格!");
					}
				}
			},
			async validatefile(){
				return new Promise((resolve,reject)=>{
					let  fujianvalidate = true
						 this.zjlbData.forEach(item=>{
							if(this.versionType.indexOf('北海') !== -1){
								if(item.uploadList.length<1&&item.wjmc!='电子签名'&&item.wjmc!='其他资料（非必传资料）'&&item.wjmc!='资质证书'&&item.wjmc!='其他'){
									fujianvalidate = false
								}
							}else{
								if(item.uploadList.length<1&&item.wjmc!='电子签名'&&item.wjmc!='其他资料（非必传资料）'){
									fujianvalidate = false
								}
							}
						})
					resolve(fujianvalidate)
				})
			},
			doFresh(flag){
				if(flag){
					//this.$router.back();
					this.$bit.router.replace('/index');
				}
			},
			
			//注销
			cancel(){
				const postData = {
				   ywxh: this.ywxh,
				   ywbh: this.yw_obj.ywbh,
				   dw: this.bussinfoItems
				}
				zyCancel('dw',postData).then(resp => {
					this.yw_obj = resp
					this.is_btn_zx=false
					this.$router.back();
					this.$message.success("操作成功")
				}).catch((err) => {
					//this.$message.error(err)
				})
			},
			fileSort(){
				let qitafile = {}
				this.zjlbData.forEach(file=>{
					if(file.wjmc=='其他资料（非必传资料）'){
						qitafile = JSON.parse(JSON.stringify(file)) 
					}
					
				})
				this.zjlbData =this.zjlbData.filter(file=>{
					return file.wjmc!='其他资料（非必传资料）'
				})
				if(qitafile.wjmc=='其他资料（非必传资料）'){
					this.zjlbData.push(qitafile)
				}
				

			},

		}
	}
</script>
<style>
	.fab2 {
		bottom: calc(72px + 16px) !important;
	}
</style>
