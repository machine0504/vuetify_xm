<template>
    <div class="page-my-houses  pa-4">
			<template>
				<div class="btn-div">
					<v-btn class="search-btn" large color="primary" to="/user/entry"><v-icon size="20" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-home-edit</v-icon>录入房屋</v-btn>
				</div>
			</template>
			<template>
				<div class="my-houses-list mt-4 mt-md-8 mt-lg-10">
					<v-data-table
						class="bit-table"
						:headers="headers"
						:items="listData"
						item-key="listitem"
						:page="+currPageNo"
						:items-per-page="+pageSize"
						mobile-breakpoint="960"
						hide-default-footer
						fixed-header
					>
					<!-- 未获取到或匹配到数据 start -->
					<template v-slot:no-data>
						<bit-empty tip="未获取到数据"></bit-empty>
					</template>
					<template v-slot:no-results>
						<bit-empty tip="未匹配到数据"></bit-empty>
					</template>
					<!-- 未获取到或匹配到数据 end -->
					</v-data-table>
				</div>
			</template>
		</div>
</template>
<script>
export default {
    components:{},
	data(){
	    return{
				currPageNo: 1, //当前页
				pageSize: 10000, //每页显示多少
				pageTotal: 0, //总页数
				total: 0, //总数
				headers: [],
				listData: [],
	    }
	},
	mounted() {
		
	},
	methods:{
		//获取房屋信息
		getHousesListFn(){
			this.headers = [
				{ text: '创建时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'cjsj' },
				{ text: '业务编号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywbh' },
				{ text: '业务名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sjywmc' },
				{ text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zl' },
				{ text: '当前步骤', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'hdmc' },
				{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '25%', value: 'btns' }
			];
		}
	}
	
}
</script>
<style lang="scss" scoped>
    .btn-div{
			display: flex;
			justify-content: flex-end;
			align-items: center;
		}
</style>
