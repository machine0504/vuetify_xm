<template>
	<div class="page-list px-4 py-3" v-if="!isLoad">
		<!-- 查询 -->
		<!-- <template>
			<div class="search-div">
				<div class="r">
					<bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
					<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
						<v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
						搜索
					</v-btn>
				</div>
			</div>
		</template> -->
		<!-- 提示信息 -->
		<template>
			<div class="tip-div" ref="tipDiv">
				<span>{{zjrData.userinfo.grqch}}({{zjrData.dwinfo.dwqch}})邀请您授权!</span>
				<span>{{nameExit(ywdy.hddy.sjywmc)}}</span>
			</div>
		</template>
		<!-- 扫码信息 -->
		<div class="validatecode-info-div" ref="validatecodeInfoDiv">
			<!-- 查询结果 -->
			<template>
				<div class="result-div mt-1 mt-md-4 mt-lg-8">
					<v-data-table
						class="bit-table"
						:headers="headers"
						:items="listData"
						item-key="uuid"
						:page="pageData.currPageNo"
						:items-per-page="pageData.pageSize"
						:mobile-breakpoint="959"
						hide-default-footer
						fixed-header
						:show-select="true"
						:single-select="false"
						v-model="selected"
					>
						<template v-slot:header.data-table-select></template>
						<!-- 是否已抵押 -->
						<template v-slot:item.sfdy="{ item }">
							<template>
								<span v-if="item.sfdy == '是'" style="color: #ff5252;font-weight: 700;">{{ item.sfdy }}</span>
								<span v-else style="font-weight: 700;">{{ item.sfdy }}</span>
							</template>
						</template>
										
						<!-- 是否已落宗 -->
						<template v-slot:item.hdjdydm="{ item }">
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
									<!-- <v-radio-group class="bit-radio nowrap" v-model="item.sfcjdyyw" row>
										<v-radio label="是" value="是"></v-radio>
										<v-radio color="#ff5252" label="否" value="否" selected></v-radio>
									</v-radio-group> -->
									<bit-checkbox radio v-model="item.sfcjdyyw" :items="[{text:'是',value:'是'},{text:'否',value:'否',color:'#ff5252'}]"></bit-checkbox>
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
		</div>
		
		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType"></btn>
	</div>
</template>

