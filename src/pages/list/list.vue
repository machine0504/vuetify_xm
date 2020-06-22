<template>
	<div class="page-list pa-3">
		<!-- 历史记录 -->
		<v-data-table class="bit-table" mobile-breakpoint="960" :headers="headers" :items="desserts">
			<template v-slot:item.btns="{ item }">
				<v-btn class="ml-1" color="error" @click="editItem(item)">删除</v-btn>
				<v-btn class="ml-1" color="primary" @click="editItem(item)">流程进度</v-btn>
				<v-btn class="ml-1" color="primary" @click="deleteItem(item)">详情</v-btn>
			</template>

			<template v-slot:no-data>
				<span>暂时没有数据</span>
			</template>
		</v-data-table>
	</div>
</template>
<script>
export default {
	name: 'list',
	components: {},
	data() {
		return {
			headers: [
				{ text: '业务编号', align: 'center', sortable: false, class:'bit-table-header', value: 'ywbh' },
				{ text: '业务名称', align: 'center', sortable: false, class:'bit-table-header', value: 'ywmc' },
				{ text: '坐落', align: 'center', sortable: false, class:'bit-table-header', value: 'zl' },
				{ text: '状态', align: 'center', sortable: false, class:'bit-table-header', value: 'zt' },
				{ text: '操作', align: 'center', sortable: false, class:'bit-table-header', value: 'btns' }
			],
			desserts: [
				{
					ywbh:'2020062200001',
					ywmc:'存量房转移登记（含抵押）',
					zl:'安徽省铜陵市义安区伯爵世家酒店1101号房间',
					zt:'待发起人分享二维码给买受人'
				},
				{
					ywbh:'2020062200001',
					ywmc:'存量房转移登记（含抵押）',
					zl:'安徽省铜陵市义安区伯爵世家酒店1101号房间',
					zt:'待发起人分享二维码给买受人'
				}
			]
		};
	},
	methods: {
		editItem(item) {
			console.log(item)
		},
		deleteItem(item) {
			console.log(item)
		},
		ss(item){
			console.log(item)
		}
	}
};
</script>
<style lang="scss" scoped></style>
