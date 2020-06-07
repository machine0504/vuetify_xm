<template>
	<v-container>
		<v-card class="blue" dark>
			<v-card-title class="headline">申请单位新建</v-card-title>
			<v-form>
				<v-container>
					<v-row>
						<v-col cols="12" sm="6">
							<v-select item-text="name" item-value="id" :items="select_xx" label="父级单位" outlined dense></v-select>
						</v-col>
						<v-col cols="12" sm="6">
							<v-select item-text="name" item-value="id" :items="select_xx" label="单位类别" outlined dense></v-select>
						</v-col>
						<v-col cols="12" sm="6">
							<v-text-field v-model="obj.DWQCH" :counter="50" label="单位全称" dense></v-text-field>
						</v-col>
						<v-col cols="12" sm="6">
							<v-select item-text="name" item-value="id" :items="select_xx" label="证件类别" outlined dense></v-select>
						</v-col>
						<v-col cols="12" sm="6">
							<v-text-field v-model="obj.ZJHM" :counter="50" label="证件号码" dense></v-text-field>
						</v-col>
						<v-col cols="12" sm="6">
							<v-select item-text="name" item-value="id" :items="select_xx" label="所属行业" outlined dense></v-select>
						</v-col>
						<v-col cols="12" sm="6">
							<v-text-field v-model="obj.FZJG" :counter="50" label="发证机关" dense></v-text-field>
						</v-col>
						<v-col cols="12" sm="6">
							<v-btn width="100%" color="light-blue lighten-1" dark @click="saveObj()">保存</v-btn>
						</v-col>
					</v-row>
				</v-container>
			</v-form>
		</v-card>
	</v-container>
</template>

<script>
	import {
		axiosRequest
	} from '../../../../common/request.js'
	export default {

		data: () => ({
			row: "radio-1",
			obj: {
				FJDWXH: 1,
				DWLB: "",
				DWQCH: "",
				ZJLB: 1,
				ZJHM: "",
				SSHY: 2,
				FZJG: "",
			},
			select_xx: [{
				id: 1,
				name: "选项1"
			}, {
				id: 2,
				name: "选项2"
			}]
		}),
		methods: {
			async saveObj() {
				console.log(this.$route.query);
				let paramData = this.obj;
				console.log(paramData);
				let response = axiosRequest("http://rap2.taobao.org:38080/app/mock/252769/login", "post", paramData);
				console.log(response);
				if (response.type === 'success') {
					console.log("p_showImg_data", response);
				}
			},
		},
	}
</script>
