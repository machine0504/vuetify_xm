<template>
	<div class="page-detail pa-3">
		<template>
			<div class="bit-title"><bit-title title="文档信息"></bit-title></div>
			<v-form ref="form" v-model="valid">
				<v-card class="mb-5 blue lighten-5" >
					<v-card-text>
						<bit-res-word :obj="wordObj" :ifEdit="isAdd" :isAdd="isAdd"></bit-res-word>
					</v-card-text>
				</v-card>
			</v-form>
		</template>
		<!-- 按钮区 -->
		<v-col class="d-flex justify-space-around" cols="12">
			<v-btn x-large color="primary" @click="save()">
				保存
			</v-btn>
		</v-col>
	</div>
</template>
<script>
	import Vue from 'vue'
import {
	zy_add,
	zyCancel,
	zy_query,
	zy_queryywdetail,
	zy_queryFkxx
} from '@/apis/ctt-yw/zy.js'
export default {
	data() {
		return {
			isAdd:false,//是否新建
			//form表单校验结果
			valid: true,
			is_show_btn: false,
			ywxh: null,
			paramObj: null,
			yw_obj:{},
			wordObj:{},
			bussinfoItems: []
		}
	},
	created() {
		this.isAdd = true;
	},
	methods: {
		save() {
			this.$http.post('/dictionary/all').then(res => {
				
			})
		}
	}
};
</script>
<style>

</style>
