<template>
	<div class="page-list px-4 py-3">
		<!-- 查询 -->
		<template>
			<div class="search-div">
				<div class="r">
					<template v-if="versionType.indexOf('马鞍山')!=-1">
						<bit-input class="search-input" v-model="searchData.jyywzmzsh" auto-grow label="网签合同编号" placeholder="请输入网签合同编号"></bit-input>
					</template>
					<template v-else>
						<bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
					</template>
					
					<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
						<v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
						搜索
					</v-btn>
				</div>
			</div>
		</template>
		<!-- 查询结果 -->
		<template>
			<div class="result-div mt-3 mt-md-8 mt-lg-10">
				<v-data-table
					class="bit-table"
					:headers="headers"
					:items="listData"
					item-key="hdjdydm"
					:page="pageData.currPageNo"
					:items-per-page="pageData.pageSize"
					mobile-breakpoint="960"
					hide-default-footer
					fixed-header
					:show-select="showSelect"
					:single-select="false"
					v-model="selected"
				>
					<!-- 多选 -->
					<template v-slot:top v-if="listData.length>1">
						<div style="width: 100%;height: 40px;line-height: 40px;display: flex;justify-content: flex-end;align-items: center;margin-right: -4px;">
							<v-switch v-model="showSelect" label="住宅+车库(车位)"></v-switch>
						</div>
					</template>
					<template v-slot:header.data-table-select></template>
					<!-- 按钮 -->
					<template v-slot:item.btns="{ item }">
						<!-- 业务办理 幢 -->
						<template>
						
						</template>
						<!-- 业务办理 房 -->
						<template>
							<v-btn class="ml-1 l0" color="primary" @click="goApplyFn(item)">
								申请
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
				
					<!-- 多选车位勾选抵押 -->
					<template v-slot:item.sfcjdyyw="{ item }">
						<!-- 业务办理 房 -->
						<template>
							<span v-if="item.ghyt.indexOf('住宅') != -1">{{ sfcjdyywFn('是', item) }}</span>
							<span v-else>
								<v-radio-group v-model="item.sfcjdyyw" row>
									<v-radio label="是" value="是"></v-radio>
									<v-radio color="#ff5252" label="否" value="否" selected></v-radio>
								</v-radio-group>
							</span>
						</template>
					</template>
				
					<!-- 未获取到或匹配到数据 -->
					<template v-slot:no-data>
						<bit-empty tip="1"></bit-empty>
					</template>
					<template v-slot:no-results>
						<bit-empty tip="2"></bit-empty>
					</template>
				</v-data-table>
			</div>
		</template>
	</div>
</template>

<script>
export default {
	name: 'list_xf',
	components: {},
	data() {
		return {
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			pageData:{
				currPageNo: 1, //当前页
				pageSize: 10000, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
			headers: [],
			listData:[],
			showSelect: false,
			selected: [],
			isKFQY:null,
			ywxh:'',
			ywdy:{},
			searchData:{
				grqch:'',
				dqdwlb:'',
				zjhm:'',
				jyywzmzsh:'',
				hdjdydm:''
			},
			
		};
	},
	created() {
		
	},
	watch: {
		
	},
	async mounted() {
		await this.init();
	},
	async beforeRouteEnter(to, from, next) {
		if (from.path == '/index') {
			let session = sessionStorage || window.sessionStorage;
			session.removeItem('_keyword');
		}
		next();
	},
	methods: {
		//初始化
		async init(){
			if (this.$route.query.ywxh) {
				this.ywxh = this.$route.query.ywxh;
				this.isKFQYFn();
				this.headerFn();
				//赋值登录人 目前没有中介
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
				await this.$loading.show();
				this.pageData.currPageNo = 1;
				this.listData = [];
				await this.getYwdyFn(async()=>{
					await this.getListDataFn()
				});
			}else{
				this.$confirm('业务序号不能为空!', [{ text: '知道了' }]);
				return false;
			}
		},
		//初始化header
		headerFn(){
			this.headers = [
				{ text: '权利人', align: 'center', sortable: false, class: 'bit-table-header', value: 'grqch' },
				{ text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
				{ text: '是否已查封', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcf' },
				{ text: '是否已抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfdy' },
				{ text: '是否已落宗', align: 'center', sortable: false, class: 'bit-table-header', value: 'hdjdydm' },
				{ text: '规划用途', align: 'center', sortable: false, class: 'bit-table-header', value: 'ghyt' },
				{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'btns' }
			];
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
			await this.$http.post('/businesswqba/getwqbalist', { ...this.searchData, ywxh: this.ywxh,...this.pageData},{bitload:false}).then(async res=>{
				if(res){
					this.listData = res;
				}else{
					this.listData = [];
				}
				console.log(this.listData)
				await this.$loading.hide();
				if (callback) {
					callback();
				}
			})
			
		},
		//是否是开发企业
		isKFQYFn(){
			if(this.grInfo.dwinfo.dwlb=='开发企业'){
				this.isKFQY = '是';
			}else{
				this.isKFQY = '否';
			}
		},
		//搜索
		async searchFn(){
			this.init();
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
			//判断能否做业务
			if (item.infoComplete && item.infoComplete == true){
				await this.$http.post('/v2/business/validateCanDone', yzData).then(async res=>{
					this.$bit.router.push('/applyzy_ywq', {
						...this.searchData,
						ywxh: this.ywxh,
						hxh: item.hxh ? item.hxh : '',
						fbm: item.fbm ? item.fbm : ''
					});
				})
			}else{
				await this.$confirm(`${item.infoCompleteTips}`, [{ text: '知道了' }]);
			}
		}
	}
};
</script>

<style lang="scss" scoped>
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
