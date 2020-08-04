<template>
    <div class="page-my-houses  pa-4">
			<!-- 查询 -->
			<template>
				<div class="search-div">
					<div class="l">
						<bit-input class="search-input qc" label="全称" v-model="keyword.grqch"></bit-input>
						<bit-input class="search-input zjhm" label="证件号码" v-model="keyword.zjhm"></bit-input>
						<bit-input class="search-input cqzh" label="产权证号"  v-model="keyword.djywzmzsh"></bit-input>
					</div>
					<div class="r">
						<bit-input class="search-input zl" label="坐落" v-model="keyword.zl"></bit-input>
						<v-btn class="search-btn ml-2" large color="primary" @click="searchFn"><v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-magnify</v-icon>搜索</v-btn>
						<v-btn class="search-btn ml-2" large color="primary" to="/user/entry"><v-icon size="20" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-home-edit</v-icon>录入房屋</v-btn>
					</div>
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
				keyword:{},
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
		},
		//搜索
		searchFn(){
			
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
		@media screen and (min-width: 960px) {
			.search-div{
				width: 100%;
				display: flex;
				justify-content: space-between;
				align-items: center;
				flex-wrap: nowrap;
				flex-direction: column;
				.l{
					width: 100%;
					display: flex;
					justify-content: flex-start;
					align-items: center;
					flex-wrap: nowrap;
					padding: 0 8px;
					.search-input{
						flex: 2;
						margin-right:10px;
						&.type{
							flex: 1;
						}
					}
				}
				.r{
					width: 100%;
					display: flex;
					justify-content: space-between;
					align-items: center;
					flex-wrap: nowrap;
					padding: 0 8px;
					margin-bottom: 10px;
					.search-input{
						flex: 2;
						margin-right:20px;
					}
				}
			}
		}
		@media screen and (max-width: 959px) {
			.search-div{
				.r{
					text-align: right;
				}
			}
		}
</style>