<script>
import btn from '@/components/modules/btn';
import { nameExit } from '@/pages/apply/name';
export default {
	name: 'list_qf',
	components: {btn},
	data() {
		return {
			nameExit,
			isLoad:true,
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
			ywxh:'',
			ywbh:'',
			ywdy:{},
			searchData:{
				grqch:'',
				dqdwlb:'',
				zjhm:''
			},
			btnType:{},
			zjrData:{},
			selected:[]
		};
	},
	async created() {
		this.isLoad = true;
		await this.init();
	},
	watch: {},
	async beforeRouteLeave(to, from, next) {
		next();
	},
	methods: {
		//初始化
		async init(){
			if (this.$route.query.ywxh&&this.$route.query.tokenInfo) {
				await this.$loading.show();
				this.ywxh = this.$route.query.ywxh;
				//中介 邀请卖方
				if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
					this.searchData.grqch = this.grInfo.grqch;
					this.searchData.zjhm = this.grInfo.zjhm;
					this.searchData.dqdwlb = this.grInfo.dwlb;
				}else{
					this.searchData.grqch = this.grInfo.dwinfo.dwqch;
					this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
					this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
				}
				console.log('初始化...')
				this.pageData.currPageNo = 1;
				this.listData = [];
				await this.getYwdyFn(async()=>{
					this.headerFn();
					await this.getZJRDataFn(async ()=>{
						await this.getListDataFn();
					})	
				});
			}else{
				this.$confirm('二维码无效!', [{ text: '知道了' }]);
				return false;
			}
		},
		//初始化header
		headerFn(){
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
		},
		//根据ywxh获取业务定义
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
				this.ywdy = res;
				if (this.ywdy.ywxl.length == 0) {
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
				if(this.ywdy.hddy.llywmc.indexOf('存量房')!=-1){
					this.searchData.houseType = '存量房';
				}
				if (callback) {
					callback();
				}
			});
		},
		//获取数据
		async getListDataFn(){
			await this.$http.post('/v2/business/bdc/house/list', { ...this.searchData,ywxh: this.ywxh,...this.pageData,...{dqdwlb:this.grInfo.dqdwlb,llywmc:this.ywdy.hddy.llywmc}},{bitload:false}).then(async res=>{
				this.listData = res.filter(val=>{val.uuid = this.$bit.uuid(); return val});
				this.btnTypeFn();
				this.isLoad = false;
				await this.$loading.hide();
			})
			
		},
		//搜索
		async searchFn(){},
		//按钮判断
		btnTypeFn(){
			this.btnType = {
				tip:'请先选择要授权的房屋,再授权',
				btns: [
					{
						str: '不同意',
						color: 'error',
						fn: async () => {
							await this.$bit.router.back();
						}
					},
					{
						str: `授权`,
						color: 'primary',
						fn: async () => {
							if(this.selected.length<1){
								await this.$confirm('请选择您要授权的房屋!',[{text:'知道了'}]);
								return false
							}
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
							//中间人信息
							let zjrObj = {
								dwlb:this.zjrData.dwinfo.dwlb,
								dwqch:this.zjrData.dwinfo.dwqch,
								dwxh:this.zjrData.dwinfo.dwxh,
								grqch: this.zjrData.userinfo.grqch,
								grxh: this.zjrData.userinfo.grxh,
								zjhm: this.zjrData.userinfo.zjhm,
								zjlb: this.zjrData.userinfo.zjlb,
								zjrlb:'经纪企业'
							}
							//判断能否出售
							let canNext = true;
							let tipTxt = '';
							this.selected.forEach((val,index) => {
								if (!val.infoComplete || val.infoComplete != true) {
									canNext = false;
									tipTxt = val.infoCompleteTips;
								}
								if(this.ywdy.hddy.sjywmc.indexOf('抵(买卖)')!=-1){
									if(this.selected.length>1){
										if (!val.sfcjdyyw || (val.sfcjdyyw != '是' && val.sfcjdyyw != '否')) {
											canNext = false;
											tipTxt = '请勾选车位是否抵押!';
										}
									}else{
										if(!this.selected[0].sfcjdyyw){
											canNext = false;
											tipTxt = '请勾选是否抵押!';
										}else if(this.selected[0].sfcjdyyw!='是'){
											canNext = false;
											tipTxt = '您授权的业务需抵押,请仔细核对二维码是否正确!';
										}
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
							if(!canNext){
								await this.$confirm(tipTxt, [{ text: '知道了' }]);
								return false;
							}
							//获取房屋详情
							await this.$loading.show();
							for (var index = 0; index < this.selected.length; index++) {
								let val = this.selected[index];	
								let data = {ywxh: this.ywxh,...val};
								await this.$http.post('/businesslpb/getHouseDetail',data,{bitload:false}).then(async res => {
										let indexModulesData = await this.$bit.modulesDataFn(res);
										indexModulesData.ywxh = this.ywxh;
										if(this.$route.query.ywxlxh){
											indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
											indexModulesData.hd.ywxlxhAbled = false;
										}else{
											indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;					
										}			
										indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
										indexModulesData.sfcjdyyw = val.sfcjdyyw;
										//获取联系信息
										console.log(111231323,indexModulesData)
										await this.$bit.getLxxxFn(indexModulesData,this.ywdy.hddy).then(async (resModulesData) => {
											indexModulesData = resModulesData;
											//添加当前人为中间人...
											indexModulesData.zjr.push(zjrObj);
											//添加代理人
											if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')==-1){
												indexModulesData = this.$bit.addDLRFn(indexModulesData,this.ywdy.hddy,'yd');
											}
											//初始化快递信息
											indexModulesData = this.$bit.initKDXXFn(indexModulesData);
											//获取房屋信息之后先保存一次,即先生成业务编号
											console.log('初次保存的数据:',indexModulesData)
											if (index == 0) {
												this.modulesData = indexModulesData;
											} else {
												indexModulesData.glywbh = this.ywbh;
											}
											await this.$bit.saveFn(indexModulesData,this.ywdy.hddy,this.ywxh,'').then(async res1=>{
												if (index == 0) {this.ywbh = res1;}
												if (index == this.selected.length - 1) {
													await this.$loading.hide();
													await this.$confirm('授权成功',[{text:'知道了',onPress:async()=>{
														await this.$bit.router.replace('/list_lsjl');
													}}])
												}
											})
										});
									})
									.catch(async err => {
										await this.$loading.hide();
									});
							}
						}
					}
				]
			}
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let tipDivHeight = this.$refs.tipDiv.offsetHeight?this.$refs.tipDiv.offsetHeight:0;
				let btnHeight = this.$refs.btn.$el.offsetHeight?this.$refs.btn.$el.offsetHeight:0;
				this.$refs.validatecodeInfoDiv.style.height = `calc(100% - ${btnHeight+tipDivHeight}px)`;
			},0)
			this.$loading.hide();
		},
		//获取经纪人信息
		async getZJRDataFn(callback){
			await this.$http.post('/v2/business/getInfoByToken', { tokenInfo:this.$route.query.tokenInfo},{bitload:false}).then(async res=>{
				this.zjrData = res;
				if (callback) {
					callback();
				}
			})
		},
		//住宅+车位是否抵押
		sfcjdyywFn(sfcj, item) {
			item.sfcjdyyw = sfcj;
			return sfcj;
		},
	}
};
</script>

<style lang="scss" scoped>
.page-list{
	width: 100%;
	height: 100%;
	box-sizing: border-box;
}
.tip-div{
	padding:0 16px;
	padding-bottom: 12px;
	text-align: center;
	line-height: 20px;
	span{
		display: block;
	}
}
.validatecode-info-div{
	width: 100%;
	overflow: hidden;
	overflow-x: hidden;
	overflow-y: scroll;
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
