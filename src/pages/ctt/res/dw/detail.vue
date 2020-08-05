<template>
	<v-container fluid>
		<!-- <v-card v-if="yewuItems.length == 0"> -->
		<v-card v-if="isShowEmpty">
			<bit-empty :tip="$CT.LIST_SIZE_0_MSG_YEWU"></bit-empty>
		</v-card>

		<template v-if="isShowZyxx">
			<!-- 业务基本信息 -->
			<bit-hd :data="yewuMap"></bit-hd>
				
			<div class="bit-title">
				<bit-title title="单位注销信息"></bit-title>
			</div>
			<v-card class="mb-6 blue lighten-5">
				<v-card-text class="py-0">
					<v-form ref="form_change" v-model="valid_change">
						<bit-res-dw2 :dw="newItems[0]" class_in="pa-0 px-2" :ifEdit="false"></bit-res-dw2>
					</v-form>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<!-- 控制填写阶段可以进行注销 -->
					<v-btn v-show="is_btn_zx" x-large color="primary" @click="cancel()">注销</v-btn>
					<v-btn v-if="yewuMap.hdwzh != '首活动' && yewuMap.ywbh !=null" x-large color="primary" @click="huitui(yewuMap)">回退</v-btn>
					<v-btn v-if="yewuMap.zt == 0" x-large color="primary" @click="tijiao(yewuMap)">{{yewuMap.hdwzh != '尾活动'?'提交':'办结'}}</v-btn>
				</v-card-actions>
			</v-card>
		</template>
	</v-container>
</template>

<script>
	import baseUrl from '@/common/baseurl.js';
	import {
		zy_add,
		zyCancel,
		zy_query,
		zyyw_querylistBydwmc,
		zy_queryywdetail
	} from '@/apis/ctt-yw/zy.js'
	import validateRules from '@/common/validate-rules';
	export default {
		data: () => ({
			yewuItems: [],
			oldItems: [], //变更前
			newItems: [], //变更后
			headers: null,
			ywdl: null,
			ywxh: null, //业务序号
			yewuMap: {},
			is_btn_zx: false,
			validateRules: {
				...validateRules
			},
			isShowZyxx:true,
			isShowEmpty:false,
			valid_change: false,
			bussinfoItems: [{
				lx:[{
					lxs:"",
					lxshi:"",
					lxqx:"",
				}]
			}],
		}),
		created() {
			this.ywdl = this.$route.query.ywdl;
			this.ywxh = this.$route.query.ywxh;
			this.dwxh = this.$route.query.dwxh;
			this.doFresh();
		},
		computed: {},

		methods: {
			//界面刷新
			doFresh() {
				this.yewuMap = {};
				this.oldItems = []; //变更前
				this.newItems = [];
				if (this.ywdl == 6523 && this.ywxh == 7653) {
					this.$setAppBar("单位注销-填写")
				} else if (this.ywdl == 6523 && this.ywxh == 7658) {
					this.$setAppBar("单位注销-审核")
				} else {
					this.$setAppBar("单位信息");
				}
				this.yewuFresh();
			},
			//业务待处理列表
			yewuFresh() {
				zyyw_querylistBydwmc(this.ywxh, 'dw', 1, 999, {//填写
					zt: 0,
					zylx: "dw"
				}).then(resp => {
					this.yewuItems = resp.rows;
					//依据进行中的数量来判断，怎么组装展示变更前、变更后数据
					if (resp.rows && resp.rows.length == 0) { //没有进行中的变更业务
						zy_query('dw', {
							dwxh: this.dwxh,
						}).then(resp => {
							let obj = resp.rows[0];
							console.log("查询单个单位", obj);
							if(obj == undefined){
								this.isShowEmpty=true
								this.isShowZyxx=false
							}
							if (obj && obj != undefined) {
								this.is_btn_zx=true
								let newObj = JSON.parse(JSON.stringify(obj))
								this.newItems.push(newObj)
							}
			
						})
					} else { //通过业务查询出来，变更前，变更后数据
						let postData = {}
						postData.ywbh = resp.rows[0].ywbh
						zy_queryywdetail('dw', postData).then(resp => {
							console.log('通过业务查询出来:', resp)
							//获取数据并校验数据
							this.yewuMap = resp
							if (resp && resp.dw && resp.dw.length > 0) {
								if (resp.dw[0]) {
									if (!resp.dw[0].lx || resp.dw[0].lx.length < 1) {
										resp.dw[0].lx = [{}]
									}
									this.newItems = resp.dw
								}
							}
						})
					}
				})
			},
			//提交
			tijiao(item) {
				this.$ctt_workflow_submit(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.isShowEmpty=true
					this.isShowZyxx=false
					//this.doFresh();
				})
			},
			//回退
			huitui(item) {
				this.$ctt_workflow_back(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.isShowEmpty=true
					this.isShowZyxx=false
					//this.doFresh();
				})
			},

			//注销
			cancel(){
				let dwList = []
				dwList.push(this.newItems)
				console.log('注销数据:', this.newItems)
				//this.dw.lx = [this.lx];
				const postData = {
				   ywxh: this.ywxh,
				   ywbh: this.ywbh_yw,
				   dw: this.newItems
				}
				console.log(postData)
				zyCancel('dw',postData).then(resp => {
					//this.ywbh_yw = resp.ywbh
					this.is_btn_zx=false
					this.$message.success("操作成功")
					this.doFresh();
				}).catch((err) => {
					//this.$message.error(err)
				})
			},

		}
	}
</script>
<style>
	.fab2 {
		bottom: calc(72px + 16px) !important;
	}
</style>
