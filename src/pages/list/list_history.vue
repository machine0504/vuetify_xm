<template>
	<div class="bit-page-container" v-if="!isLoad">
		<!-- 横向滚动区域 -->
		<div class="scroll-area" ref="scrollRef">
			<template v-if="pageSetData.scrollArea.show">
				<notice relative :text="pageSetData.scrollArea.text"></notice>
			</template>
		</div>
		<!-- 内容区域 -->
		<div class="content-area pt-1 px-4 pb-3" ref="contentRef">
			<!-- 提示区域 -->
			<div class="tip-area" ref="tipRef">
				<div class="tip-div my-1" v-if="pageSetData.tipArea.show">
					<span>{{pageSetData.tipArea.text1}}</span>
					<span>{{pageSetData.tipArea.text2}}</span>
				</div>
			</div>
			<!-- 搜索区域 -->
			<div class="search-area" ref="searchRef">
				<div class="search-div">
					<div class="r" v-if="pageSetData.searchArea.show">
						<template>
							<bit-input v-for="(search,index) in pageSetData.searchArea.keywordArr" :key="index" class="search-input" v-model="searchData[search.value]" required auto-grow :label="search.label" :placeholder="'请输入'+search.label"></bit-input>
						</template>
						<template>
							<v-btn class="mb-1 ml-2 mt-1" color="primary">
								<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
								搜索
							</v-btn>
						</template>
					</div>
				</div>
			</div>
			<!-- 切换区域 -->
			<div class="switch-area" ref="switchRef">
				<div class="switch-div" v-if="pageSetData.switchArea.show">
					<v-switch :disabled="listData.length<2" class="bit-list-switch" label="住宅+车库(车位)" v-model="multipleMode"></v-switch>
				</div>
			</div>
			<!-- 结果区域 -->
			<div class="result-area" ref="resultRef">
				<v-data-table
				class="bit-table-2"
				:headers="headers"
				:items="listData"
				fixed-header
				:height="resultRefH-1"
				disable-pagination
				disable-filtering
				disable-sort
				hide-default-footer
				v-tablePullLoading:[listLoad]="pullLoadingFn"
				>
				<!-- 多选 -->
				<template v-slot:item.multipleSelect="{item}">
					<template v-if="multipleMode">
						<bit-checkbox v-model="listSelectArr" :items="[{text:'',value:item}]"></bit-checkbox>
					</template>
				</template>
				<!-- 操作 -->
				<template v-slot:item.btns="{ item }">
					<!-- 撤件 -->
					<template v-if="lcArr.indexOf(item.hdmc)!=-1">
						<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="error" @click="applyFn(item)">
							撤件
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
					</template>
					<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="applyFn(item)">
						进度
						<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn>
					<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="applyFn(item)">
						详情
						<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn>
				</template>
				<!-- 业务名称 -->
				<template v-slot:item.sjywmc="{ item }">
					<span>{{nameExit(item.sjywmc)}}</span>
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
			<!-- 按钮区域 -->
			<div class="btn-area" ref="btnRef">
				<div class="btn-tip" v-if="pageSetData.btnArea.show">
					<span>{{pageSetData.btnArea.tip}}</span>
				</div>
				<div class="btn-div" v-if="pageSetData.btnArea.show">
					<v-btn class="mb-1 mx-1 mt-1 font-size-16" large :color="btn.color?btn.color:'primary'" v-for="(btn,index) in pageSetData.btnArea.btns" :key="index" @click="btn.fn">
						<v-icon v-if="btn.icon" size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">{{btn.icon}}</v-icon>
						{{btn.text}}
					</v-btn>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
import notice from '@/components/notice/notice.vue';
import { nameExit } from '@/pages/apply/name';
import listHistoryFn from './list_history.js';
export default {
	name: 'list_history',
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {notice},
	data() {
		return {
			nameExit,
			lcArr:['申请','受理','交款','审批'],//1申请-2受理-3支付-4审批-5簿记-6出证-7归档-8办结
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad:true,
			searchData:{},
			pageSetData:{},
			tablePageData: {
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
			resultRefH:0,
			multipleMode:false,
			listLoad:false,
			headers:[],
			listData:[],
			listSelectArr:[]
		};
	},
	created() {},
	async mounted() {
		await listHistoryFn.init(this)
	},
	methods: {
		//上拉加载
		pullLoadingFn(){
			this.listLoad = true;
			console.log(111)
		}
	}
};
</script>

<style lang="scss" src="./list_history.scss" scoped></style>
