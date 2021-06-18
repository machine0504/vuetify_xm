<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<div v-if="!paramObj.zxh">
			<bit-hd :data="yw_obj"></bit-hd>
		</div>

		<!-- 幢信息 -->
		<template>
			<div class="bit-title"><bit-title title="幢信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-form ref="form" v-model="valid">
						<v-card class="mb-5 blue lighten-5" v-for="(zhItem,i) in bussinfoItems" :key="i">
							<v-card-text>
								<bit-res-zh1 :zh1="zhItem" class_in="pa-0 px-2" :ywbh="yw_obj.ywbh" :ifEdit="!is_success" :isAdd="isAdd" :zdxhItems="zdxhItems" :jsxmItems="jsxmItems"></bit-res-zh1>
							</v-card-text>
						</v-card>
					</v-form>
					<v-row class="pa-0 ma-0">
						<v-col class="py-0 d-flex justify-space-around" cols="12">
							<v-btn color="primary" v-show="is_show_btn" @click="save()">保存</v-btn>
							<v-btn color="primary" v-show="is_btn_zx" @click="cancel()">注销</v-btn>
							<!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
						</v-col>
					</v-row>
				</div>
			</div>
		</template>
	</div>
</template>
<script>
import Vue from 'vue';
import {
	zy_add,
	zyCancel,
	zy_query,
	zy_queryywdetail,
	zy_querybycjrdwmc_all,
	zy_queryFkxx
} from '@/apis/ctt-yw/zy.js';

