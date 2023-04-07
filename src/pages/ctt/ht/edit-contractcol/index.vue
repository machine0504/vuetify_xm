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
        <HtContent_cqclf  ref="childRules" v-if="collb=='cqclf'&&isyl=='false'" v-model="htnr" :ywbh='ywbh' :wdlb='wdlb' :paramData="paramData"/>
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
			srcollInput(){
				return this.$refs['childRules'].srcollInput()
			},
			//检验一次性付款合同金额
			checkYcxHtallje(){
				let data = {}
				data.ywbh = this.ywbh
				data.wdlb = this.wdlb
				data.htnr = { ...this.htnr }
				if(this.htnr.fkfs.ycsjz == "一次性付款"){
					//定金金额+一次性付款金额
					let alljg=(Number(this.htnr.dj.ycsjz=''?0:this.htnr.dj.ycsjz)*1000+Number(this.htnr.ycxfkje.ycsjz=''?0:this.htnr.ycxfkje.ycsjz)*1000)/1000;
					if(Number(alljg) != Number(this.htnr.cjjg.ycsjz=''?0:this.htnr.cjjg.ycsjz)){
						return false;
					}else{
						return true;
					}
				}else{
					return true;
				}
			},
			//检验合同金额
			checkHtallje(){
				let data = {}
				data.ywbh = this.ywbh
				data.wdlb = this.wdlb
				data.htnr = { ...this.htnr }
				if(this.htnr.fkfs.ycsjz == "贷款方式付款"){
					if(this.htnr.dkfs.ycsjz=='商业贷款' || this.htnr.dkfs.ycsjz=='公积金贷款' || this.htnr.dkfs.ycsjz=='公积金组合贷款'){
						//定金金额+首付款金额+贷款金额
						let alljg=(Number(this.htnr.dj.ycsjz=''?0:this.htnr.dj.ycsjz)*1000+Number(this.htnr.sfkje.ycsjz=''?0:this.htnr.sfkje.ycsjz)*1000+Number(this.htnr.dkje.ycsjz=''?0:this.htnr.dkje.ycsjz)*1000)/1000;
						if(Number(alljg) != Number(this.htnr.cjjg.ycsjz=''?0:this.htnr.cjjg.ycsjz)){
							return false;
						}else{
							return true;
						}
					}
				}else{
					return true;
				}
			},
			//检验公积金组合贷款金额
			checkGJJhtje(){
				let data = {}
				data.ywbh = this.ywbh
				data.wdlb = this.wdlb
				data.htnr = { ...this.htnr }
				if(this.htnr.fkfs.ycsjz == "贷款方式付款"){
					if(this.htnr.dkfs.ycsjz=='公积金组合贷款'){
						//定金金额+首付款金额+贷款金额
						let gjjjg=(Number(this.htnr.gjjdkje.ycsjz=''?0:this.htnr.gjjdkje.ycsjz)*1000+Number(this.htnr.sydkje.ycsjz=''?0:this.htnr.sydkje.ycsjz)*1000)/1000;
						if(Number(gjjjg) != Number(this.htnr.dkje.ycsjz=''?0:this.htnr.dkje.ycsjz)){
							return false;
						}else{
							return true;
						}
					}else{
						return true;
					}
				}else{
					return true;
				}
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
				console.info("00000")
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
				console.info("saveprintHt保存合同数据")
				let data = {}
				data.ywbh = this.ywbh
				data.wdlb = this.wdlb
				data.htnr = { ...this.htnr }
				if(this.collb=='cqclf'){
					if(data.htnr.dydjzxyd.ycsjz=='本合同签订后几日内'){
						data.htnr.dydjzxrq.ycsjz='本合同签订后'+data.htnr.dydjydsz1.ycsjz+'日内'
					}else if(data.htnr.dydjzxyd.ycsjz=='乙方按揭贷款审批通过之日起几日内'){
						data.htnr.dydjzxrq.ycsjz='乙方按揭贷款审批通过之日起'+data.htnr.dydjydsz2.ycsjz+'日内'
					}else if(data.htnr.dydjzxyd.ycsjz=='某年某月某日前'){
						data.htnr.dydjzxrq.ycsjz=data.htnr.dydjydsz3.ycsjz+'前'
					}else if(data.htnr.dydjzxyd.ycsjz=='其他'){
						data.htnr.dydjzxrq.ycsjz=data.htnr.dydjydsz4.ycsjz
					}
					
					if(data.htnr.hjqyyd.ycsjz=='房屋交付前'){
						data.htnr.hjqcrq.ycsjz='房屋交付前'
					}else if(data.htnr.hjqyyd.ycsjz=='房屋办理权属转移登记后几日内'){
						data.htnr.hjqcrq.ycsjz='房屋办理权属转移登记后'+data.htnr.hjqyydsz2.ycsjz+'日内'
					}else if(data.htnr.hjqyyd.ycsjz=='某年某月某日前'){
						data.htnr.hjqcrq.ycsjz=data.htnr.hjqyydsz3.ycsjz+'前'
					}else if(data.htnr.hjqyyd.ycsjz=='其他'){
						data.htnr.hjqcrq.ycsjz=data.htnr.hjqyydsz4.ycsjz
					}
					
					if(data.htnr.ycxfkyd.ycsjz=='某年某月某日前'){
						data.htnr.ycxsjtj.ycsjz=data.htnr.ycxfktjsz1.ycsjz+'前'
					}else if(data.htnr.ycxfkyd.ycsjz=='本合同签订后几日内'){
						data.htnr.ycxsjtj.ycsjz='本合同签订后'+data.htnr.ycxfktjsz2.ycsjz+'日内'
					}else if(data.htnr.ycxfkyd.ycsjz=='甲乙双方办理权属转移登记手续当日内（且取得权属转移登记受理通知单后）'){
						data.htnr.ycxsjtj.ycsjz='甲乙双方办理权属转移登记手续当日内（且取得权属转移登记受理通知单后）'
					}else if(data.htnr.ycxfkyd.ycsjz=='甲乙双方办理权属转移登记手续当日内（且乙方取得不动产权证后）'){
						data.htnr.ycxsjtj.ycsjz='甲乙双方办理权属转移登记手续当日内（且乙方取得不动产权证后）'
					}else if(data.htnr.ycxfkyd.ycsjz=='其他'){
						data.htnr.ycxsjtj.ycsjz=data.htnr.ycxfktjsz3.ycsjz
					}
					
					if(data.htnr.sfkfkyd.ycsjz != ""){
						if(data.htnr.sfkfkyd.ycsjz=='某年某月某日前'){
							data.htnr.sfksjtj.ycsjz=data.htnr.sfkfkydsz1.ycsjz+'前'
						}else if(data.htnr.sfkfkyd.ycsjz=='本合同签订后几日内'){
							data.htnr.sfksjtj.ycsjz='本合同签订后'+data.htnr.sfkfkydsz2.ycsjz+'日内'
						}else if(data.htnr.sfkfkyd.ycsjz=='甲乙双方办理权属转移登记手续当日内（且取得权属转移登记受理通知单后）'){
							data.htnr.sfksjtj.ycsjz='甲乙双方办理权属转移登记手续当日内（且取得权属转移登记受理通知单后）'
						}else if(data.htnr.sfkfkyd.ycsjz=='甲乙双方办理权属转移登记手续当日内（且乙方取得不动产权证后）'){
							data.htnr.sfksjtj.ycsjz='甲乙双方办理权属转移登记手续当日内（且乙方取得不动产权证后）'
						}else if(data.htnr.sfkfkyd.ycsjz=='其他'){
							data.htnr.sfksjtj.ycsjz=data.htnr.sfkfkydsz3.ycsjz
						}
					}
					
					if(this.htnr.ykfkyd.ycsjz != ""){
						if(this.htnr.ykfkyd.ycsjz=='某年某月某日前'){
							this.htnr.ykfkydtj.ycsjz=this.htnr.ykfkydsz1.ycsjz+'前'
						}else if(this.htnr.ykfkyd.ycsjz=='本合同签订后几日内'){
							this.htnr.ykfkydtj.ycsjz='本合同签订后'+this.htnr.ykfkydsz2.ycsjz+'日内'
						}else if(this.htnr.ykfkyd.ycsjz=='甲乙双方办理权属转移登记手续当日内（且取得权属转移登记受理通知单后）'){
							this.htnr.ykfkydtj.ycsjz='甲乙双方办理权属转移登记手续当日内（且取得权属转移登记受理通知单后）'
						}else if(this.htnr.ykfkyd.ycsjz=='甲乙双方办理权属转移登记手续当日内（且乙方取得不动产权证后）'){
							this.htnr.ykfkydtj.ycsjz='甲乙双方办理权属转移登记手续当日内（且乙方取得不动产权证后）'
						}else if(this.htnr.ykfkyd.ycsjz=='其他'){
							this.htnr.ykfkydtj.ycsjz=this.htnr.ykfkydsz3.ycsjz
						}
					}
					
					if(this.htnr.dkwpyd.ycsjz != ""){
						if(this.htnr.dkwpyd.ycsjz=='某年某月某日前'){
							this.htnr.dkwpydtj.ycsjz=this.htnr.dkwpydsz1.ycsjz+'前'
						}else if(this.htnr.dkwpyd.ycsjz=='甲乙双方办理权属转移登记前'){
							this.htnr.dkwpydtj.ycsjz='甲乙双方办理权属转移登记前'
						}else if(this.htnr.dkwpyd.ycsjz=='甲乙双方办理权属转移登记手续当日内（且取得权属转移登记受理通知单后）'){
							this.htnr.dkwpydtj.ycsjz='甲乙双方办理权属转移登记手续当日内（且取得权属转移登记受理通知单后）'
						}else if(this.htnr.dkwpyd.ycsjz=='甲乙双方办理权属转移登记手续当日内（且乙方取得不动产权证后）'){
							this.htnr.dkwpydtj.ycsjz='甲乙双方办理权属转移登记手续当日内（且乙方取得不动产权证后）'
						}else if(this.htnr.dkwpyd.ycsjz=='其他'){
							this.htnr.dkwpydtj.ycsjz=this.htnr.dkwpydsz2.ycsjz
						}
					}
					
					if(this.htnr.zydjblyd.ycsjz != ""){
						if(this.htnr.zydjblyd.ycsjz=='乙方贷款审批通过后几日内'){
							this.htnr.zydjrq.ycsjz='乙方贷款审批通过后'+this.htnr.zydjblydsz1.ycsjz+'日内'
						}else if(this.htnr.zydjblyd.ycsjz=='甲方抵押登记注销后几日内'){
							this.htnr.zydjrq.ycsjz='甲方抵押登记注销后'+this.htnr.zydjblydsz2.ycsjz+'日内'
						}else if(this.htnr.zydjblyd.ycsjz=='乙方贷款审批通过且甲方抵押登记注销后几日内'){
							this.htnr.zydjrq.ycsjz='乙方贷款审批通过且甲方抵押登记注销后'+this.htnr.zydjblydsz3.ycsjz+'日内'
						}else if(this.htnr.zydjblyd.ycsjz=='本合同签订后几日内'){
							this.htnr.zydjrq.ycsjz='本合同签订后'+this.htnr.zydjblydsz4.ycsjz+'日内'
						}else if(this.htnr.zydjblyd.ycsjz=='某年某月某日前'){
							this.htnr.zydjrq.ycsjz=this.htnr.zydjblydsz5.ycsjz+'前'
						}else if(this.htnr.zydjblyd.ycsjz=='其他'){
							this.htnr.zydjrq.ycsjz=this.htnr.zydjblydsz6.ycsjz
						}
					}
					
					if(this.htnr.fwjfyd.ycsjz != ""){
						if(this.htnr.fwjfyd.ycsjz=='甲方收齐房款后几天内'){
							this.htnr.fwjfrq.ycsjz='甲方收齐房款后'+this.htnr.fwjfydsz1.ycsjz+'天内'
						}else if(this.htnr.fwjfyd.ycsjz=='甲乙双方办理权属转移登记手续后几天内'){
							this.htnr.fwjfrq.ycsjz='甲乙双方办理权属转移登记手续后'+this.htnr.fwjfydsz2.ycsjz+'天内'
						}else if(this.htnr.fwjfyd.ycsjz=='某年某月某日前'){
							this.htnr.fwjfrq.ycsjz=this.htnr.fwjfydsz3.ycsjz+'前'
						}else if(this.htnr.fwjfyd.ycsjz=='其他'){
							this.htnr.fwjfrq.ycsjz=this.htnr.fwjfydsz4.ycsjz
						}
					}
					//房屋所占份额为空 不显示/
					if(this.htnr.szfwfeqt.ycsjz == ""){
						this.htnr.szfwfeqt.ycsjz = " "
					}
					
					if(this.htnr.dkfs.ycsjz != ""){
						if(this.htnr.dkfs.ycsjz=='商业贷款'){
							data.htnr.sydkje.ycsjz=this.htnr.dkje.ycsjz
						}else if(this.htnr.dkfs.ycsjz=='公积金贷款'){
							data.htnr.gjjdkje.ycsjz=this.htnr.dkje.ycsjz
						}
					}
				}
				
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
