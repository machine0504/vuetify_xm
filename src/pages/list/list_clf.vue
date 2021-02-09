<template>
	<div class="page-list px-4 py-3" v-if="!isLoad">
		<!-- 查询 -->
		<template>
			<div class="search-div" ref="searchDiv">
				<!-- <div class="r">
					<bit-input class="search-input" v-model="searchData.zl" auto-grow label="坐落" placeholder="请输入坐落"></bit-input>
					<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
						<v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
						搜索
					</v-btn>
				</div> -->
			</div>
		</template>
		<!-- 多选 -->
		<template>
			<div ref="selectDiv" class="select-div">
				<v-switch v-if="versionType.indexOf('盐城')!=-1&&listData.length>1" class="bit-list-switch" v-model="showSelect" label="住宅+车库(车位)"></v-switch>
			</div>
		</template>
		<!-- 查询结果 -->
		<template>
			<div ref="resultDiv" class="result-div mt-1 mt-md-4 mt-lg-8" v-pullLoading:[listLoad]="pullLoadingFn">
				<v-data-table
					class="bit-table"
					:headers="headers"
					:items="listData"
					item-key="uuid"
					:page="pageData.currPageNo"
					:items-per-page="this.listData.length"
					mobile-breakpoint="960"
					hide-default-footer
					fixed-header
					:show-select="showSelect"
					:single-select="false"
					v-model="selected"
				>
					<template v-slot:header.data-table-select></template>
					<!-- 按钮 -->
					<template v-slot:item.btns="{ item }">
						<!-- 业务办理 房 -->
						<template>
							<v-btn class="ml-1 l0" color="primary" @click="goApplyFn(item)">
								申请
								<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
							</v-btn>
							<v-btn class="ml-1 l0" color="primary" v-if="versionType.indexOf('连云港')!=-1 && (!item.hdjdydm || item.hdjdydm.length != 28)" @click="gozxppFn(item)">
								在线匹配
								<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
							</v-btn>
						</template>
					</template>
				
					<!-- 是否已查封 -->
					<template v-slot:item.sfcf="{ item }">
						<!-- 业务办理 房 -->
						<template>
							<span v-if="item.sfcf == '是'" style="color: #ff5252;font-weight: 700;">{{ item.sfcf }}</span>
							<span v-else style="font-weight: 700;">{{ item.sfcf }}</span>
						</template>
					</template>
				
					<!-- 是否已抵押 -->
					<template v-slot:item.sfdy="{ item }">
						<!-- 业务办理 房 -->
						<template>
							<span v-if="item.sfdy == '是'" style="color: #ff5252;font-weight: 700;">{{ item.sfdy }}</span>
							<span v-else style="font-weight: 700;">{{ item.sfdy }}</span>
						</template>
					</template>
				
					<!-- 是否已落宗 -->
					<template v-slot:item.hdjdydm="{ item }">
						<!-- 业务办理 房 -->
						<template>
							<span v-if="item.hdjdydm && item.hdjdydm.length == 28" style="font-weight: 700;">是</span>
							<span v-else style="color: #ff5252;font-weight: 700;">否</span>
						</template>
					</template>
				
					<!-- 备注 -->
					<template v-slot:item.bz="{ item }">
						<template>
							<span v-if="item.bz" style="color: #ff5252;">{{item.bz}}</span>
						</template>
					</template>
				
					<!-- 多选车位勾选抵押 -->
					<template v-slot:item.sfcjdyyw="{ item }">
						<!-- 业务办理 房 -->
						<template v-if="ywdy.hddy.sjywmc.indexOf('抵(买卖)')!=-1">
							<span style="display: flex;justify-content: center;align-items: center;" v-if="(item.ghyt+'').indexOf('住宅') != -1">{{ sfcjdyywFn('是', item) }}</span>
							<span style="display: flex;justify-content: center;align-items: center;" v-else>
								<v-radio-group class="bit-radio nowrap" v-model="item.sfcjdyyw" row>
									<v-radio label="是" value="是"></v-radio>
									<v-radio color="#ff5252" label="否" value="否" selected></v-radio>
								</v-radio-group>
							</span>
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
		</template>
		<!-- 申请按钮 -->
		<div class="create-btn-div" v-if="showSelect"><span class="create-btn" title="申请" @click.prevent="goApplyFn1">申请</span></div>
		
	</div>
