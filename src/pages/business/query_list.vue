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
								<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 10px">mdi-card-account-details-outline</v-icon>
								读卡
							</v-btn>
						</template>
						<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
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
				ref="bitTable2Ref"
				:headers="headers"
				:items="listData"
				item-key="uuid"
				:height="resultRefH-1"
				:mobile-breakpoint="959"
				hide-default-footer
				fixed-header
				disable-pagination
				disable-filtering
				disable-sort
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
					<template v-if="ywdy.hddy.llywmc.indexOf('期房')!=-1">
						<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="goLoupanbiaoFn(item)">
							楼盘表
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
					</template>
					<template v-else>
						<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="applyFn(item)">
							申请
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
						<v-btn class="mb-1 ml-2 mt-1" color="primary" v-if="versionType.indexOf('连云港')!=-1&&(!item.hdjdydm||item.hdjdydm.length != 28)">
							在线匹配
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
					</template>
				</template>
				<!-- 是否已查封 -->
				<template v-slot:item.sfcf="{ item }">
					<span v-if="item.sfcf == '是'" style="color: #ff5252;">{{ item.sfcf }}</span>
					<span v-else>{{ item.sfcf }}</span>
				</template>
				<!-- 是否已抵押 -->
				<template v-slot:item.sfdy="{ item }">
					<span v-if="item.sfdy == '是'" style="color: #ff5252;">{{ item.sfdy }}</span>
					<span v-else>{{ item.sfdy }}</span>
				</template>
				<!-- 是否已落宗 -->
				<template v-slot:item.hdjdydm="{ item }">
					<span v-if="item.hdjdydm && item.hdjdydm.length == 28">是</span>
					<span v-else style="color: #ff5252;">否</span>
				</template>
				<!-- 备注 -->
				<template v-slot:item.bz="{ item }">
					<template>
						<span v-if="item.bz" style="color: #f0ad4e">{{ item.bz }}</span>
					</template>
				</template>
				<!-- 是否创建抵押业务 -->
				<template v-slot:item.sfcjdyyw="{ item }">
					<template v-if="item.ghyt&&item.ghyt.indexOf('住宅')!=-1">
						{{sfcjdyywFn(item)}}
					</template>
					<template v-if="item.ghyt&&item.ghyt.indexOf('住宅')==-1">
						<template v-if="multipleMode">
							<bit-checkbox radio v-model="item.sfcjdyyw" :items="[{text:'是',value:'是'},{text:'否',value:'否',color:'#ff5252'}]"></bit-checkbox>
						</template>
						<template v-else>
							{{sfcjdyywFn(item)}}
						</template>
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
			listSelectArr:[],
			middlemanData:{
				isMiddleman:false,
				tokenInfo:'',
				dwinfo:{},
				userinfo:{}
			}
		};
	},
	created() {},
	watch: {
		multipleMode(nVal,oVal){
			if(nVal===true){
				if(this.headers.findIndex(val=>val.value==='multipleSelect')==-1){
					this.headers.unshift({text: '',align: 'center',value: 'multipleSelect'});
				}
				let index2 = this.headers.findIndex(val=>val.value==='btns');
				this.headers.splice(index2,index2>=0?1:0);
				this.pageSetData.btnArea.show = true;
				setTimeout(()=>{
					queryListFn.pageSetAreaHeightFn();
				},0)
				
			}else{
				if(this.headers.findIndex(val=>val.value==='btns')==-1){
					this.headers.push({text: '操作',align: 'center nowrap',value: 'btns'});
				}
				let index1 = this.headers.findIndex(val=>val.value==='multipleSelect');
				this.headers.splice(index1,index1>=0?1:0);
				this.pageSetData.btnArea.show = false;
				setTimeout(()=>{
					queryListFn.pageSetAreaHeightFn();
				},0)
			}
		}
	},
	async mounted() {
		if(this.$route.query.ywxh){
			this.ywxh = this.$route.query.ywxh;
			queryListFn.init(this);
			//经纪企业
			if(this.$route.query.type==='middleman'){
				this.middlemanData.isMiddleman = true;
				this.middlemanData.tokenInfo = this.$route.query.tokenInfo;
			}
		}else{
			await this.$confirm('YWXH不存在!005WXT',[{text:'知道了',onPress:async ()=>{
				await this.$bit.router.back();
			}}])
		}
		await queryListFn.getYwdyFn();
	},
	methods: {
		//上拉加载
		async pullLoadingFn(){
			if(!this.listLoad){
				await this.$loading.show();
				this.listLoad = true;
				this.tablePageData.currPageNo++;
				await queryListFn.getListDataFn(true);
			}
		},
		//创建抵押业务
		sfcjdyywFn(item){
			item.sfcjdyyw = '是';
			return '是';
		},
		//搜索
		async searchFn(){
			console.log(this.searchData)
			await this.$loading.show();
			this.listLoad = true;
			this.listData = [];
			this.tablePageData.currPageNo = 1;
			await queryListFn.getListDataFn();
		},
		//申请
		async applyFn(item){
			await queryListFn.applyFn([item]);
		},
		//跳转楼盘表
		async goLoupanbiaoFn(item){
			console.log('楼盘表')
		}
	}
};
</script>

<style lang="scss" src="./business.scss" scoped></style>
