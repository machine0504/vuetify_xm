<template>
	<div class="page-list px-4 py-3" v-if="!isLoad">
		<!-- 提示信息 -->
		<template>
			<div class="tip-div" ref="tipDiv">
				<template v-if="isMiddleman">
					<span>{{zjrData.userinfo.grqch}}({{zjrData.dwinfo.dwqch}})邀请您授权!</span>
					<span>{{nameExit(ywdy.hddy.sjywmc)}}</span>
				</template>
				<template>
					<!-- <div style="display: flex;justify-content: flex-end;">
						<v-switch class="bit-list-switch" v-model="isAgentModel" label="代理人模式" @change="AgentModelFn"></v-switch>
					</div> -->
				</template>
			</div>
		</template>
		<!-- 查询 -->
		<template>
			<div class="search-div" ref="searchDiv">
				<div class="r" v-if="$bit.isKFQYFn()=='否'">
					<template v-if="versionType.indexOf('马鞍山')!=-1">
						<bit-input class="search-input" v-model="searchData.jyywzmzsh" auto-grow label="网签合同编号" placeholder="请输入网签合同编号"></bit-input>
					</template>
					<template v-else-if="jfjfz">
						<template v-if="versionType.indexOf('延安')!=-1">
							<bit-input class="search-input" required v-model="searchData.jyywzmzshm" auto-grow label="合同号" placeholder="请输入合同号"></bit-input>
							<bit-input class="search-input" required v-model="searchData.zl" auto-grow label="坐落" placeholder="请输入坐落"></bit-input>
							<bit-input class="search-input" required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入购房人证件号码"></bit-input>
						</template>
						<template v-else>
							<bit-input v-if="versionType.indexOf('铜陵')>=0&&grInfo.dqdwlb == '有房家庭'" class="search-input" disabled :value="$store.getters['desensitize/isShowAll']?searchData.grqch:$desensitize.name(searchData.grqch,true)" auto-grow label="全称" placeholder="请输入购房人全称"></bit-input>
							<bit-input v-if="versionType.indexOf('铜陵')<0||grInfo.dqdwlb != '有房家庭'" class="search-input" required v-model="searchData.grqch" auto-grow label="全称" placeholder="请输入购房人全称"></bit-input>



							<bit-input v-if="versionType.indexOf('铜陵')>=0&&grInfo.dqdwlb == '有房家庭'" class="search-input" disabled :value="$store.getters['desensitize/isShowAll']?searchData.zjhm:$desensitize.idCard(searchData.zjhm,true)" auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
							<bit-input v-if="versionType.indexOf('铜陵')<0||grInfo.dqdwlb != '有房家庭'" class="search-input" required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>


							<bit-input class="search-input" required v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
							<bit-input v-if=" versionType.indexOf('铜陵') != -1" class="search-input" v-model="searchData.jyywzmzshm"  auto-grow label="备案号" placeholder="请输入备案号"></bit-input>
						</template>
					</template>
					<template v-else>
						<template v-if="ywdy.hddy.sjywmc.indexOf('注销')!=-1">
							<bit-input class="search-input" required v-model="searchData.grqch" auto-grow label="开发企业全称" placeholder="请输入开发企业全称"></bit-input>
							<bit-input class="search-input" required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
							<bit-input class="search-input" required v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
						</template>
						<template v-else>
							<template v-if="versionType.indexOf('铜陵')!=-1&&ywxh=='17011'">

							</template>
							<template v-else>
								<bit-input class="search-input" v-model="searchData.dwqch" auto-grow label="开发企业全称" placeholder="请输入开发企业全称"></bit-input>
								<bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
							</template>
						</template>
					</template>
					<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
						<v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
						搜索
					</v-btn>
				</div>
				<div class="r" v-if="$bit.isKFQYFn()=='是'">
					<template v-if="jfjfz">
						<template v-if="versionType.indexOf('延安')!=-1">
							<bit-input class="search-input" required v-model="searchData.jyywzmzshm" auto-grow label="合同号" placeholder="请输入合同号"></bit-input>
							<bit-input class="search-input" required v-model="searchData.zl" auto-grow label="坐落" placeholder="请输入坐落"></bit-input>
							<bit-input class="search-input" required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入购房人证件号码"></bit-input>
						</template>
						<template v-else>
							<bit-input class="search-input" required v-model="searchData.grqch" auto-grow label="全称" placeholder="请输入购房人全称"></bit-input>
							<bit-input class="search-input" required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
							<bit-input class="search-input" required v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
						</template>
						<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
							<v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
							搜索
						</v-btn>
					</template>
					<template v-else>
						<bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
						<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
							<v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
							搜索
						</v-btn>
					</template>
				</div>
			</div>
		</template>
		<!-- 多选 -->
		<template>
			<div ref="selectDiv" class="select-div">
				<v-switch v-if="!jfjfz&&!isMiddleman&&versionType.indexOf('盐城')!=-1&&listData.length>1&&ywdy.hddy.llywmc.indexOf('存量房')==-1" class="bit-list-switch" v-model="showSelect" label="住宅+车库(车位)" @change="headerFn"></v-switch>
			</div>
		</template>
		<!-- 查询结果 -->
		<template>
			<div ref="resultRef" class="result-div mt-1 mt-md-4 mt-lg-6">
				<v-data-table 
					class="bit-table-2" 
					ref="bitTable2Ref" 
					:headers="headers" 
					:items="listData" 
					:height="resultRefH-1" 
					item-key="uuid" 
					:mobile-breakpoint="959" 
					hide-default-footer 
					fixed-header 
					disable-pagination 
					disable-filtering 
					disable-sort 
					:show-select="showSelect" 
					:single-select="false" 
					v-model="selected" 
					v-tablePullLoading:[listLoad]="pullLoadingFn"
				>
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
				    <!-- 权利人列 -->
					<template v-slot:item.grqch="{ item }">
						<span v-if="$store.getters['desensitize/isShowAll']">{{ item.grqch }}</span>
						<span v-else>{{ $desensitize.name(item.grqch,true) }}</span>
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
				
					<!-- 备注 -->
					<template v-slot:item.bz="{ item }">
						<template>
							<span v-if="item.bz" style="color: #ff5252;">{{item.bz}}</span>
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
						<template v-if="showSelect">
							<span style="display: flex;justify-content: center;align-items: center;" v-if="jfjfz==1">{{ sfcjdyywFn('是', item) }}</span>
							<span style="display: flex;justify-content: center;align-items: center;" v-else-if="(item.ghyt+'').indexOf('住宅') != -1">{{ sfcjdyywFn('是', item) }}</span>
							<span style="display: flex;justify-content: center;align-items: center;" v-else>
								<!-- <v-radio-group class="bit-radio nowrap" v-model="item.sfcjdyyw" row>
									<v-radio label="是" value="是"></v-radio>
									<v-radio color="#ff5252" label="否" value="否" selected></v-radio>
								</v-radio-group> -->
								<bit-checkbox radio v-model="item.sfcjdyyw" :items="[{text:'是',value:'是'},{text:'否',value:'否',color:'#ff5252'}]"></bit-checkbox>
							</span>
						</template>
						<template v-else>
							<span style="display: flex;justify-content: center;align-items: center;">{{ sfcjdyywFn('是', item) }}</span>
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
		<div class="create-btn-div" v-if="!isMiddleman&&showSelect&&listData.length>0"><span class="create-btn" title="申请" @click.prevent="goApplyFn1(null)">申请</span></div>
		<!-- 按钮 -->
		<btn v-if="isMiddleman" ref="btn" :btnType="btnType"></btn>
		
	</div>
