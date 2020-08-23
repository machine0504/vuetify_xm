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
					<bit-res-zh1 :zh1="bussinfo"></bit-res-zh1>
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
				<v-card class="mb-5 blue lighten-5" v-for="(zhItem,i) in newItems" :key="i">
					<v-btn v-if="is_show_btn" class="del-btn" depressed text color="error" @click="delItem(i)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
					<v-card-text>
						<bit-res-zh1 :zh1="zhItem" :ifEdit="is_show_btn"></bit-res-zh1>
					</v-card-text>
				</v-card>
			</v-form>
		</template>
		<!-- 按钮区 -->
		<v-col class="d-flex justify-space-around" cols="12">
			<v-btn v-if="is_show_btn" x-large color="primary" @click="splitSave()">保存</v-btn>
			<v-btn x-large color="primary" @click="$ctt_goBack($router)">返回</v-btn>
		</v-col>
	</div>
</template>

<script>
	import {
		zy_queryywdetail,zySplit,zy_querybycjrdwmc_all
	} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			paramObj:{},
			is_show_btn:false,
			yw_obj:{},
			bussinfo: {}, //拆分前
			newItems: [], //拆分后
			valid: true, //form表单校验结果
			zdxhItems: [],
			ywdy:''
		}),
		created() {
			this.$getTop()
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			this.ywdy = this.paramObj.ywdy
			//初始化宗地数据
			zy_querybycjrdwmc_all('zd').then(res => {
				if(res && res.rows && res.rows.length>0){
					this.zdxhItems = res.rows
				}
			})
			
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.item){
				//获取待变更信息
				if(this.paramObj.item.zxh){
					this.bussinfo=this.paramObj.item
					this.bussinfo.sfydt+=''
					//默认将原资源信息复制到拆分后
					let newZh1 = JSON.parse(JSON.stringify(this.bussinfo));
					newZh1.ywbh = null;
					newZh1.zxh = null;
					newZh1.zhdjdydm = null;
					newZh1.zhbm = null;
					newZh1.zl = null;
					newZh1.zslt = null;
					newZh1.zyxt = null;
					this.newItems.push(newZh1);
					let newZh2 = JSON.parse(JSON.stringify(this.bussinfo));
					newZh2.ywbh = null;
					newZh2.zxh = null;
					newZh2.zhdjdydm = null;
					newZh2.zhbm = null;
					newZh2.zl = null;
					newZh2.zslt = null;
					newZh2.zyxt = null;
					this.newItems.push(newZh2);
				}else{
					this.$message.error("列表界面至变更详情界面数据为空,请核实")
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
					return false
				}
				zy_queryywdetail('zh1',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.zh1s && resp.zh1s.length>0){
						let zh1s = resp.zh1s[0]
						if(zh1s.oldzh1){
							for(let i=0;i<zh1s.oldzh1.length;i++){
								zh1s.oldzh1[i].sfydt+=''
							}
							this.bussinfo=zh1s.oldzh1[0]
						}
						if(zh1s.zh1){
							for(let i=0;i<zh1s.zh1.length;i++){
								zh1s.zh1[i].sfydt+=''
							}
							this.newItems=zh1s.zh1
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if ('cf_tx' == this.ywdy) {//幢拆分-填写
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
					let newZh1 = JSON.parse(JSON.stringify(this.bussinfo));
					newZh1.ywbh = null;
					newZh1.zxh = null;
					newZh1.zhdjdydm = null;
					newZh1.zhbm = null;
					newZh1.zl = null;
					newZh1.zslt = null;
					newZh1.zyxt = null;
					this.newItems.push(newZh1);
				}
			},
			/**删除
			 * @param {Object} i
			 */
			delItem(i) {
				this.newItems.splice(i, 1);
			},
			/**
			 * 拆分
			 */
			splitSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(this.newItems.length < 2){
						this.$message.error("拆分后的幢不应少于2个，请确认")
						return false
					}
					
					for (let i = 0; i < this.newItems.length; i++) {
						let dsmj = parseFloat(this.newItems[i].dsmj)
						let jzmj = parseFloat(this.newItems[i].jzmj)
						let dxmj = parseFloat(this.newItems[i].dxmj)
						let dsdxmj = parseFloat(parseFloat(this.newItems[i].dsmj) + parseFloat(this.newItems[i].dxmj)).toFixed(2)
						let dscs = parseInt(this.newItems[i].dscs)
						let zcs = parseInt(this.newItems[i].zcs)
						let dxcs = parseInt(this.newItems[i].dxcs)
						if (dsmj > jzmj) {
							this.$message.error('序号' + (i + 1) + '的幢的地上面积大于建筑面积，不合理，请确认!')
							return false
						} else if (dxmj > jzmj) {
							this.$message.error('序号' + (i + 1) + '的幢的地下面积大于建筑面积，不合理，请确认!')
							return false
						} else if (jzmj != dsdxmj) {
							this.$message.error('序号' + (i + 1) + '的幢的建筑面积不等于地上面积加地下面积，不合理，请确认!')
							return false
						}
						if (dscs > zcs) {
							this.$message.error('序号' + (i + 1) + '的幢的地上层数大于总层数，不合理，请确认!')
							return false
						} else if (dxcs > zcs) {
							this.$message.error('序号' + (i + 1) + '的幢的地下层数大于总层数，不合理，请确认!')
							return false
						} else if (zcs != (dscs + dxcs)) {
							this.$message.error('序号' + (i + 1) + '的幢的总层数不等于地上层数加地下层数，不合理，请确认!')
							return false
						}
					}
					let postData = {
						ywxh: this.ywdl,
						ywbh:this.yw_obj.ywbh,
						"zh1s":[{
							"oldzh1": [this.bussinfo],
							"zh1": this.newItems
						}]
					}
					zySplit("zh1", postData).then(resp => {
						this.yw_obj = resp
						this.newItems = resp.zh1s[0].zh1
						for(let i=0;i<this.newItems.length;i++){
							this.newItems[i].sfydt+=''
						}
						// this.$router.back();
						this.$message.success(this.$CT.OPER_SUCCESS);
					})
				} else {
					this.$message.error("输入校验不合格!");
				}
			},
		},
	}
</script>
<style>
	.add-btn{
		min-width: initial !important;
		padding: 0 !important;
	}
	.del-btn{
		position: absolute;
		right: 5px;
		top: 2px;
		z-index: 1;
		min-width: initial !important;
		padding: 0 !important;
	}
</style>