</template>

<script>
export default {
	name: 'list_clf',
	components: {},
	data() {
		return {
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad:true,
			listLoad:true,
			pageData:{
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
			headers: [],
			listData:[],
			showSelect: false,
			selected: [],
			ywxh:'',
			ywdy:{},
			searchData:{
				grqch:'',
				dqdwlb:'',
				zjhm:'',
				zl:''
			},
			
		};
	},
	created() {
		
	},
	watch: {
		showSelect(val) {
			this.headerFn(val);
		}
	},
	async mounted() {
		this.isLoad = true;
		if(this.$bit.deviceType=='Mobile'){
			this.pageData.pageSize = Math.ceil(window.innerHeight/300)?Math.ceil(window.innerHeight/300+1):5;
		}else{
			this.pageData.pageSize = Math.ceil(window.innerHeight/50)?Math.ceil(window.innerHeight/50):20;
		}
		await this.init();
	},
	async beforeRouteEnter(to, from, next) {
		next();
	},
	methods: {
		//上拉加载
		async pullLoadingFn(){
			if(this.listLoad==false){
				await this.$loading.show();
				this.pageData.currPageNo++;
				this.listLoad = true;
				await this.$http.post('/v2/business/bdc/house/list', { ...this.searchData, ywxh: this.ywxh,houseType:'存量房',...this.pageData},{bitload:false}).then(async res=>{
					this.listData = [...this.listData,...res.filter(val=>{val.uuid = this.$bit.uuid(); return val})];
					await this.$loading.hide();
					if(this.listData.length>=this.pageData.pageSize){
						this.listLoad = false;
					}	
				})
			}
		},
		//初始化
		async init(){
			if (this.$route.query.ywxh) {
				await this.$loading.show();
				this.ywxh = this.$route.query.ywxh;
				this.headerFn();
				//存量房 已登发起
				if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
					this.searchData.grqch = this.grInfo.grqch;
					this.searchData.zjhm = this.grInfo.zjhm;
					this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
				}else{
					this.searchData.grqch = this.grInfo.dwinfo.dwqch;
					this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
					this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
				}
				console.log('初始化...')
				this.pageData.currPageNo = 1;
				this.listData = [];
				await this.getYwdyFn(async()=>{
					//this.isLoad = false;
					//await this.$loading.hide();
					await this.getListDataFn();
					this.setHeightFn();
				});
			}else{
				this.$confirm('业务序号不能为空!', [{ text: '知道了' }]);
				return false;
			}
		},
		//初始化header
		headerFn(val){
			this.selected = [];
			if (val == void 0) {
				val = false;
			}
			if(val){
				if(this.ywdy.hddy.sjywmc.indexOf('抵(买卖)')!=-1){
					this.headers = [
						{ text: '权利人', align: 'center', sortable: false, class: 'bit-table-header', value: 'grqch' },
						{ text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
						{ text: '是否已查封', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcf' },
						{ text: '是否已抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfdy' },
						{ text: '是否已落宗', align: 'center', sortable: false, class: 'bit-table-header', value: 'hdjdydm' },
						{ text: '规划用途', align: 'center', sortable: false, class: 'bit-table-header', value: 'ghyt' },
						{ text: '备注', align: 'center', sortable: false, class: 'bit-table-header', value: 'bz' },
						{ text: '是否抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcjdyyw' }
					];
				}else{
					this.headers = [
						{ text: '权利人', align: 'center', sortable: false, class: 'bit-table-header', value: 'grqch' },
						{ text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
						{ text: '是否已查封', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcf' },
						{ text: '是否已抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfdy' },
						{ text: '是否已落宗', align: 'center', sortable: false, class: 'bit-table-header', value: 'hdjdydm' },
						{ text: '规划用途', align: 'center', sortable: false, class: 'bit-table-header', value: 'ghyt' },
						{ text: '备注', align: 'center', sortable: false, class: 'bit-table-header', value: 'bz' }
					];
				}
				
			}else{
				this.headers = [
					{ text: '权利人', align: 'center', sortable: false, class: 'bit-table-header', value: 'grqch' },
					{ text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
					{ text: '是否已查封', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcf' },
					{ text: '是否已抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfdy' },
					{ text: '是否已落宗', align: 'center', sortable: false, class: 'bit-table-header', value: 'hdjdydm' },
					{ text: '规划用途', align: 'center', sortable: false, class: 'bit-table-header', value: 'ghyt' },
					{ text: '备注', align: 'center', sortable: false, class: 'bit-table-header', value: 'bz' },
					{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'btns' }
				];
			}
		},
		//根据ywxh获取业务定义
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
				this.ywdy = res;
				if (this.ywdy.ywxl.length == 0) {
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
				if (callback) {
					callback();
				}
			});
		},
		//获取数据
		async getListDataFn(callback){
			await this.$http.post('/v2/business/bdc/house/list', { ...this.searchData, ywxh: this.ywxh,houseType:'存量房',...this.pageData},{bitload:false}).then(async res=>{
				this.listData = res.filter(val=>{val.uuid = this.$bit.uuid(); return val});
				if(this.listData.length>=this.pageData.pageSize){
					this.listLoad = false;
				}else{
					this.listLoad = true;
				}
				this.isLoad = false;
				await this.$loading.hide();
				if (callback) {
					callback();
				}
			})
			
		},
		//搜索
		async searchFn(){
			await document.activeElement.blur();
			await this.$loading.show()
			this.pageData.currPageNo = 1;
			await this.getListDataFn()
		},
		//申请业务
		async goApplyFn(item){
			let yzData = {};
			yzData.ywxh = this.ywxh;
			yzData.fwxx = [
				{
					hxh: item.hxh ? item.hxh : '',
					fbm: item.fbm?item.fbm:'',
					bdcdyh: item.hdjdydm?item.hdjdydm:''
				}
			];
			if (this.versionType.indexOf('连云港')!=-1) {
				if (!item.hdjdydm || item.hdjdydm.length != 28) {
					await this.$confirm(`该房产尚未落宗,请先点击在线匹配前去落宗!`, [{ text: '知道了' }]);
					return false;
				}
			}
			//判断能否做业务
			if (item.infoComplete && item.infoComplete == true){
				if(this.ywdy.hddy.sjywmc.indexOf('抵(买卖)')!=-1){
					item.sfcjdyyw = '是';
				}
				await this.$http.post('/v2/business/validateCanDone', yzData).then(async res=>{
					if(this.$route.query.ywxlxh){
						this.$bit.router.push(`/applyzy_clf?ywxlxh=${this.$route.query.ywxlxh}`, { ywxh: this.ywxh, ...this.searchData, houseArr: [item] }, true);
					}else{
						this.$bit.router.push('/applyzy_clf', { ywxh: this.ywxh, ...this.searchData, houseArr: [item] }, true);
					}
				})	
			}else{
				await this.$confirm(`${item.infoCompleteTips}`, [{ text: '知道了' }]);
			}
		},
		//申请多套
		async goApplyFn1() {
			//判断：（选择长度大于1时）
			//1. 有且只有一个是住宅 其他的为车库或则车位
			//2.排序，将住宅放在第一个 以确保申请时，生成的业务编号第一个是住宅的，后续车库/车位的关联业务编号是住宅的，
			//即车库挂在住宅上
			if (this.selected.length > 1) {
				let iszz = false;
				let zzNo = 0;
				let hasQT = false;
				this.selected.forEach(val => {
					if (val.ghyt&&val.ghyt.indexOf('住宅') != -1) {
						iszz = true;
						zzNo++;
					} else if ((val.ghyt&&val.ghyt.indexOf('车库') == -1 && val.ghyt.indexOf('车位') == -1)||!val.ghyt) {
						hasQT = true;
					}
				});
		
				if (!iszz) {
					await this.$confirm(`请选择一套住宅!`, [{ text: '知道了' }]);
					return false;
				}
				if (zzNo != 1) {
					await this.$confirm(`只能有一套住宅!`, [{ text: '知道了' }]);
					return false;
				}
				if (hasQT) {
					await this.$confirm(`只能选择住宅和车库(或车位)!`, [{ text: '知道了' }]);
					return false;
				}
				this.selected.sort(a => {
					if (a.ghyt.indexOf('住宅') != -1) {
						return -1;
					} else {
						return 1;
					}
				});
			}
			//判断能否出售
			if (this.selected.length > 0) {
				let canNext = true;
				let tipTxt = '';
				this.selected.forEach((val,index) => {
					if (!val.infoComplete || val.infoComplete != true) {
						canNext = false;
						tipTxt = val.infoCompleteTips;
					}
					if(this.ywdy.hddy.sjywmc.indexOf('抵(买卖)')!=-1){
						if (!val.sfcjdyyw || (val.sfcjdyyw != '是' && val.sfcjdyyw != '否')) {
							canNext = false;
							tipTxt = '请勾选车位是否抵押!';
						}
					}
					//多套时,权利人必须一致
					if(index>0){
						if(this.$bit.isGRFn(val)){
							if(!(this.$bit.isAequalB(val.grqch,this.selected[0].grqch)&&this.$bit.isAequalB(val.zjlb,this.selected[0].zjlb)&&this.$bit.isAequalB(val.zjhm,this.selected[0].zjhm))){
								canNext = false;
								tipTxt = '多套不动产的权利人应一致!';
							}
						}else{
							if(!this.$bit.isAequalB(val.grqch,this.selected[0].grqch)){
								canNext = false;
								tipTxt = '多套不动产的权利人应一致!';
							}
						}
					}
					
				});
				if (canNext) {
					let yzData = {};
					yzData.ywxh = this.ywxh;
					yzData.fwxx = [...this.selected];
					await this.$http.post('/v2/business/validateCanDone', yzData).then(async res => {
						this.$bit.router.push('/applyzy_clf', { ywxh: this.ywxh, ...this.searchData, houseArr: this.selected }, true);
					});
				} else {
					await this.$confirm(`${tipTxt}`, [{ text: '知道了' }]);
				}
			} else {
				await this.$confirm(`请选择不动产!`, [{ text: '知道了' }]);
			}
		},
		//住宅+车位是否抵押
		sfcjdyywFn(sfcj, item) {
			item.sfcjdyyw = sfcj;
			return sfcj;
		},
		//连云港  在线匹配
		gozxppFn(item) {
			if(this.versionType.indexOf('连云港')!=-1){
				window.bitPlugins.bitWebView(`http://www.lygsbdcdjzx.com/lygbdc/index.html`);
			}
		},
		//设置高度
		setHeightFn(){
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				this.$refs.resultDiv.style.height = `calc(100% - ${this.$refs.searchDiv.offsetHeight+this.$refs.selectDiv.offsetHeight+30}px)`;
			},0)	
		}
	}
};
</script>

<style lang="scss" scoped>
.page-list{
	width: 100%;
	height: 100%;
	overflow: hidden;
}
.result-div{
	width: 100%;
	overflow: hidden;
	overflow-y: scroll;
}
.create-btn-div {
	position: fixed;
	right: 60px;
	bottom: 100px;
	z-index: 4;
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
}
.create-btn {
	display: flex;
	justify-content: center;
	align-items: center;
	background-color: #1976d2;
	color: #fff;
	width: 50px;
	height: 50px;
	border-radius: 2px;
	overflow: hidden;
	opacity: 1;
	position: relative;
	cursor: pointer;
	margin-top: 1px;
	font-size: 15px;
}
.select-div{
	width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	padding-right: 16px;
}
@media screen and (min-width: 960px) {
	.search-div {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: nowrap;
		flex-direction: column;
		.r {
			width: 100%;
			display: flex;
			justify-content: space-between;
			align-items: center;
			flex-wrap: nowrap;
			padding: 0 8px;
			margin-bottom: 10px;
			.search-input {
				flex: 2;
				margin-right: 20px;
			}
		}
	}
}
@media screen and (max-width: 959px) {
	.search-div {
		.r {
			text-align: right;
		}
	}
}
</style>