</template>

<script>
import btn from '@/components/modules/btn';
import { nameExit } from '@/pages/apply/name';
import { formRules } from '@/common/validate-rules.js';
export default {
	name: 'list_xf',
	components: {btn},
	data() {
		return {
			nameExit,
			formRules,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad:true,
			listLoad:true,
			resultRefH:0,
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
				jyywzmzsh:'',
				hdjdydm:''
			},
			btnType:{},
			zjrData:{},
			isMiddleman:false,
			isAgent:false,
			isAgentModel:false,
			jfjfz:false
		};
	},
	created() {
	},
	watch: {},
	async mounted() {
    this.searchData = this.$getSearch('list_xf')
		this.isLoad = true;
		let size = Math.ceil(window.innerHeight/50)+2;
		console.log('pagesize',size)
		this.pageData.pageSize = size>5?size:5;
		if(this.$route.query){
			if(this.$route.query.type=='middleman'){
				this.isMiddleman = true;
				this.showSelect = true;
			}else if(this.$route.query.type=='agent'){
				this.isAgent = true;
				this.showSelect = true;
			}
			if(+this.$route.query.jfjfz==1){
				this.jfjfz = true;
			}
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
				let url,dqdwlb;
				url = '/spxf/business/house/list';
				if(this.versionType.indexOf('延安')!=-1&&this.jfjfz){
					url = '/v1/business/getJfjfzList';
					dqdwlb = this.grInfo.dqdwlb;
				}else{
					if(this.jfjfz&&this.$bit.isKFQYFn()=='是'&&this.versionType.indexOf('铜陵')==-1){
						dqdwlb = '有房家庭';
					}else{
						dqdwlb = this.grInfo.dqdwlb;
					}
				}
				await this.$http.post(url, { ...this.searchData, ywxh: this.ywxh,...this.pageData,...{dqdwlb:dqdwlb,llywmc:this.ywdy.hddy.llywmc}},{bitload:false}).then(async res=>{
					this.listData = [...this.listData,...res.filter(val=>{val.uuid = this.$bit.uuid(); return val})];
					await this.$loading.hide();
					this.listLoad = false;
				})
			}
		},
		//初始化
		async init(){
			if (this.$route.query.ywxh) {
				await this.$loading.show();
				this.ywxh = this.$route.query.ywxh;
				console.log('初始化...')
				this.pageData.currPageNo = 1;
				this.listData = [];
				await this.getYwdyFn(async()=>{
					if(this.jfjfz){
						if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
							this.searchData.grqch = this.grInfo.grqch;
							this.searchData.zjhm = this.grInfo.zjhm;
							this.searchData.hdjdydm = '';
							//苏服办
							let ua = navigator.userAgent
							if(ua.indexOf('hanweb')!=-1){
								this.searchData.grqch=this.$bit.desensitizeName(this.searchData.grqch)
								this.searchData.zjhm=this.searchData.zjhm.replace(/^(.{6})(?:\w+)(.{4})$/,'\$1******\$2')
							}
						}else{
							this.searchData.grqch = '';
							this.searchData.zjhm = '';
							this.searchData.hdjdydm = '';
						}
					}else if(this.ywdy.hddy.sjywmc.indexOf('注销')!=-1){
						if(this.ywdy.hddy.hdczqllb=='抵押权'){
							this.searchData.grqch = '';
							this.searchData.zjhm = '';
							this.searchData.dqdwlb = '';
						}else{
							if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
								this.searchData.grqch = this.grInfo.grqch;
								this.searchData.zjhm = this.grInfo.zjhm;
								this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
							}else if(this.grInfo.dwinfo.dwlb.indexOf('开发企业')!=-1){
								this.searchData.grqch = this.grInfo.dwinfo.dwqch;
								this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
								this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
							}
						}
					}else{
						if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
							this.searchData.grqch = this.grInfo.grqch;
							this.searchData.zjhm = this.grInfo.zjhm;
							this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
						}else{
							this.searchData.grqch = this.grInfo.dwinfo.dwqch;
							this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
							this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
						}
					}
					this.headerFn();
					await this.getZJRDataFn(async ()=>{
						if(this.$route.query.ywxlxh&&+this.$route.query.ywxlxh==18297){
							this.btnTypeFn();
							return false
						}
						if(this.jfjfz){
							if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1&&this.versionType.indexOf('延安')==-1){
								await this.getListDataFn(true);
							}else{
								this.btnTypeFn();
							}
						}else{
							if(this.ywdy.hddy.sjywmc.indexOf('注销')!=-1){
								if(this.ywdy.hddy.hdczqllb=='抵押权'){
									this.btnTypeFn();
								}
							}else{
								await this.getListDataFn(true);
							}
						}
					})
				});
			}else{
				this.$confirm('业务序号不能为空!', [{ text: '知道了' }]);
				return false;
			}
		},
		//初始化header
		headerFn(){
			this.selected = [];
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
			console.log(8888,this.showSelect)
			if(!this.isMiddleman&&!this.showSelect){
				this.headers = [...this.headers,{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'btns' }];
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
		async getListDataFn(btnFn){
			let url,dqdwlb;
			url = '/spxf/business/house/list';
			if(this.versionType.indexOf('延安')!=-1&&this.jfjfz){
				url = '/v1/business/getJfjfzList';
				dqdwlb = this.grInfo.dqdwlb;
			}else{
				if(this.jfjfz&&this.$bit.isKFQYFn()=='是'&&this.versionType.indexOf('铜陵')==-1){
					dqdwlb = '有房家庭';
				}else{
					dqdwlb = this.grInfo.dqdwlb;
				}
			}
			
			await this.$http.post(url, { ...this.searchData, ywxh: this.ywxh,...this.pageData,...{dqdwlb:dqdwlb,llywmc:this.ywdy.hddy.llywmc}},{bitload:false}).then(async res=>{
				this.listData = res.filter(val=>{val.uuid = this.$bit.uuid(); return val});
				this.listLoad = false;
				if(res.length==0){
					this.$confirm('未查询到不动产信息,无法申请此业务!',[{
						text:'知道了',
					}])
				}
				if(btnFn){
					this.btnTypeFn();
				}else{
					this.isLoad = false;
					await this.$loading.hide();
				}	
			}).catch(async err=>{
				if(btnFn){
					this.btnTypeFn();
				}else{
					this.isLoad = false;
					await this.$loading.hide();
				}	
			})
			
		},
		//搜索
		async searchFn(){
			await document.activeElement.blur();
			//个人  输入了开发企业全称就得输入不动产单元号 
			// 个人 拆迁安置 必须输入 开发企业+不动产单元号
			if(this.versionType.indexOf('马鞍山')==-1){
				console.log(this.searchData)
				if(this.jfjfz){
					if(this.versionType.indexOf('延安')!=-1){
						if(!this.searchData.jyywzmzshm){
							await this.$message.warning('请输入合同号');
							return false;
						}
						if(!this.searchData.zl){
							await this.$message.warning('请输入坐落');
							return false;
						}
						if(!this.searchData.zjhm){
							await this.$message.warning('请输入购房人证件号码');
							return false;
						}
					}else{
						if(this.versionType.indexOf('宝鸡')!=-1&&!this.$bit.bitRulesValidateFn([
							{
								val:this.searchData.grqch,
								text:'全称',
								rules:this.formRules.nullableAndMaxLength(100)
							},
							{
								val:this.searchData.zjhm,
								text:'证件号码',
								rules:this.formRules.nullableAndMaxLength(50)
							},
							{
								val:this.searchData.hdjdydm,
								text:'不动产单元号',
								rules:this.formRules.nullableAndMaxLength(28)
							}
						])){
							await this.$loading.hide();
							return false;
						}
						if(!this.searchData.grqch){
							await this.$message.warning('请输入购房人全称');
							return false;
						}
						if(!this.searchData.zjhm){
							await this.$message.warning('请输入证件号码');
							return false;
						}
						if(!this.searchData.hdjdydm||this.searchData.hdjdydm.length!=28){
							await this.$message.warning('请输入28位不动产单元号');
							return false;
						}
					}	
				}else if(this.ywdy.hddy.sjywmc.indexOf('注销')!=-1){
					if(!this.searchData.grqch){
						await this.$message.warning('请输入开发企业全称');
						return false;
					}
					if(!this.searchData.zjhm){
						await this.$message.warning('请输入证件号码');
						return false;
					}
					if(!this.searchData.hdjdydm||this.searchData.hdjdydm.length!=28){
						await this.$message.warning('请输入28位不动产单元号');
						return false;
					}
				}else{
					if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
						if(this.$route.query.ywxlxh&&+this.$route.query.ywxlxh==18297){
							if(!this.searchData.dwqch){
								await this.$message.warning('请输入开发企业名称');
								return false;
							}
							if(!this.searchData.hdjdydm||this.searchData.hdjdydm.length!=28){
								await this.$message.warning('请输入28位不动产单元号');
								return false;
							}
						}else{
							if(this.searchData.dwqch){
								if(!this.searchData.hdjdydm||this.searchData.hdjdydm.length!=28){
									await this.$message.warning('请输入28位不动产单元号');
									return false;
								}
							}
						}
					}
				} 
			}
			await this.$loading.show()
      this.$setSearch('list_xf',this.searchData)
			this.pageData.currPageNo = 1;
			this.selected = [];
			await this.getListDataFn()
		},
		//申请业务
		async goApplyFn(item,callback){
			if (callback == void 0) {
				callback = false;
			}
			let yzData = {};
			yzData.ywxh = this.ywxh;
			yzData.fwxx = [
				{
					...item
				}
			];
			//判断能否做业务
			if (item.infoComplete && item.infoComplete == true){
				if(this.ywdy.hddy.sjywmc.indexOf('抵(买卖)')!=-1){
					item.sfcjdyyw = '是';
				}
				await this.$http.post('/v2/business/validateCanDone', yzData).then(async res=>{
					console.log(callback)
					if(callback){
						callback();
					}else{
						if(this.$route.query.ywxlxh){
							this.$bit.router.push(`/applyzy_xf?ywxlxh=${this.$route.query.ywxlxh}`, { ywxh: this.ywxh, ...this.searchData, houseArr: [item] }, true);
						}else{
							this.$bit.router.push('/applyzy_xf', { ywxh: this.ywxh, ...this.searchData, houseArr: [item] }, true);
						}
					}	
				})	
			}else{
				await this.$confirm(`${item.infoCompleteTips}`, [{ text: '知道了' }]);
			}
		},
		//申请多套
		async goApplyFn1(callback) {
			if (callback == void 0) {
				callback = false;
			}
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
						if(this.jfjfz){
							await this.$loading.show();
							await this.jfjfzCreateYWBBHFn();
						}else if(callback){
							callback();
						}else{
							this.$bit.router.push('/applyzy_xf', { ywxh: this.ywxh, ...this.searchData,...this.selected[0], houseArr: this.selected }, true);
						}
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
		//按钮判断
		btnTypeFn(){
			if(this.isMiddleman){
				this.btnType = {
					backFn:'否',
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
								console.log(this.selected);
								if(this.selected.length==1){
									await this.goApplyFn(this.selected[0],async ()=>{
										await this.$loading.show();
										await this.middlemanCreateYWBBHFn();
									});
								}else if(this.selected.length>1){
									await this.goApplyFn1(async ()=>{
										await this.$loading.show();
										await this.middlemanCreateYWBBHFn();
									});
								}	
							}
						}
					]
				}
			}
			
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let tipDivHeight = (this.$refs.tipDiv&&this.$refs.tipDiv.offsetHeight)?this.$refs.tipDiv.offsetHeight:0;
				let btnHeight = (this.$refs.btn&&this.$refs.btn.$el.offsetHeight)?this.$refs.btn.$el.offsetHeight:0;
				let searchDivHeight = (this.$refs.searchDiv&&this.$refs.searchDiv.offsetHeight)?this.$refs.searchDiv.offsetHeight:0;
				let selectDivHeight = (this.$refs.selectDiv&&this.$refs.selectDiv.offsetHeight)?this.$refs.selectDiv.offsetHeight:0;
				console.log(tipDivHeight,searchDivHeight,selectDivHeight,btnHeight);
				this.$refs.resultRef.style.height = `calc(100% - ${btnHeight + tipDivHeight + searchDivHeight + selectDivHeight + 12}px)`;
				this.resultRefH = this.$refs.resultRef.offsetHeight;
			},0)
			this.$loading.hide();
		},
		//获取经纪人信息
		async getZJRDataFn(callback){
			if(this.isMiddleman){
				await this.$http.post('/v2/business/getInfoByToken', { tokenInfo:this.$route.query.tokenInfo},{bitload:false}).then(async res=>{
					this.zjrData = res;
					if (callback) {
						callback();
					}
				})
			}else{
				if (callback) {
					callback();
				}
			}	
		},
		//中介生成业务
		async middlemanCreateYWBBHFn(){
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
			for (var index = 0; index < this.selected.length; index++) {
				let val = this.selected[index];
				let url,dqdwlb;
				url = '/spxf/business/house/info';
				if(this.versionType.indexOf('延安')!=-1&&this.jfjfz){
					url = '/v1/business/getJfjfzDetail';
					dqdwlb = this.grInfo.dqdwlb;
				}else{
					if(this.jfjfz&&this.$bit.isKFQYFn()=='是'&&this.versionType.indexOf('铜陵')==-1){
						dqdwlb = '有房家庭';
					}else{
						dqdwlb = this.grInfo.dqdwlb;
					}
				}
				let data = {ywxh: this.ywxh,...val,...{dqdwlb:dqdwlb,llywmc:this.ywdy.hddy.llywmc}};
				await this.$http.post(url,data,{bitload:false}).then(async res => {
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
										await this.$bit.router.replace('/list_history');
									}}])
								}
							})
						});
					})
					.catch(async err => {
						await this.$loading.hide();
					});
			}
		},
		//交房即发证生成业务
		async jfjfzCreateYWBBHFn(){
			let zjrObj = null;
			//判断登录人是否是将登权利人
			if(this.isAgent){
				zjrObj = {
					dwlb:this.grInfo.dwinfo.dwlb,
					dwqch:this.grInfo.dwinfo.dwqch,
					dwxh:this.grInfo.dwinfo.dwxh,
					grqch: this.grInfo.grqch,
					grxh: this.grInfo.grxh,
					zjhm: this.grInfo.zjhm,
					zjlb: this.grInfo.zjlb,
					zjrlb:'代理人'
				}
			}
			for (var index = 0; index < this.selected.length; index++) {
				let val = this.selected[index];	
				let url,dqdwlb;
				url = '/spxf/business/house/info';
				if(this.versionType.indexOf('延安')!=-1&&this.jfjfz){
					url = '/v1/business/getJfjfzDetail';
					dqdwlb = this.grInfo.dqdwlb;
				}else{
					if(this.jfjfz&&this.$bit.isKFQYFn()=='是'&&this.versionType.indexOf('铜陵')==-1){
						dqdwlb = '有房家庭';
					}else{
						dqdwlb = this.grInfo.dqdwlb;
					}
				}
				let data = {ywxh: this.ywxh,...val,...{dqdwlb:dqdwlb,llywmc:this.ywdy.hddy.llywmc},xfcxtj:this.searchData};
				await this.$http.post(url,data,{bitload:false}).then(async res => {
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
						//交房即发证
						if(+this.jfjfz==1){
							indexModulesData.hd.jfjfz = '是';
						}
						//获取联系信息
						await this.$bit.getLxxxFn(indexModulesData,this.ywdy.hddy).then(async (resModulesData) => {
							indexModulesData = resModulesData;
							//添加当前人为代理人...
							if(this.zjrData&&this.$bit.isJDFn(indexModulesData,this.ywdy.hddy)!='是'){
								indexModulesData.zjr.push(zjrObj);
							}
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
									await this.$bit.router.push('/detail_xf', { ywbh: this.ywbh, ywxh: this.ywxh })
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
};
</script>

<style lang="scss" scoped>
.page-list{
	width: 100%;
	height: 100%;
	overflow: hidden;
}
.tip-div{
	padding:0 16px;
	text-align: center;
	line-height: 20px;
	span{
		display: block;
	}
}
.result-div{
	width: 100%;
	overflow: hidden;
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
