<template>
	<div class="page-list pa-4" v-if="!isLoad">
		<template>
			<div class="result-div mt-4 mt-md-8 mt-lg-10">
				<v-data-table class="bit-table" :headers="headers" :items="listData" item-key="listitem" 
				:mobile-breakpoint="959"
				hide-default-footer
				fixed-header
				disable-pagination
				disable-filtering
				disable-sort>
					<template v-slot:item.btns="{ item }">

						<!-- 业务办理 房 -->
						<template>
							<v-btn class="ml-1 l0" v-if="item.hdmc == '申请'" color="primary" @click="goDetailFn(item)">
								详情
								<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
							</v-btn>
						</template>
						<!-- 历史记录 单位/个人 -->
						<template>
							<v-btn class="ml-1 l0" color="primary" @click="goProcessFn(item)">
								进度
								<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
							</v-btn>
							<v-btn class="ml-1 l0" v-if="item.hdmc != '申请'&&item.zt!=1" color="primary" @click="goApplyFn(item)">
								审核
								<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
							</v-btn>
							<v-btn class="ml-1 l0" v-if="item.hdmc != '申请'&&item.zt==1" color="primary" @click="goApplyFn(item)">
								查看
								<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
							</v-btn>
						</template>
					</template>

					<!-- 未获取到或匹配到数据 start -->
					<template v-slot:no-data>
						<bit-empty tip=""></bit-empty>
					</template>
					<template v-slot:no-results>
						<bit-empty tip=""></bit-empty>
					</template>
				</v-data-table>

			</div>
		</template>
	</div>
</template>

<script>
	 import api from'@/apis/api-wfq.js'
	export default {
		data() {
			return {
				ywdy: null,
				ywxh: '',
				isLoad: true,
				keyword: {},
				currPageNo: 1, //当前页
				pageSize: 10000, //每页显示多少
				pageTotal: 0, //总页数
				total: 0, //总数
				headers: [],
				listData: []
			}
		},
		async mounted() {
			this.init();
			},
		methods: {
			async init() {
				window.scrollTo(0, 0);
				this.isLoad = true;
				this.listData = [];
				this.getGridData();
			},
			goDetailFn(item){
				let path ='xtsxsp';
				console.log(path)
				if(path){
					this.$bit.router.push(path,{ywxh:item.ywxh,ywbh:item.ywbh});
				}
			},
			goApplyFn(item){
				let path ='xtsxsp';
				console.log(path)
				if(path){
					this.$bit.router.push(path,{ywxh:item.ywxh,ywbh:item.ywbh});
				}
			},
			//流程进度
			goProcessFn(item) {
				this.$bit.router.push('/ctt/yw/pubyw/process', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				
			},
			//获取历史记录（单位/个人）
			async getGridData() {
				
					this.$bit.session.setItem('_keyword', JSON.stringify(this.keyword));
					let gridData = gridData = {
					};
					await api.getxtsxlist(gridData).then(async res => {
						console.log(res);
						this.listData=res;
						if (res.length > 0) {
							this.headers = [{
									text: '创建时间',
									align: 'center',
									sortable: false,
									class: 'bit-table-header',
									width: '',
									value: 'cjsj'
								},
								{
									text: '业务编号',
									align: 'center',
									sortable: false,
									class: 'bit-table-header',
									width: '',
									value: 'ywbh'
								},
								{
									text: '业务名称',
									align: 'center',
									sortable: false,
									class: 'bit-table-header',
									width: '',
									value: 'sjywmc'
								},
								{
									text: '当前步骤',
									align: 'center',
									sortable: false,
									class: 'bit-table-header',
									width: '',
									value: 'hdmc'
								},
								{
									text: '操作',
									align: 'center',
									sortable: false,
									class: 'bit-table-header',
									width: '25%',
									value: 'btns'
								}
							];
							this.isLoad = false;
							await this.$loading.hide();
						} else {
							this.isLoad = false;
							await this.$loading.hide();
						}
					}).catch(err => {
						this.isLoad = false;
					});
			},
		}
	}
</script>

<style>
</style>
