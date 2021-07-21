<template>
	<v-container fluid class="pt-0">
		<!-- 业务反馈-筛选 -->
		<template>
			<!-- <div class="bit-title">
				<bit-title title="筛选"></bit-title>
			</div>
			<v-col cols="12" class="py-2">
				<bit-input label="业务编号" v-model="ywbh" clearable></bit-input>
			</v-col>
			<v-col cols="12" class="py-2">
				<bit-input label="合同号" v-model="htbh" clearable></bit-input>
			</v-col>
			<v-col cols="12" class="py-2">
				<bit-input label="坐落" v-model="zl" placeholder="模糊查询" clearable></bit-input>
			</v-col>
			<v-card-actions class="d-flex justify-space-around">
				<v-btn color="primary" @click="resetFn">
					重置
				</v-btn>
				<v-btn color="primary" @click="doFresh">
					查询
				</v-btn>
			</v-card-actions> -->
			
			<div class="search-area" ref="searchRef">
				<div class="search-div">
					<div class="r" >
						<template>
							<bit-input class="search-input" v-model="searchData" auto-grow  placeholder="请输入..." clearable></bit-input>
						</template>
						<template>
							<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
								<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
								搜索
							</v-btn>
						</template>
					</div>
				</div>
			</div>
		</template>
		<!-- 业务反馈 -->
		<bit-title title="业务列表">
			<!-- <template slot="btn">
				<v-btn depressed text color="primary" @click="doFresh">
					<v-icon size="18">mdi-refresh</v-icon>
					<span style="line-height: 20px;">刷新</span>
				</v-btn>
			</template> -->
		</bit-title>
		<div>
			<v-card class="mb-6 orange lighten-5" v-for="(item,index) in yewuItems" :key="index">
				<v-card-text class="py-0">
					<v-row>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务名称" v-model="item.llywmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务状态" v-model="item.ztmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4" v-if="item.czz">
							<bit-input auto-grow label="操作者" v-model="item.czz" disabled></bit-input>
						</v-col>
						<!-- <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="权利人" v-model="item.qlr" disabled></bit-input>
						</v-col> -->
						<v-col v-if="(item.llywmc.indexOf('许可') == -1)" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="合同号" v-model="item.htbh" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="坐落" v-model="item.zl" disabled></bit-input>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<v-btn color="primary" @click="detail(item)">详细</v-btn>
					<v-btn color="primary" @click="$ctt_goYwrz($router,item)">进度</v-btn>
					<!-- <v-btn color="primary" @click="$ctt_goYwrz($router,item)">{{$CT.YWRZ}}</v-btn> -->
				</v-card-actions>
			</v-card>
			<!-- 加载更多区域 -->
			<bit-loadmore :more_status="more_status" @fatherFn="loadMore()" :list="yewuItems"></bit-loadmore>
		</div>
	</v-container>
</template>

<script>
	import validateRules from '@/common/validate-rules'
	import {
		yw_querylist,
	} from '@/apis/ctt-yw-pubyw.js'

	export default {
		data: () => ({
			ywbh: "",
			htbh: "",
			zl: "",
			llywmc:"",
			yewuItems: [],
			dialog: false,
			click_item: {}, //选中某行进行处理
			yjnr: "", //意见内容
			yjnrList: ["材料齐全，同意受理", "同意", "不同意"],
			valid: false,
			validateRules: {
				...validateRules
			},
			searchData:"",
			grInfo: {},
		}),
		created() {
			this.grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
			this.ywxh = this.$route.query.ywxh;
			this.doFresh();
			//this.searchFn();
		},
		computed: {

		},
		methods: {
			//重置
			resetFn() {
				this.ywbh = "";
				this.htbh = "";
				this.zl = "";
			},

			/**
			 * 业务查询列表
			 */
			doFresh() {
				//console.log("当前状态：",this.zt)
				this.loadMore(true);
			},
			loadMore(ifRefresh) {
				let postData = {
					query: {
						ywbh: this.ywbh,
						zl: this.zl,
						htbh: this.htbh
					}
				};
				this.p_loadMore(this, "yewuItems", "/v1/business/getAllywforall/page", postData, ifRefresh, null)
			},
			//搜索
			async searchFn(){
				let postData = {
				    query: this.searchData,
					xtmc: "交易",
					currPageNo : 1,
					pageSize : 20
				};
				this.p_loadMore(this, "yewuItems", "/bms/search/pageSearch", postData,  null)
			},
			// 详情
			detail(item) {
				this.$ctt_dbdhl_forBack(this, "zt", "zt");
				if (item.llywmc.indexOf("预售许可") > -1) {
					this.$bit.router.push('/detailYuShou', {
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				} else if(item.llywmc.indexOf("现售许可") > -1){
					this.$bit.router.push('/detailXianShou', {
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				}else if(item.llywmc.indexOf("资金监管节点核定") > -1){
					this.$bit.router.push('/zjjg_audit', {
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				}else if(item.llywmc.indexOf("资金监管协议备案") > -1){
					this.$bit.router.push('/zjjg_create', {
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				}else if(item.llywmc.indexOf("资金监管付款") > -1){
					this.$bit.router.push('/zjjg_pay', {
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				}else {
					this.$bit.router.push('/detail', {
						ywxh: item.ywxh,
						ywbh: item.ywbh
					})
				}
			},

			//业务进度
			goYwjd(item) {
				this.$ctt_dbdhl_forBack(this, "zt", "zt");
				this.$bit.router.push('/ctt/yw/pubyw/process', {
					ywxh: this.ywxh,
					ywbh: item.ywbh
				})
			},
		}
	}
</script>

<style>

</style>
