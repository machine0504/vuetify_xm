<template>
	<!-- <div class="page-detail pa-3"> -->
	<v-container fluid class="pt-0">
		<!-- 户信息 -->
		<template>
			<div class="bit-title">
				<bit-title title="户信息"></bit-title>
			</div>
			<v-card class="mb-5 blue lighten-5" v-for="(bussinfo,i) in bussinfoItems" :key="i">
				<v-card-text>
					<bit-res-h :h="bussinfo" class_in="pa-0 px-2" :ifEdit="is_btn_add" :isFristSave="isFristSave" :zxhItems="zh1"></bit-res-h>
				</v-card-text>
			</v-card>
		</template>
		<div>
			<div class="bit-title">
				<bit-title title="业务历史信息"></bit-title>
			</div>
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
							<bit-input auto-grow label="业务步骤" v-model="item.bzmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务状态" v-model="item.ztmc" disabled></bit-input>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<v-btn large color="primary" @click="detail(item)">详细</v-btn>
					<!-- <v-btn large color="primary" @click="goYwjd(item)">进度</v-btn> -->
				</v-card-actions>
			</v-card>
			<v-card v-if="yewuItems.length == 0">
				<bit-empty :tip="$CT.LIST_SIZE_0_MSG_YEWU"></bit-empty>
			</v-card>
		</div>
	</v-container>
	<!-- </div> -->
</template>

<script>
	import {
		zy_query,
		zy_querybycjrdwmc_all,
		zy_queryAllywByHxh,
		zy_queryFkxx
	} from '@/apis/ctt-yw/zy.js'

	export default {

		data: () => ({
			isFristSave: false, 
			is_btn_add: false,
			//form表单校验结果
			bussinfoItems: [],
			yewuItems: [],
			zh1: [],
			paramObj: null,
		}),
		created() {
			this.$getTop()
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数', this.paramObj)
			//初始化幢数据
			zy_querybycjrdwmc_all('zh1').then(res => {
				if (res && res.rows && res.rows.length > 0) {
					this.zh1 = res.rows
				}
			})
			//资源列表过来的
			if (this.paramObj.hxh) {
				this.getHAndYw()
			}

		},
		computed: {
		},

		methods: {
			//查询数据
			getHAndYw() {
				let postData = {
					hxh: this.paramObj.hxh
				}
				zy_queryFkxx("h",'', postData).then(resp => {
					if (resp && resp.rows && resp.rows.length > 0) {
						this.bussinfoItems = resp.rows
					}
				})
				zy_queryAllywByHxh(postData).then(resp => {
					if (resp && resp.rows && resp.rows.length > 0) {
						this.yewuItems = resp.rows
					}
				})
			},
			// 详情
			detail(item) {
				let _llywmc = item.llywmc
				if(item.xtmc === '公共'){
					if(_llywmc.indexOf("期转现") > -1){
						this.$bit.router.push('/ctt/res/qzx/qzxDetail', {
							ywbh:item.ywbh,
							ifEdit: false
						}, true)
					}else if(_llywmc.indexOf("户合并") > -1){
						this.$bit.router.push('/ctt/res/h/merge',{
							ywbh:item.ywbh,
						},true)
					}else if(_llywmc.indexOf("户拆分") > -1){
						this.$bit.router.push('/ctt/res/h/split',{
							ywbh:item.ywbh,
						},true)
					}else if(_llywmc.indexOf("户变更") > -1){
						this.$bit.router.push('/ctt/res/h/change',{
							ywbh:item.ywbh,
						},true)
					}else{
						this.$bit.router.push('/ctt/res/h/yw/detail',{
							ywbh:item.ywbh,
						},true)
					}
				}else{
					if (_llywmc.indexOf("许可") > -1) {
						this.$bit.router.push('/detailYuShou', {
							ywxh: item.ywxh,
							ywbh: item.ywbh
						})
					} else {
						this.$bit.router.push('/detail', {
							ywxh: item.ywxh,
							ywbh: item.ywbh
						})
					}
				}
				
			},
			//业务进度
			goYwjd(item) {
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
