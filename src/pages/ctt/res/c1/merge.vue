<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<!-- 合并前 -->
		<template>
			<div class="bit-title">
				<bit-title title="合并前"></bit-title>
			</div>
			<v-card class="mb-6" v-for="(c1Item,i) in oldItems" :key="i">
				<v-card-text>
					<bit-res-c1 class_in="pa-0 px-2" :c1="c1Item" :zxhItems="zh1Items"></bit-res-c1>
				</v-card-text>
			</v-card>
		</template>
		<!-- 合并后 -->
		<template>
			<div class="bit-title">
				<bit-title title="合并后"></bit-title>
			</div>
			<v-form ref="form" v-model="valid">
				<v-card class="mb-5 blue lighten-5">
					<v-card-text>
						<bit-res-c1 class_in="pa-0 px-2" :c1="bussinfo" :ifEdit="is_show_btn" :zxhItems="zh1Items"></bit-res-c1>
					</v-card-text>
				</v-card>
			</v-form>
		</template>
		<!-- 按钮区 -->
		<v-col v-if="is_show_btn" class="d-flex justify-space-around" cols="12">
			<v-btn x-large color="primary" @click="mergeSave()">
				保存
			</v-btn>
		</v-col>
	</div>
</template>

<script>
	import { zy_queryywdetail,zyMerge,zy_querybycjrdwmc_all } from '@/apis/ctt-yw/zy.js'
	
	export default {
		data: () => ({
			is_show_btn: false,
			bussinfo: {}, //合并后
			oldItems: [], //合并前
			valid: true, //form表单校验结果
			zh1Items:[],
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: null,
			yw_obj:{},
		}),
		computed: {
		},
		created() {
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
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
			
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type == 'zyhb'){
				//vuex获取待合并层信息
				this.oldItems = this.$store.state.CTTYw.zy.origins
				let lsList = this.oldItems
				//默认将第一个待合并户信息复制到合并后的户
				this.bussinfo = JSON.parse(JSON.stringify(lsList[0]))
				this.bussinfo.ywbh = null;
				this.bussinfo.zrzh = null;
				this.checkIfEdit()
			}else{
				this.getZdAndYw()
			}
		},
		watch: {

		},
		methods: {
			//查询数据
			getZdAndYw(){
				let postData = {}
				if(this.paramObj.ywbh){
					postData.ywbh = this.paramObj.ywbh
				}else{
					this.$message.error("业务编号为空,不能进行查询")
				}
				zy_queryywdetail('c1',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.c1s && resp.c1s.length>0){
						let c1s = resp.c1s[0]
						if(c1s.oldc1){
							this.oldItems=c1s.oldc1
						}
						if(c1s.c1){
							this.bussinfo=c1s.c1[0]
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 8003){
						this.is_show_btn = true
					}
				}else if(this.paramObj.type == 'zyhb'){//新建first
					this.is_show_btn = true
				}else{
					this.is_show_btn = false
				}
			},
			checkIfhl(){
				let obj = this.bussinfo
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
					this.$message.error('合并层后的自然起始层('+_zrqsc+')不能大于自然终止层('+_zrzzc+')，请确认!')
					return false
				}else if(_zrzzc>current_dscs){
					this.$message.error('合并层后的自然终止层('+_zrzzc+')不能大于当前幢的地上层数('+current_dscs+')，请确认!')
					return false
				}else if(_zrqsc < 0 && (Math.abs(_zrqsc) > current_dxcs)){
					this.$message.error('合并层后的自然起始层('+_zrqsc+')不能在当前幢地下层数('+current_dxcs+')之下，请确认!')
					return false
				}else{
					return true
				}
			},
			/**
			 * 合并
			 */
			mergeSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(this.checkIfhl()){
						let pData = {
							ywxh: this.ywdl,
							ywbh:this.yw_obj.ywbh,
							"c1s":[{
								"oldc1": this.oldItems,
								"c1": [this.bussinfo]
							}]
						}
						zyMerge('c1', pData).then(resp => {
							this.$router.back();
							this.$message.success("合并成功");
						})
					}
				} else {
					this.$message.error("输入校验不合格!");
				}
			}
		},
	}
</script>
<style>
</style>
