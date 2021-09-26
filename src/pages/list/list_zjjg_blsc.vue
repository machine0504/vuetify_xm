<template>
	<div class="bit-page-container">
		<!-- 内容区域 -->
		<div class="content-area pt-1 px-4 pb-3" ref="contentRef">
			<!-- 结果区域 -->
			<div class="result-area" ref="resultRef">
				<v-data-table
				class="bit-table-2"
				ref="bitTable2Ref"
				:headers="headers"
				:items="listData"
				:height="resultRefH-1"
				:mobile-breakpoint="959"
				hide-default-footer
				fixed-header
				disable-pagination
				disable-filtering
				disable-sort
				v-tablePullLoading:[listLoad]="pullLoadingFn"
				>
				<!-- 操作 -->
				<template v-slot:item.btns="{ item }">
					<span style="width: 0 !important;"></span>
					<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="apply(item)">
						申请
						<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn>
				</template>
				<!-- 未获取到或匹配到数据 -->
				<template v-slot:no-data>
					<bit-empty tip=""></bit-empty>
				</template>
				<template v-slot:no-results>
					<bit-empty tip=""></bit-empty>
				</template>
				</v-data-table>
			</div>
		</div>
	</div>
</template>

<script>
export default {
	name: 'list_zjjg_blsc',
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	data() {
		return {
			resultRefH:0,
			listLoad:false,
			headers:[
                { text: '资金监管账号', align: 'center', value: 'jgzjzzh' },
                { text: '资金监管协议编号', align: 'center', value: 'zjjgxybh' },
                { text: '坐落', align: 'center', value: 'zl' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
			listData:[],
		};
	},
	created() {
        this.$http.post('/v2/business/getOldZjjgListFromAdi',{}).then(res=>{
            this.listData=res
        })
    },
	methods: {
        //申请
        apply(item){
            this.$bit.router.push('/zjjg_create_blsc',{zjjgxybh:item.zjjgxybh})
        },
		//上拉加载
		pullLoadingFn(){
            console.log(1)
		},

	}
};
</script>


