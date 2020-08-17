<template>
	<div class="page-detail pa-3">
		<template>
			<div class="bit-title"><bit-title title="行政区划信息"></bit-title></div>
			<v-form ref="form" v-model="valid">
				<v-card class="mb-5 blue lighten-5" v-for="(obj,i) in bussinfoItems" :key="i">
					<v-card-text>
						<v-row>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input outlined label="行政区划序号" v-model="obj.xzqhxh" disabled></bit-input>
							</v-col>
							<!-- <v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="省登记单元代码" v-model="obj.sh1djdydm" disabled></bit-input>
							</v-col> -->
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="省代码" v-model="obj.sh1dm" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4"> 
								<bit-input label="省名称" v-model="obj.sh1mc" disabled></bit-input>
							</v-col>
							<!-- <v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="省面积" v-model="obj.sh1mj" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="省图元序号" v-model="obj.sh1tyxh" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="省图元代码" v-model="obj.sh1tybm" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="市登记单元代码" v-model="obj.sh2djdydm" disabled></bit-input>
							</v-col> -->
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="市代码" v-model="obj.sh2dm" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="市名称" v-model="obj.sh2mc" disabled></bit-input>
							</v-col>
							<!-- <v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="市面积" v-model="obj.sh2mj" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="市图元序号" v-model="obj.sh2tyxh" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="市图元代码" v-model="obj.sh2tybm" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="区县登记单元代码" v-model="obj.qxdjdydm" disabled></bit-input>
							</v-col> -->
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="区县代码" v-model="obj.qxdm" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="区县名称" v-model="obj.qxmc" disabled></bit-input>
							</v-col>
							<!-- <v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="区县面积" v-model="obj.qxmj" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="区县图元序号" v-model="obj.qxtyxh" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="区县图元代码" v-model="obj.qxtybm" disabled></bit-input>
							</v-col> -->
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="乡镇/街道代码" v-model="obj.jdxzdm" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="乡镇/街道名称" v-model="obj.jdxzmc" disabled></bit-input>
							</v-col>
							<!-- <v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="乡镇/街道面积" v-model="obj.jdxzmj" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="乡镇/街道图元序号" v-model="obj.jdxztyxh" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="乡镇/街道图元代码" v-model="obj.jdxztybm" disabled></bit-input>
							</v-col> -->
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="街坊/村代码" v-model="obj.jfcdm" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="街坊/村名称" v-model="obj.jfcmc" disabled></bit-input>
							</v-col>
							<!-- <v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="街坊/村面积" v-model="obj.jfcmj" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="街坊/村图元序号" v-model="obj.jfctyxh" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="街坊/村图元代码" v-model="obj.jfctybm" disabled></bit-input>
							</v-col> -->
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="说明" v-model="obj.shm" auto-grow disabled></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
				</v-card>
			</v-form>
		</template>
	</div>
</template>

<script>
	import Vue from 'vue';
	import {
		zy_change,
		zy_cancel,
		zy_querybycjr,
		zy_query
	} from '@/apis/ctt-yw/zy.js';

	export default {
		data: () => ({
			//form表单校验结果
			valid: true,
			paramObj: null,
			bussinfoItems: []
		}),
		created() {
			this.paramObj = this.$bit.router.get(this)
            this.getZydata();
		},
		computed: {
		},

		methods: {
			//查询数据
			getZydata(){
				let postData = {}
				if(this.paramObj.xzqhxh){
					postData.xzqhxh = this.paramObj.xzqhxh
					zy_query('xzqh',postData).then(resp => {
						if(resp && resp.rows && resp.rows.length>0){
							this.bussinfoItems = resp.rows
						}
					})	
				}
			},
		},
	}
</script>
<style>
</style>
