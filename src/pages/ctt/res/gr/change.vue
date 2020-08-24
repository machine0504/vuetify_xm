<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<!-- 变更前 -->
		<template>
			<div class="bit-title">
				<bit-title title="变更前"></bit-title>
			</div>
			<v-card class="mb-6" v-for="(grItem,i) in oldItems" :key="i">
				<v-card-text>
					<bit-res-gr :gr="grItem" class_in="pa-0 px-2"></bit-res-gr>
				</v-card-text>
			</v-card>
		</template>
		<!-- 变更后 -->
		<template>
			<div class="bit-title">
				<bit-title title="变更后"></bit-title>
			</div>
			<v-form ref="form" v-model="valid">
				<v-card class="mb-5 blue lighten-5" v-for="(bussinfo,i) in newItems" :key="i">
					<v-card-text>
						<bit-res-gr :gr="bussinfo" class_in="pa-0 px-2" :ifEdit="!is_success" :isAdd="isAdd"></bit-res-gr>
					</v-card-text>
				</v-card>
			</v-form>
		</template>
		<!-- 按钮区 -->
		<v-col class="d-flex justify-space-around" cols="12">
			<v-btn v-if="is_show_btn" color="primary" @click="change()">
				保存
			</v-btn>
			<!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
		</v-col>
	</div>
</template>

<script>
	import {checkIdNumberValid} from '@/common/validate-rules'
	import {zy_queryywdetail,zyChange} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			isAdd:true,
			//底部导航
			is_success: true,
			is_show_btn: false,
			
			oldItems: [], //变更前
			newItems: [], //变更后
			valid: true, //form表单校验结果
			ywbh_yw:null,
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: null,
			yw_obj:{},
			//校验规则
			validateRules: {
				checkIdNumberValid
			},
			items_q: [],
			//自动补全
			items: [],
			isLoading: false,
			search: null,
			timer: "",
		}),
		created() {
			this.$getTop()
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type == 'zybg'){
				if(this.paramObj.item&&this.paramObj.item.grxh){
					let grList = []
					grList.push(this.paramObj.item)
					this.oldItems = this.fixLx(grList,'old')
					//默认将原个人信息复制到变更后的幢
					let newObj  = JSON.parse(JSON.stringify(this.paramObj.item))
					newObj.grxh = null
					let grListNew = []
					grListNew.push(newObj)
					this.newItems = this.fixLx(grListNew)
				}else{
					this.$message.error("列表界面至变更详情界面数据为空,请核实")
				}
				this.checkIfEdit()
			}else{
				this.getZdAndYw()
			}
		},
		methods: {
			//查询数据
			getZdAndYw(){
				let postData = {}
				if(this.paramObj.ywbh){
					postData.ywbh = this.paramObj.ywbh
				}else{
					this.$message.error("业务编号为空,不能进行查询")
					return false
				}
				zy_queryywdetail('gr',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.grs && resp.grs.length>0){
						let grs = resp.grs[0]
						if(grs.oldgr){
							this.oldItems=this.fixLx(grs.oldgr,'old')
						}
						if(grs.gr){
							this.newItems=this.fixLx(grs.gr)
						}
					}
					this.checkIfEdit()
				})
			},
			
			//处理后台返回的数据
			fixLx(lsList,type){
				for (let i=0;i < lsList.length;i++){
					let obj = lsList[i]
					if(obj.dwxh){
						let dw = {
							item_text: obj.dwqch,
							item_value: obj.dwxh
						}
						if(type&&type=='old'){
							this.items_q.push(dw)
						}else{
							this.items.push(dw)
						}
					}
					if (obj.hj) {
						obj.lxs = obj.hj.substr(0, 2) + "0000";
						//obj.lxshi = obj.hj;
					}
					if(!obj.lx || obj.lx.length<1){
						obj.lx=[{
							lxs: "",
							lxshi: "",
							lxqx: "",
						}]
					}
				}
				return lsList
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 7713){
						this.isAdd = true
						this.is_success = false
						this.is_show_btn=true
					}
				}else if(this.paramObj.type == 'zybg'){//变更
				    this.isAdd = true
					this.is_success = false
					this.is_show_btn=true
				}else{
					this.isAdd = false
					this.is_success = true
					this.is_show_btn=false
				}
			},
			/**
			 * 变更
			 */
			change() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					for(let i=0; i<this.newItems.length; i++){
						//检验身份证
						if (this.newItems[i].zjlb == "居民身份证" && !checkIdNumberValid(this.newItems[i].zjhm)) {
							this.$message.error('变更后序号'+(i+1)+'的居民身份证号码不规范，请确认!');
							return false;
						}
						this.newItems[i].hj=this.newItems[i].lxs
						console.log('打印此对象',this.newItems[i])
						this.newItems[i].zjhm = this.newItems[i].zjhm.toUpperCase()						
					}
					let pData = {
						ywxh: this.ywdl,
						ywbh: this.yw_obj.ywbh,
						"grs":[{
							"oldgr": this.oldItems,
							"gr": this.newItems,
						}]
					}
					zyChange('gr', pData).then(resp => {
						this.$router.back();
						this.$message.success("操作成功");
					})
				} else {
					this.$message.error("输入校验不合格!");
				}
			}
		}
	}
</script>
<style>
</style>
