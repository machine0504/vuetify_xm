<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<!-- 变更前 -->
		<template>
			<div class="bit-title">
				<bit-title title="变更前"></bit-title>
			</div>
			<v-card class="mb-6" v-for="(zhItem,i) in oldItems" :key="i">
				<v-card-text>
					<bit-res-zh1 :zh1="zhItem"></bit-res-zh1>
				</v-card-text>
			</v-card>
		</template>
		<!-- 变更后 -->
		<template>
			<div class="bit-title">
				<bit-title title="变更后"></bit-title>
			</div>
			<v-form ref="form" v-model="valid">
				<v-card class="mb-5 blue lighten-5" v-for="(zhItem,i) in newItems" :key="i">
					<v-card-text>
						<bit-res-zh1 :zh1="zhItem" :ifEdit="is_show_btn" :isChange="is_show_btn"></bit-res-zh1>
					</v-card-text>
				</v-card>
			</v-form>
		</template>
		<!-- 按钮区 -->
		<v-col class="d-flex justify-space-around" cols="12">
			<v-btn v-if="is_show_btn" x-large color="primary" @click="change()">保存</v-btn>
			<v-btn x-large color="primary" @click="$ctt_goBack($router)">返回</v-btn>
		</v-col>
	</div>
</template>

<script>
	import {
		zy_queryywdetail,
		zyChange,
		zy_querybycjrdwmc_all
	} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			is_show_btn: false,
			oldItems: [], //变更前
			newItems: [], //变更后
			valid: true, //form表单校验结果
			ywbh: null,
			ywxh: null, //步骤序号
			ywdl: null,
			paramObj: null,
			yw_obj: {},
			zdxhItems: [],
			ywdy: ''
		}),
		created() {
			this.$getTop()
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数', this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			this.ywdy = this.paramObj.ywdy
			//初始化宗地数据
			zy_querybycjrdwmc_all('zd').then(res => {
				if (res && res.rows && res.rows.length > 0) {
					this.zdxhItems = res.rows
				}
			})

			//资源列表过来的  或者业务列表的详细过来
				if (this.paramObj.item) {
					this.paramObj.item.sfydt+=''
					//vuex获取待变更层信息
					if (this.paramObj.item.zxh) {
						this.oldItems.push(this.paramObj.item)
						//默认将原层信息复制到变更后的幢
						let newObj = JSON.parse(JSON.stringify(this.paramObj.item))
						newObj.zxh = null
						newObj.ywbh = null;
						newObj.zslt = null;
						newObj.zyxt = null;
						this.newItems.push(newObj)
					} else {
						this.$message.error("列表界面至变更详情界面数据为空,请核实")
					}
					this.checkIfEdit()
				} else {
					this.getZdAndYw()
				}
		},
		watch: {},
		methods: {
			//查询数据
			getZdAndYw() {
				let postData = {}
				if (this.paramObj.ywbh) {
					postData.ywbh = this.paramObj.ywbh
				} else {
					this.$message.error("业务编号为空,不能进行查询")
					return false
				}
				zy_queryywdetail('zh1', postData).then(resp => {
					console.log('页面初始业务数据:', resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if (this.paramObj.ywbh) {
						this.ywbh = this.paramObj.ywbh
					}
					if (resp && resp.zh1s && resp.zh1s.length > 0) {
						let zh1s = resp.zh1s[0]
						if (zh1s.oldzh1) {
							for(let i=0;i<zh1s.oldzh1.length;i++){
								zh1s.oldzh1[i].sfydt+=''
							}
							this.oldItems = zh1s.oldzh1
						}
						if (zh1s.zh1) {
							for(let i=0;i<zh1s.zh1.length;i++){
								zh1s.zh1[i].sfydt+=''
							}
							this.newItems = zh1s.zh1
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit() {
				if ('bg_tx' == this.ywdy) {//幢变更-填写
					this.is_show_btn = true;
				}
			},
			/**
			 * 变更
			 */
			change() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					for (let i = 0; i < this.newItems.length; i++) {
						let dsmj = parseFloat(this.newItems[i].dsmj)
						let jzmj = parseFloat(this.newItems[i].jzmj)
						let dxmj = parseFloat(this.newItems[i].dxmj)
						let dsdxmj = parseFloat(parseFloat(this.newItems[i].dsmj) + parseFloat(this.newItems[i].dxmj)).toFixed(2)
						let dscs = parseInt(this.newItems[i].dscs)
						let zcs = parseInt(this.newItems[i].zcs)
						let dxcs = parseInt(this.newItems[i].dxcs)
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
					}
					const postData = {
						ywxh: this.ywdl,
						ywbh: this.yw_obj.ywbh,
						"zh1s": [{
							"oldzh1": this.oldItems,
							"zh1": this.newItems,
						}]
					}
					zyChange('zh1', postData).then(resp => {
						if (resp && resp.zh1s && resp.zh1s.length>0) {
							this.yw_obj = resp
							let zh1s = resp.zh1s[0]
							if(zh1s.zh1){
								this.newItems[0].zxh = resp.zh1s[0].zh1[0].zxh
							}
						}	
						// 	this.ywbh = resp.ywbh
						// 	this.newItems[0].zhdjdydm = resp.zh1s[0].zh1[0].zhdjdydm
						// 	this.newItems[0].zhbm = resp.zh1s[0].zh1[0].zhbm
						// 	this.newItems[0].zl = resp.zh1s[0].zh1[0].zl
						// this.$router.back();
						this.$message.success("操作成功");
					})
				} else {
					this.$message.error('输入校验不合格!')
				}
			},
		}
	}
</script>
<style>
</style>
