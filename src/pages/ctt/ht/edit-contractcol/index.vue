<template>
	<div>
		<v-btn @click="saveHt" fixed fab top bottom right dark style="margin-top:100px;margin-right:-50px;" class="btn_fab_r_3"
		 color="primary" v-if="canedit=='true'&&isyl=='false'&& collb=='zjjgmzxy'">
			保存
		</v-btn>

		<v-btn v-if="isyl=='false' && collb !='xtcns' && collb !='zjjgmzxy'" @click="printHt" fixed fab top bottom right dark style="margin-top:100px;margin-right:-50px;" class="btn_fab_r_2"
		 color="green">
			合同
		</v-btn>
		
		<v-btn v-if="isyl=='false' && collb !='xtcns' && collb !='zjjgmzxy'" @click="printHt" fixed fab top bottom right dark style="margin-top:100px;margin-right:-50px;" class="btn_fab_r_2"
		 color="green">
			预览
		</v-btn>
		
		<v-btn v-if="isyl=='false' && collb=='xtcns'" @click="printHt" fixed fab top bottom right dark style="margin-top:100px;margin-right:-50px;" class="btn_fab_r_2"
		 color="green">
			承诺书
		</v-btn>
		
		<v-btn v-if="isyl=='false' && collb=='zjjgmzxy'" @click="printHt" fixed fab top bottom right dark style="margin-top:100px;margin-right:-50px;" class="btn_fab_r_2"
		 color="green">
			声明
		</v-btn>

		<v-btn v-if="isyl=='true'" @click="fanhuiHt" fixed fab top bottom right dark style="margin-top:100px;margin-right:-50px;" class="btn_fab_r_2"
			   color="indigo">
			返回
		</v-btn>
        <HtContent_cqclf  ref="childRules" v-if="collb=='cqclf'&&isyl=='false'" v-model="htnr" :paramData="paramData"/>
		<HtContent_cqfwzksms  ref="childRules" v-if="collb=='cqfwzksms'&&isyl=='false'" v-model="htnr" :paramData="paramData"/>
		<HtContent_lygclf ref="childRules" v-if="collb=='lygclf'&&isyl=='false'" v-model="htnr" />
		<HtContent_ycclf ref="childRules" v-if="collb=='ycclf'&&isyl=='false'" v-model="htnr" :paramData="paramData" />
		<HtContent_yaclf ref="childRules" v-if="collb=='yaclf'&&isyl=='false'" v-model="htnr" :paramData="paramData" />
		<HtContent_xtcns ref="childRules" v-if="collb=='xtcns'&&isyl=='false'" v-model="htnr" :paramData="paramData" />
		<HtContent_zjjgmzxy ref="childRules" v-if="collb=='zjjgmzxy'&&isyl=='false'" v-model="htnr" :paramData="paramData" />
        <HtContent_spfjgxy ref="childRules" v-if="collb=='spfjgxy'&&isyl=='false'" v-model="htnr" :paramData="paramData" />

		<template v-if="isyl=='true'">
			<htwh  ref="childRules" :isComponent="true" :urlStr="htyllj"></htwh>
		</template>

	</div>
</template>