export default {
	data() {
		return {
			isAdd:true,//是否新建
			//form表单校验结果
			valid: true,
			is_success: true,//默认不可编辑,不保存
			is_show_btn: false,
			is_btn_zx: false,
			ywxh: null,//步骤序号
			paramObj: {},
			yw_obj:{},
			bussinfoItems: [],
			zdxhItems:[],
			jsxmItems:[],
			ywdy:''
		}
	},
	created() {
		this.$getTop()
		this.paramObj = this.$bit.router.get(this)
		console.log('列表至详细的参数',this.paramObj)
		this.ywdl = this.paramObj.ywdl
		this.ywxh = this.paramObj.ywxh
		this.ywdy = this.paramObj.ywdy
		this.setTitle()
		//初始化宗地数据
		// zy_querybycjrdwmc_all('zd').then(res => {
		// 	console.log('初始化',res)
		// 	if(res && res.rows && res.rows.length>0){
		// 		this.zdxhItems = res.rows
		// 	}
		// })
	
		//初始化建设项目数据
		zy_querybycjrdwmc_all('jsxm').then(res => {
			if (res && res.rows && res.rows.length > 0) {
				for (let i in res.rows){
					res.rows[i].xh+=''
				}
				this.jsxmItems = res.rows
			}
		})
		//资源列表过来的  或者业务列表的详细过来
		if(this.paramObj.zxh || this.paramObj.ywbh){
			this.getZdAndYw()
		}else{
			this.checkIfEdit()
		}
		console.log(this.yw_obj)
	},
	watch: {
	},
	methods: {
		setTitle(){
			if ('xj_tx' == this.ywdy||'xj_sh' == this.ywdy) {
				this.$setAppBar("幢新建详情")
			} else if('zx_tx' == this.ywdy||'xs_sh' == this.ywdy){
				this.$setAppBar("幢注销详情")
			} else {
				this.$setAppBar("幢详情")
			}
		},
		//查询数据
		getZdAndYw(){
			let postData = {}
			if(this.paramObj.zxh){
				if(this.paramObj.type==='zyfk'){
					postData.zyxh = this.paramObj.zxh
					zy_queryFkxx("zh1",this.ywxh,postData).then(resp => {
						if(resp && resp.rows && resp.rows.length>0){
							for(let i=0;i<resp.rows.length;i++){
								resp.rows[i].sfydt+=''
                                //将幢的宗地不动产单元代码返回的28位截取为19位
                                if(resp.rows[i].zddjdydm && resp.rows[i].zddjdydm.length > 19){
                                    resp.rows[i].zddjdydm = resp.rows[i].zddjdydm.substring(0,19)
                                }
							}
							this.bussinfoItems = resp.rows
						}
						this.checkIfEdit()
					})
				}else{
					zy_query("zh1", { zxh: this.paramObj.zxh }).then(resp => {
						if(resp && resp.rows && resp.rows.length>0){
							for(let i=0;i<resp.rows.length;i++){
								resp.rows[i].sfydt+=''
                                //将幢的宗地不动产单元代码返回的28位截取为19位
                                if(resp.rows[i].zddjdydm && resp.rows[i].zddjdydm.length > 19){
                                    resp.rows[i].zddjdydm = resp.rows[i].zddjdydm.substring(0,19)
                                }
							}
							this.bussinfoItems = resp.rows
						}
						this.checkIfEdit()
					})
				}
			}else if(this.paramObj.ywbh){
				postData.ywbh = this.paramObj.ywbh
				zy_queryywdetail('zh1',postData).then(resp => {
					console.log('页面初始化数据',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.zh1 && resp.zh1.length>0){
						for(let i=0;i<resp.zh1.length;i++){
                            resp.zh1[i].sfydt+=''
                            //将幢的宗地不动产单元代码返回的28位截取为19位
                            if(resp.zh1[i].zddjdydm && resp.zh1[i].zddjdydm.length > 19){
                                resp.zh1[i].zddjdydm = resp.zh1[i].zddjdydm.substring(0,19)
                            }
                        }
						this.bussinfoItems = resp.zh1
					}
					this.checkIfEdit()
				})
			}
		},

		//校验是否编辑
		checkIfEdit(){
			Vue.prototype.if_entered_detail = true;
			if( this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
				if('xj_tx' == this.ywdy){
					this.is_success = false
					this.is_show_btn = true
				}else if('zx_tx' == this.ywdy){
					this.isAdd = false
				}
			}else if('zx_tx' == this.ywdy){//注销first
				this.is_btn_zx=true
				this.isAdd = false
			}else if('xj_tx' == this.ywdy && !this.paramObj.type){//新建first
				let obj = {}
				this.bussinfoItems.push(obj)
				this.is_success = false
				this.is_show_btn = true
			}else{
				this.isAdd = false
				this.is_success = true
				this.is_show_btn = false
				this.is_btn_zx = false
			}

		},
		//保存
		save() {
			//校验
			this.$refs.form.validate()
			if (this.valid) {
				// if(this.$ctt_zh1Check(this.bussinfoItems)){
					const postData = {
						ywxh: this.ywxh,
						ywbh: this.yw_obj.ywbh,
						zh1: this.bussinfoItems
					}
					zy_add('zh1',postData).then(resp => {
						console.log('保存返回值:',resp)
						if(resp){
							this.yw_obj = resp
							if(resp.zh1 && resp.zh1.length>0){
								for(let i=0;i<resp.zh1.length;i++){
									resp.zh1[i].sfydt+=''
                                    //将幢的宗地不动产单元代码返回的28位截取为19位
                                    if(resp.zh1[i].zddjdydm && resp.zh1[i].zddjdydm.length > 19){
                                        resp.zh1[i].zddjdydm = resp.zh1[i].zddjdydm.substring(0,19)
                                    }
								}
								this.bussinfoItems=resp.zh1
                                console.log(this.bussinfoItems)

							}
						}
						// this.$router.back();
						this.$message.success("操作成功")
					})
				// }
			} else {
				this.$scrollToError();
				this.$message.error('有必填项未填，请核对！010WDW');
			}
		},
		//注销
		cancel(){
			const postData = {
			   ywxh: this.ywxh,
			   ywbh: this.paramObj.ywbh,
			   zh1: this.bussinfoItems
			}
			console.log(postData)
			zyCancel('zh1',postData).then(resp => {
				this.yw_obj = resp
				this.is_btn_zx=false
				this.$router.back();
				this.$message.success("操作成功")
			})
		}
	}
};
</script>
<style>

</style>
