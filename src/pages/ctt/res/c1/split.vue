<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<!-- 拆分前 -->
		<template>
			<div class="bit-title">
				<bit-title title="拆分前"></bit-title>
			</div>
			<v-card class="mb-6">
				<v-card-text>
					<bit-res-c1 :c1="bussinfo" :zxhItems="zh1Items"></bit-res-c1>
				</v-card-text>
			</v-card>
		</template>
		<!-- 拆分后 -->
		<template>
			<div class="bit-title">
				<bit-title title="拆分后">
					<template v-if="is_show_btn" slot="btn">
						<v-btn class="add-btn" depressed text color="primary" @click="addNew">
							<v-icon size="36">mdi-plus-circle</v-icon>
						</v-btn>
					</template>
				</bit-title>
			</div>
			<v-form ref="form" v-model="valid">
				<v-card class="mb-5 blue lighten-5" v-for="(c1Item,i) in newItems" :key="i">
					<v-btn v-if="is_show_btn" class="del-btn" depressed text color="error" @click="delItem(i)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
					<v-card-text>
						<bit-res-c1 :c1="c1Item" :ifEdit="is_show_btn" :zxhItems="zh1Items"></bit-res-c1>
					</v-card-text>
				</v-card>
			</v-form>
		</template>
		<!-- 按钮区 -->
		<v-col class="d-flex justify-space-around" cols="12">
			<v-btn v-if="is_show_btn" color="primary" @click="splitSave()">保存</v-btn>
			<!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
		</v-col>
	</div>
</template>

<script>
	import {zy_queryywdetail,zySplit,zy_querybycjrdwmc_all} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			is_show_btn: false,
			
			bussinfo: {}, //拆分前
			newItems: [], //拆分后
			valid: true, //form表单校验结果
			zh1Items: [],
			ywbh_yw:null,
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: null,
			yw_obj:{},
			ywdy:''
		}),
		created() {
			this.$getTop()
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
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
			
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type == 'zycf'){
				//vuex获取待拆分层信息
				if(this.paramObj.item.zrzh){
					this.bussinfo = this.paramObj.item
					//默认将原幢信息复制两份到拆分后的幢
					let newc1 = JSON.parse(JSON.stringify(this.bussinfo));
					newc1.ywbh = null;
					newc1.zrzh = null;
					this.newItems.push(newc1);
					let newc2 = JSON.parse(JSON.stringify(this.bussinfo));
					newc2.ywbh = null;
					newc2.zrzh = null;
					this.newItems.push(newc2);
				}else{
					this.$message.error("列表界面至拆分详情界面数据为空,请核实")
				}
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
					if(this.paramObj.ywbh){
						this.ywbh_yw = this.paramObj.ywbh
					}
					if(resp && resp.c1s && resp.c1s.length>0){
						let c1s = resp.c1s[0]
						if(c1s.oldc1 && c1s.oldc1.length>0){
							this.bussinfo=c1s.oldc1[0]
						}
						if(c1s.c1){
							this.newItems=c1s.c1
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if ('cf_tx' == this.ywdy) {//层拆分-填写
					this.is_show_btn = true;
				}
			},
			/**
			 * 添加
			 */
			addNew() {
				if (this.newItems.length >= 5) {
					this.$message.error("目前最多拆分为5个!", 2000);
				} else {
					let newc1 = JSON.parse(JSON.stringify(this.bussinfo));
					newc1.ywbh = null;
					newc1.zrzh = null;
					this.newItems.push(newc1);
					this.$message.success("添加成功！");
				}
			},
			/**删除
			 * @param {Object} i
			 */
			delItem(i) {
				this.newItems.splice(i, 1);
				this.$message.success("删除成功！");
			},
			checkIfhl(){
				for (let i=0;i<this.newItems.length;i++) {
					let obj = this.newItems[i]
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
				return true
			},
			/**
			 * 拆分
			 */
			splitSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(this.newItems.length < 2){
						this.$message.error("拆分后的层不应少于2个，请确认")
						return false
					}
					if(this.checkIfhl()){
						let pData = {
							ywxh: this.ywdl,
							ywbh:this.ywbh_yw,
							"c1s":[{
								"oldc1": [this.bussinfo],
								"c1": this.newItems
							}]
						}
						
						zySplit('c1', pData).then(resp => {
							console.log(resp)
							/* this.ywbh_yw=resp.ywbh
							this.newItems = resp.c1s[0].c1 */
							this.$router.back();
							this.$message.success("操作成功");
						}).catch((err) => {
							// this.$message.error(err);
						});
					}
				} else {
					this.$message.error("输入校验不合格!");
				}
			}
		}
	}
</script>
<style>
	.add-btn{
		min-width: initial !important;
		padding: 0 !important;
	}
	.del-btn{
		position: absolute;
		right: 7px;
		top: -1px;
		z-index: 1;
		min-width: initial !important;
		padding: 0 !important;
	}
</style>
