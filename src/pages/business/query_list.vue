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
							<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="cs">
								<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 10px">mdi-card-account-details-outline</v-icon>
								读卡
							</v-btn>
						</template>
						<v-btn class="mb-1 ml-2 mt-1" color="primary">
							<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
							搜索
						</v-btn>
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
				<template v-slot:item.btns>
					<v-btn class="mb-1 mx-1 mt-1" color="primary">
						申请
						<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn>
					<v-btn class="mb-1 mx-1 mt-1" color="primary">
						在线匹配
						<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn>
				</template>
				<template v-slot:item.btn1="{ item }">
					<template v-if="multipleMode">
						<bit-checkbox radio v-model="item.sfcjdyyw" :items="[{text:'是',value:'是'},{text:'否',value:'否',color:'#ff5252'}]"></bit-checkbox>
					</template>
					<template v-else>
						测试测试测试
					</template>
					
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
					<v-btn class="mb-1 ml-2 mt-1" large :color="btn.color?btn.color:'primary'" v-for="(btn,index) in pageSetData.btnArea.btns" :key="index" @click="btn.fn">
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
import queryListFn from './query_list.js';
export default {
	name: 'query_list',
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {notice},
	data() {
		return {
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad:true,
			ywdy:{},
			ywxh:'',
			searchData:{},
			pageSetData:{},
			resultRefH:0,
			multipleMode:false,
			listLoad:false,
			headers:[],
			listData:[],
			listSelectArr:[]
		};
	},
	async created() {
		if(this.$route.query.ywxh){
			this.ywxh = this.$route.query.ywxh;
			queryListFn.init(this);
		}else{
			await this.$confirm('YWXH不存在!005WXT',[{text:'知道了',onPress:async ()=>{
				await this.$bit.router.back();
			}}])
		}
		
	},
	watch: {
		multipleMode(nVal,oVal){
			if(nVal===true){
				this.headers.unshift({text: '',align: 'center',value: 'multipleSelect'})
			}else{
				let index = this.headers.findIndex((val)=>{val.value==='multipleSelect'});
				console.log(index)
				this.headers.splice(index,index>=0?index:0);
			}
		}
	},
	computed:{},
	mounted() {
		queryListFn.getYwdyFn();
	},
	methods: {
		cs(){
			console.log(1,this.searchData)
			queryListFn.cs();
		},
		//上拉加载
		pullLoadingFn(){
			this.listLoad = true;
			setTimeout(()=>{
				this.listData.push({
					cs1:'测试wwwww',
					cs2:'测试wwwww',
					cs3:'测试wwwwww',
				});
				this.listLoad = false;
				console.log(1)
			},2000)
		}
	}
};
</script>

<style lang="scss" src="./business.scss" scoped></style>
