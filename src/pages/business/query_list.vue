<template>
	<div class="bit-page-container">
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
							<bit-input class="search-input" v-model="searchData.grqch" required auto-grow label="全称" placeholder="请输入全称"></bit-input>
							<bit-input class="search-input" v-model="searchData.zjhm" required auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
							<bit-input class="search-input" v-model="searchData.hdjdydm" required auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
						</template>
						<template>
							<v-btn class="mb-1 ml-2 mt-1" color="primary">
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
					<v-switch class="bit-list-switch" label="住宅+车库(车位)" v-model="csbtn"></v-switch>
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
				<template v-slot:item.btn1="{ item }">
					<template v-if="csbtn">
						<bit-checkbox radio v-model="item.sfcjdyyw" :items="[{text:'是',value:'是'},{text:'否',value:'否',color:'#ff5252'}]"></bit-checkbox>
					</template>
					<template v-else>
						测试测试测试
					</template>
					
				</template>
				<template v-slot:item.btn="{ item }">
					<template v-if="csbtn">
						<bit-checkbox  v-model="cs1" :items="[{text:'选择',value:item}]"></bit-checkbox>
					</template>
					<template v-else>
						<v-btn class="mb-1 ml-2 mt-1" color="primary">
							<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
							测试
						</v-btn>
					</template>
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

export default {
	name: 'query_list',
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {notice},
	data() {
		return {
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			ywdy:{
				hddy:{
					llywmc:'现房'
				}
			},
			searchData:{
				
			},
			pageSetData:{
				scrollArea:{
					show:true,
					text:'测试的滚动区域'
				},
				tipArea:{
					show:true,
					text1:'王小天（XXXXX经纪中介服务有限公示）请您授权',
					text2:'一体化业务',
				},
				searchArea:{
					show:true
				},
				switchArea:{
					show:true
				},
				btnArea:{
					show:true,
					tip:'请仔细核对以上信息',
					btns:[
						{
							text:'不同意',
							color:'error',
							fn:()=>{
								console.log(this.resultRefH)
							}	
						},
						{
							text:'同意',
							icon:'mdi-magnify',
							fn:()=>{
								console.log(2)
							}	
						}
					]
				}
			},
			resultRefH:0,
			csbtn:false,
			listLoad:false,
			cs1:[],
			headers:[
				{
					text:'测试1',
					align: 'center',
					value: 'cs1'
				},
				{
					text:'测试2',
					align: 'center',
					value: 'cs2'
				},
				{
					text:'测试3',
					align: 'center',
					value: 'cs3'
				},
				{
					text:'测试3',
					align: 'center',
					value: 'cs3'
				},
				{
					text:'测试3',
					align: 'center',
					value: 'btn1'
				},
				{
					text:'测试5',
					align: 'center',
					value: 'btn'
				}
			],
			listData:[
				{
					cs1:'测试11',
					cs2:'测试11',
					cs3:'测试11',
				},
				{
					cs1:'测试22',
					cs2:'测试22',
					cs3:'测试22',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				},
				{
					cs1:'测试33',
					cs2:'测试33',
					cs3:'测试33',
				}
			]
		};
	},
	created() {},
	watch: {},
	mounted() {
		this.init();
	},
	methods: {
		cs(){
			console.log(this.listData[0],this.cs1)
		},
		init(){
			this.pageSetInitFn();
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
		},
		pageSetInitFn(){
			let scrollRefH = this.$refs.scrollRef.offsetHeight,
					tipRefH = this.$refs.tipRef.offsetHeight,
					searchRefH = this.$refs.searchRef.offsetHeight,
					switchRefH = this.$refs.switchRef.offsetHeight,
					btnRef = this.$refs.btnRef.offsetHeight;
			this.$refs.contentRef.style.height = `calc(100% - ${scrollRefH}px)`;
			this.$refs.resultRef.style.height = `calc(100% - ${scrollRefH+tipRefH+searchRefH+switchRefH+btnRef}px)`;
			this.resultRefH = this.$refs.resultRef.offsetHeight;
			console.log(scrollRefH,tipRefH,searchRefH,switchRefH,btnRef,this.$refs.resultRef.offsetHeight)
		}
	}
};
</script>

<style lang="scss" src="./business.scss" scoped></style>
