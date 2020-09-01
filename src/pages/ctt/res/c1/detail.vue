<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<div v-if="!paramObj.zrzh">
			<bit-hd :data="yw_obj"></bit-hd>
		</div>
		<!-- 层信息 -->
		<template>
			<div class="bit-title"><bit-title title="层信息"></bit-title></div>
            <v-form ref="form" v-model="valid">
            	<v-card class="mb-5 blue lighten-5" v-for="(bussinfo,i) in bussinfoItems" :key="i">
            		<v-card-text>
						<bit-res-c1 :c1="bussinfo"  :ifEdit="is_show_btn" :isAdd="isAdd" :zxhItems="zh1Items"></bit-res-c1>
            		</v-card-text>
            	</v-card>
            </v-form>
		</template>	
		<!-- 按钮区 -->
		<v-col  class="d-flex justify-space-around" cols="12">
			<v-btn v-if="is_show_btn" color="primary" @click="save()">
				保存
			</v-btn>
			<v-btn v-if="is_btn_zx" color="primary" @click="cancel()">
				注销
			</v-btn>
			<!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
		</v-col>	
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
} from '@/apis/ctt-yw/zy.js'
	
export default {
	data() {
		return {
			isAdd: false,
			//form表单校验结果
			valid: true,
			is_show_btn: false,
			is_btn_zx: false,
			ywxh: null,//步骤序号
			paramObj: null,
			yw_obj:{},
			bussinfoItems: [],
			zh1Items:[],
			ywdy:''
		}
	},
	created() {
		this.$getTop()
		this.paramObj = this.$bit.router.get(this)
		console.log('列表至详细的参数',this.paramObj)
		this.ywxh = this.paramObj.ywxh
		this.ywdy = this.paramObj.ywdy
		//初始化幢数据
		zy_querybycjrdwmc_all('zh1').then(res => {
			if(res && res.rows && res.rows.length>0){
				let itemList = res.rows
				for (let i in itemList){
					itemList[i].zxh+=''
				}
				this.zh1Items = itemList
			}
		})
		this.setTitle()
		//资源列表过来的  或者业务列表的详细过来
		if(this.paramObj.zrzh || this.paramObj.ywbh){
			this.getZdAndYw()
		}else{
			this.checkIfEdit()
		}
	},
	methods: {
		//设置标题
		setTitle(){
			if(this.paramObj.type && this.paramObj.type == 'zyxx'){
				this.$setAppBar("幢下层详情")
			}else if('xj_tx' == this.ywdy||'xj_sh' == this.ywdy){
				this.$setAppBar("幢下层新建详情")
			}else if ('zx_tx' == this.ywdy||'xs_sh' == this.ywdy) {
				this.$setAppBar("幢下层注销详情")
			}else{
				this.$setAppBar("幢下层详情")
			}
		},
		//查询数据
		getZdAndYw(){
			let postData = {}
			if(this.paramObj.zrzh){
				if(this.paramObj.type==='zyfk'){
					postData.zyxh = this.paramObj.zrzh
					zy_queryFkxx("c1",this.ywxh,postData).then(resp => {
						if(resp && resp.rows && resp.rows.length>0){
							this.bussinfoItems = resp.rows
						}
						this.checkIfEdit()
					})
				}else{
					zy_query("c1", {
						zrzh: this.paramObj.zrzh
					}).then(resp => {
						if(resp && resp.rows && resp.rows.length>0){
							this.bussinfoItems = resp.rows
						}
						this.checkIfEdit()
					})
				}
			}else if(this.paramObj.ywbh){
				postData.ywbh = this.paramObj.ywbh
				zy_queryywdetail('c1',postData).then(resp => {
					console.log('页面初始化数据',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.c1 && resp.c1.length>0){
						this.bussinfoItems = resp.c1
					}
					this.checkIfEdit()
				})
			}
		},
		//校验是否编辑
		checkIfEdit(){
			Vue.prototype.if_entered_detail = true;
			if('xj_tx' == this.ywdy && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){
				this.is_show_btn=true
				this.isAdd = true
			}else if('zx_tx' == this.ywdy && this.paramObj.type && this.paramObj.type == 'zyzx'){//注销first
				this.is_btn_zx=true
			}else if('xj_tx' == this.ywdy && this.paramObj.type && this.paramObj.type == 'zyxj'){//新建first
				let obj = {}
				this.bussinfoItems.push(obj)
				this.is_show_btn = true
				this.isAdd = true
			}else{
				this.is_show_btn = false
				this.is_btn_zx = false
			}
		},
		//保存
		save() {
			//校验
			this.$refs.form.validate()
			if (this.valid) {
				for (let i=0;i<this.bussinfoItems.length;i++) {
					let obj = this.bussinfoItems[i]
					let _zrqsc = parseInt(obj.zrqsc)
					let _zrzzc = parseInt(obj.zrzzc)
					let current_dscs = 0
					let current_dxcs = 0
					for(let i in this.zh1Items){
						let zh=this.zh1Items[i]
						if(obj.ch==zh.zxh){
							current_dscs=zh.dscs
							current_dxcs=zh.dxcs
							break
						}
					}
					if(_zrqsc>_zrzzc){
						this.$message.error('序号'+(i+1)+'的层自然起始层('+_zrqsc+')不能大于自然终止层('+_zrzzc+')，请确认!')
						return false
					}else if(_zrzzc>current_dscs){
						this.$message.error('序号'+(i+1)+'的层自然终止层('+_zrzzc+')不能大于当前幢的地上层数('+current_dscs+')，请确认!')
						return false
					}else if(_zrqsc < 0 && (Math.abs(_zrqsc) > current_dxcs)){
						this.$message.error('序号'+(i+1)+'的层自然起始层('+_zrqsc+')不能在当前幢地下层数('+current_dxcs+')之下，请确认!')
						return false
					}
				}
			   const postData = {
				   ywxh: this.ywxh,
				   ywbh: this.yw_obj.ywbh,
				   c1: this.bussinfoItems
			   }
			   zy_add('c1',postData).then(resp => {
				    console.log('保存返回值:',resp)
					/* if(resp){
						if(resp.c1 && resp.c1.length>0){
							this.bussinfoItems=[]
							this.bussinfoItems = resp.c1
						}
					} */
					this.$router.back();
					this.$message.success("操作成功")
			   })
			} else {
			    this.$message.error('输入校验不合格!')
			}
		},
		//注销
		cancel(){
			const postData = {
			   ywxh: this.ywxh,
			   ywbh: this.yw_obj.ywbh,
			   c1: this.bussinfoItems
			}
			console.log(postData)
			zyCancel('c1',postData).then(resp => {
				this.$router.back();
				this.$message.success("操作成功")
			})
		},
	}
};
</script>
<style>
    
</style>
