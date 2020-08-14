<template>
	<v-container fluid>
		
		<!-- 可操作的资源列表(新建、注销、变更、拆分、合并) -->
		<template>
			<div class="bit-title">
				<bit-title title="幢筛选"></bit-title>
			</div>
			<v-col cols="12" class="py-2">
				<bit-input label="项目名称" v-model="xmmc" placeholder="请输入项目全称" clearable></bit-input>
			</v-col>
			<v-col cols="12" class="py-2">
				<bit-input label="坐落" v-model="zl" placeholder="支持模糊查询" clearable></bit-input>
			</v-col>
			<v-card-actions class="d-flex justify-space-around">
				<v-btn x-large color="primary" @click="submit">
					查询
				</v-btn>
			</v-card-actions>
			<div class="bit-title">
				<bit-title title="幢列表"></bit-title>
			</div>
			<div>
				<v-card class="mb-6 blue lighten-5" v-for="(item,index) in ziyuanItems" :key="index">
					<v-card-text class="py-0">
						<v-row>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="项目名称" v-model="item.xmmc" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="建筑物状态" v-model="item.qxfmc" disabled></bit-input>
							</v-col>
							<!-- <v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="总层数" v-model="item.zcs" disabled></bit-input>
							</v-col> -->
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="坐落" v-model="item.zl" disabled></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
					<v-card-actions class="d-flex justify-space-around">
						<v-btn x-large color="primary" @click="zyDetail(item)">
							详情
						</v-btn>
					</v-card-actions>
				</v-card>
				<v-card v-if="ziyuanItems.length == 0">
					<bit-empty :tip="$CT.LIST_SIZE_0_MSG_RES"></bit-empty>
				</v-card>
			</div>
		</template>
	</v-container>
</template>

<script>
	import Vue from 'vue';
	import {
		zy_query,
		zy_querybycjrdwmc_all,
		zyyw_querylistBydwmc,
	} from '@/apis/ctt-yw/zy.js'
	
	export default {
		data: () => ({
			xmmc:null,
			zl:null,
			ywdl: null,
			ywxh: null,
			ziyuanItems: [],
		}),
		created() {
			this.$getTop()
			this.ywdl = this.$route.query.ywdl;
			this.ywxh = this.$route.query.ywxh;
			this.setTitle();
            this.grInfo=JSON.parse(this.$bit.storage.getItem('_userinfo'));
			console.log('获取当前登陆者角色',this.grInfo)
			this.ziyuanFresh();

		},
		computed: {},
		methods: {
			submit () {
				this.ziyuanFresh();
			},
			//AppBar
			setTitle(){
				this.$setAppBar("幢反馈")
			},
			//可操作的资源列表
			ziyuanFresh() {
				let postData = {
					jzhwzht: this.jzhwzht,
					zl: this.zl,
					xmmc: this.xmmc,
					zxh: this.zxh,
				}
				if (this.grInfo.dqdwlb == '开发企业') { //开发企业
					this.$http.post("businesszy/zh1/querybysyqr", {"query":{"issfyx":"1","xmmc":this.xmmc,"zl": this.zl}})
					.then(res => {
						this.ziyuanItems = res.rows
					})
				}else if (this.grInfo.dqdwlb == "住建/房管" || this.grInfo.dqdwlb == "资规局") {
					zy_query('zh1', postData).then(resp => {
						this.ziyuanItems = resp.rows
					})
				}else{ 
					zy_querybycjrdwmc_all('zh1', postData).then(resp => {
						this.ziyuanItems = resp.rows
					})
				}
			},
			zyDetail(_item) {
				this.$bit.router.push('/ctt/res/zh1/detail', {
					type: 'zyxx',
					ywxh: this.ywxh,
					zxh: _item.zxh,
				}, true)
			},
		}
	}
</script>

<style>
</style>

