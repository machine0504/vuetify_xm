<template>
	<v-container fluid>
		<template>
			<div class="bit-title">
				<bit-title title="行政区划筛选"></bit-title>
			</div>
			<v-col cols="12" class="py-2">
				<v-autocomplete label="省名称" v-model="obj.sh1mc" :items="$ctt_computed_s(this.ssq)" 
				@change="s()" item-text="dickey" item-value="dicvalue" clearable></v-autocomplete>
			</v-col>
			<v-col cols="12" class="py-2">
				<v-autocomplete label="市名称" v-model="obj.sh2mc" :items="$ctt_computed_sh(this.ssq)" :readonly="ifReadonly_sh"
				@change="s()" item-text="dickey" item-value="dicvalue" clearable></v-autocomplete>
			</v-col>
			<v-col cols="12" class="py-2">
				<v-autocomplete label="区县名称" v-model="obj.qxmc" :items="$ctt_computed_qx(this.ssq)" :readonly="ifReadonly_qx"
				@change="s()"  item-text="dickey" item-value="dicvalue" clearable></v-autocomplete>
			</v-col>
			<v-card-actions class="d-flex justify-space-around">
				<v-btn x-large color="primary" @click="submit">
					查询
				</v-btn>
			</v-card-actions>
			<div class="bit-title">
				<bit-title title="行政区划列表"></bit-title>
			</div>
			<div>
				<v-card class="mb-6 blue lighten-5" v-for="(item,index) in ziyuanItems" :key="index">
					<v-card-text class="py-0">
						<v-row>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="省名称" v-model="item.sh1mc" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="市名称" v-model="item.sh2mc" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="区县名称" v-model="item.qxmc" disabled></bit-input>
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
			ifReadonly_sh:false,
			ifReadonly_qx:false,
			sh1mc:null,
			sh2mc:null,
			qxmc:null,
			ywxh: null,
			obj: {},
			ssq: {},
			ziyuanItems: [],
		}),
		created() {
			this.$getTop()
			this.setTitle();
			this.ziyuanFresh();
		},
		computed: {},
		methods: {
			submit () {
				this.ziyuanFresh();
			},
			//AppBar
			setTitle(){
				this.$setAppBar("行政区划反馈")
			},
			s(){
				console.log('省市区县',this.ssq)
				/* if(this.ssq.s != null){
					this.ifReadonly_sh=false
				}
				if(this.ssq.sh){
					this.ifReadonly_qx=false
				} */
				this.ssq.s = this.obj.sh1mc
				this.ssq.sh = this.obj.sh2mc
				this.ssq.qx = this.obj.qxmc
			},
			getDickey(dicvalue){
				for (let item of this.$selectList.sshqx) {
					if (dicvalue == item.dicvalue) {
						return item.dickey
					}
				}
			},
			//可操作的资源列表
			ziyuanFresh() {
				let postData = {
					sh1dm: this.ssq.s,
					sh2dm: this.ssq.sh,
					qxdm: this.ssq.qx,
				}
				zy_query('xzqh', postData).then(resp => {
					this.ziyuanItems = resp.rows
				})
			},
			zyDetail(_item) {
				this.$bit.router.push('/ctt/res/xzqhfk/detail', {
					xzqhxh: _item.xzqhxh,
				}, true)
			},
		}
	}
</script>

<style>
</style>

