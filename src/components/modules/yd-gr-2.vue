<template>
	<!-- 人 -->
	<div class="modules-div" v-if="isshow">
		<v-card flat>
			<div class="bit-title" v-if="title">
				<bit-title :title="title"></bit-title>
			</div>
			<template v-if="qlData.length == 0">
				<div class="modules-content"></div>
			</template>
			<template v-if="qlData.length > 0">
				<div class="modules-content" v-for="(ql, index) in qlData" :key="'index1_' + index">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3 pt-1">
							<!-- 个人 -->
							<template v-if="ql.zjlb!='统一社会信用代码'">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled  auto-grow label="角色"  value="所有权人"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="个人全称" v-model="ql.grqch"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="证件号码" v-model="ql.zjhm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="手机号码" v-model="ql.lxdh"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="微信号" v-model="ql.wxno"></bit-input>
									</v-col>
								</v-row>
							</template>
							<!-- 单位 -->
							<template v-if="ql.zjlb=='统一社会信用代码'">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled  auto-grow label="角色"  value="所有权人"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="单位全称" v-model="ql.grqch"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="信用代码" v-model="ql.zjhm"></bit-input>
									</v-col>
									<template v-if="ql.dlr">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled auto-grow label="代理人全称" v-model="ql.dlr[0].grqch"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled auto-grow label="证件号码" v-model="ql.dlr[0].zjhm"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled auto-grow label="手机号码" v-model="ql.dlr[0].lxdh"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled auto-grow label="微信号" v-model="ql.dlr[0].wxno"></bit-input>
										</v-col>
									</template>
								</v-row>
							</template>
						</v-card-text>
					</v-card>
				</div>
			</template>
		</v-card>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
	name: 'yd-gr',
	props: {
		config: {
			type: Object,
			default: () => {
				return {};
			}
		},
		data: {
			type: Object,
			default: () => {
				return {};
			}
		},
		title: {
			type: String,
			default: ''
		},
		jtinfo: {
			type: Number,
			default: 1
		},
		editAble:{
			type:Boolean,
			default:true
		},
		canAddQlr:{
			type:Boolean,
			default:true
		},
		canDelQlr:{
			type:Boolean,
			default:true
		}
	},
	components: {
		//myHome: () => import('../../components/myhome/index'),
		//myCn: () => import('../../components/modules/cn')
	},
	data() {
		return {
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			formRules,
			qlData: {},
			isshow: false
		};
	},
	async created() {
		//从ql获取人 只显示当前操作的权利类别的人 并去重 因为一个人可以有多条权利 如抵押权人 商业贷款/公积金贷款 如果是单位自动添加代理人
		if(this.config.hdczqllb.indexOf('所有权')!=1){
			this.qlData = this.data.syq;
		}else if(this.config.hdczqllb=='抵押权'){
			this.qlData = this.data.dyq;
		}else if(this.config.hdczqllb=='用益权'){
			this.qlData = this.data.yyq;
		}else if(this.config.hdczqllb=='限制权'){
			this.qlData = this.data.xzq;
		}
		
		if(this.grInfo.dwinfo){
			this.qlData.forEach(val=>{
				if(val.zjlb=='统一社会信用代码'&&val.grqch==this.grInfo.dwinfo.dwqch){
					if(!val.dlr){
						val.dlr = [this.grInfo];
					}
				}
			})
		}
		console.log('组件获取的数据:',this.qlData);
		this.isshow = true;
	},
	methods: {
		
	}
};
</script>
<style lang="scss" scoped>
.modules-content {
	margin: 8px auto;
	position: relative;
}
.zj-title {
	padding: 0 10px;
	color: #999;
}
.add-btn {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
}
.del-btn {
	position: absolute;
	right: 9px;
	top: 2px;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
</style>