<script>
	import {
		htnr_lygclf,
		htnr_ycclf,
		htnr_yaclf,
		htnr_cqclf,
		htnr_cqfwzksms,
		htnr_xtcns,
		htnr_zjjgmzxy,
		htnr_spfjgxy
	} from './htcolCfg'
	import HtContent_lygclf from './HtContent_lygclf'
	import HtContent_ycclf from './HtContent_ycclf'
	import HtContent_cqclf from './HtContent_cqclf'
	import HtContent_cqfwzksms from './HtContent_cqfwzksms'
	import HtContent_yaclf from './HtContent_yaclf'
	import HtContent_xtcns from './HtContent_xtcns'
	import HtContent_zjjgmzxy from './HtContent_zjjgmzxy'
	import HtContent_spfjgxy from './HtContent_spfjgxy'
	import {
		queryContractColByYwbh,
		saveContractColData,
		SAVE_SUCCESS_MSG,
	} from '../../../../apis/ctt-ht'
	import htwh from '@/pages/ctt/ht/edit-contract';

	import { updateExportYb } from '@/pages/ctt/ht/edit-contract/update-contract-behind';

	export default {
		name: "editContractCol",
		props: {
			isComponent: {
				type: Boolean,
				default: false
			},
			urlStr: {
				type: String,
				default: ''
			},
			paramData: {
				type: Object,
				efault: null
			}
		},
		components: {
			HtContent_lygclf,
			HtContent_ycclf,
			HtContent_yaclf,
			HtContent_cqclf,
			HtContent_cqfwzksms,
			HtContent_xtcns,
			HtContent_zjjgmzxy,
			HtContent_spfjgxy,
			htwh
		},
		data() {
			return {
				//业务Json数据
				htnr: {},
				ywbh: '',
				wdlb: '',
				collb: '',
				canbasedata: 'false',
				canedit: 'false',
				isyl:'false',
				htyllj:''
			}
		},
		computed: {},
		methods: {
			validate() {
				return this.$refs['childRules'].validate()
			},
			async saveHtNolog() {
				let data = {}
				data.ywbh = this.ywbh
				data.wdlb = this.wdlb
				data.htnr = { ...this.htnr }
				//发送请求
				await saveContractColData(data).then((res) => {
					//保存成功后操作
				})
			},
			saveHt() {
				let data = {}
				data.ywbh = this.ywbh
				data.wdlb = this.wdlb
				data.htnr = { ...this.htnr }
				//发送请求
				saveContractColData(data).then((res) => {
					//保存成功后操作
					this.$message.success(SAVE_SUCCESS_MSG+" 006ZX")
				})
			},
			printHt() {
				//console.info("00000")
				if (this.canedit == "true") {
					let data = {}
					data.ywbh = this.ywbh
					data.wdlb = this.wdlb
					data.htnr = { ...this.htnr }
					//发送请求
					saveContractColData(data).then((res) => {
						this.isyl="true"
					})
				} else {
					this.isyl="true"
				}
                //console.info("111111")
			},
			saveprintHt() {
				let data = {}
				data.ywbh = this.ywbh
				data.wdlb = this.wdlb
				data.htnr = { ...this.htnr }
				//发送请求
				saveContractColData(data).then((res) => {
					this.isyl="true"
				})
			    //console.info("111111")
			},
			fanhuiHt() {
				this.isyl="false"
				//console.info("22222")
			}
		},
		watch: {

		},
		created() {
			//以组件形式调用
			if (this.isComponent) {
				let urlObj = this.$bit.transformUrlToObj(this.urlStr)
				this.ywbh = urlObj.ywbh;
				this.wdlb = urlObj.wdlb;
				this.collb = urlObj.collb;
				this.canbasedata = urlObj.canbasedata;
				this.canedit = urlObj.canedit
			} else {
				//路由获取参数信息
				this.ywbh = this.$route.query.ywbh
				this.wdlb = this.$route.query.wdlb
				this.collb = this.$route.query.collb;
				this.canbasedata = this.$route.query.canbasedata;
				this.canedit = this.$route.query.canedit
			}
			if (this.ywbh) {
				if (this.wdlb) {
					if (this.collb) {
						if (this.collb == "lygclf") {
							this.htnr=JSON.parse(JSON.stringify(htnr_lygclf));
						} else if (this.collb == "ycclf"){
							this.htnr = JSON.parse(JSON.stringify(htnr_ycclf));
						} else if(this.collb == "cqclf"){
							this.htnr = JSON.parse(JSON.stringify(htnr_cqclf));
						} else if(this.collb == "cqfwzksms"){
							this.htnr = JSON.parse(JSON.stringify(htnr_cqfwzksms));
						} else if(this.collb == "yaclf"){
							this.htnr = JSON.parse(JSON.stringify(htnr_yaclf));
						} else if(this.collb == "xtcns"){
							this.htnr = JSON.parse(JSON.stringify(htnr_xtcns));
						} else if(this.collb == "zjjgmzxy"){
							this.htnr = JSON.parse(JSON.stringify(htnr_zjjgmzxy));
						} else if(this.collb == "spfjgxy"){
							this.htnr = JSON.parse(JSON.stringify(htnr_spfjgxy));
						}
						else {
							this.$message.error('collb参数错误'+" 006ZX")
						}

                        this.htyllj = `/ctt/ht/editContract?wdlb=${this.wdlb}&ywbh=${this.ywbh}&canedit=false&canbasedata=${this.canbasedata}&canyl=false`;
                        console.log(this.htyllj)
                        let data = {
							ywbh: this.ywbh,
							wdlb: this.wdlb
						}
						queryContractColByYwbh(data).then((res) => {
							if (res.htnr) {
								this.htnr = res.htnr
								if (this.collb == "ycclf"){
									if(!this.htnr.sfkrq){
										this.htnr.sfkrq={ycsjmc:'首付款日期',ycsjz:''}
									}
									if(!this.htnr.sfkje){
										this.htnr.sfkje={ycsjmc:'首付款金额',ycsjz:''}
									}
									if(!this.htnr.dkje){
										this.htnr.dkje={ycsjmc:'贷款金额',ycsjz:''}
									}
									if(!this.htnr.dkfs){
										this.htnr.dkfs={ycsjmc:'贷款方式',ycsjz:' '}
									}
								}
							} else {
								if (this.canedit == "true") {
									let data = {}
									data.ywbh = this.ywbh
									data.wdlb = this.wdlb
									data.htnr = { ...this.htnr }
									//发送请求
									saveContractColData(data).then((res) => {
										updateExportYb(this.ywbh,'justht')
									})
								}
							}
						})


					} else {
						this.$message.error('未获取到 collb的值'+" 006ZX")
					}
				} else {
					this.$message.error('未获取到 wdlb的值'+" 006ZX")
				}
			} else {
				this.$message.error('未获取到 ywbh的值'+" 006ZX")
			}
		}
	}
</script>

<style>

</style>
