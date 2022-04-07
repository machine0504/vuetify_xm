<template>
	<div class="page-list px-4 py-3" v-if="!isLoad">
		<!-- 查询 -->
		<template>
			<div class="search-div" ref="searchDiv">
				<div class="r">
					<template>
						<bit-input class="search-input" required v-model="searchData.msr" auto-grow label="全称" placeholder="请输入购房人全称"></bit-input>
						<bit-input class="search-input" required v-model="searchData.msrzjhm" auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
						<bit-input class="search-input" required v-model="searchData.zl" auto-grow label="坐落" placeholder="请输入坐落"></bit-input>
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
			<div ref="resultDiv" class="result-div mt-1 mt-md-4 mt-lg-6" v-pullLoading:[listLoad]="pullLoadingFn">
				<v-data-table
					class="bit-table"
					:headers="headers"
					:items="listData"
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
				>
					<template v-slot:header.data-table-select></template>
					<!-- 按钮 -->
					
				
				
				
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
		<v-btn v-if="listData.length > 0" color="blue darken-3" class="btn_fab_r_2" fab fixed dark right bottom @click="exportExcel()">
			导出
		</v-btn>
	</div>
</template>

<script>
export default {
	name: 'list_xf',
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
				msr:'',
				msrzjhm:'',
				zl:'',
			},
			btnType:{},
			zjrData:{},
			isMiddleman:false,
			isAgent:false,
			isAgentModel:false
		};
	},
	created() {},
	watch: {},
	async mounted() {
		this.isLoad = true;
		let size = Math.ceil(window.innerHeight/50)+2;
		console.log('pagesize',size)
		this.pageData.pageSize = size>5?size:5;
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
				url = '/bms/search/queryNingJinExport';
			
				await this.$http.post(url, { ...this.searchData}).then(async res=>{
					this.listData = [...this.listData,...res.filter(val=>{val.uuid = this.$bit.uuid(); return val})];
					await this.$loading.hide();
					this.listLoad = false;
				})
			}
		},
		//初始化
		async init(){
			await this.$loading.show();
			this.ywxh = this.$route.query.ywxh;
			console.log('初始化...')
			this.pageData.currPageNo = 1;
			this.listData = [];
			this.headerFn();
			this.btnTypeFn();
		},
		//初始化header
		headerFn(){
			this.selected = [];
				this.headers = [
					{ text: '开发企业', align: 'center', sortable: false, class: 'bit-table-header', value: 'kfqy' },
					{ text: '项目名称', align: 'center', sortable: false, class: 'bit-table-header', value: 'xqmc' },
					{ text: '合同编号', align: 'center', sortable: false, class: 'bit-table-header', value: 'htbh' },
					{ text: '房屋用途', align: 'center', sortable: false, class: 'bit-table-header', value: 'fwyt' },
					{ text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
				];
		},
		//获取数据 
		async getListDataFn(btnFn){
			let url,dqdwlb;
			url = '/bms/search/queryNingJinExport';
			await this.$http.post(url, { ...this.searchData} ).then(async res=>{
				this.listData = res;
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
			})
			
		},
		//搜索
		async searchFn(){
			await document.activeElement.blur();
			await this.$loading.show()
			this.pageData.currPageNo = 1;
			this.selected = [];
			await this.getListDataFn()
		},
		//按钮判断
		btnTypeFn(){
			
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let tipDivHeight = (this.$refs.tipDiv&&this.$refs.tipDiv.offsetHeight)?this.$refs.tipDiv.offsetHeight:0;
				let btnHeight = (this.$refs.btn&&this.$refs.btn.$el.offsetHeight)?this.$refs.btn.$el.offsetHeight:0;
				let searchDivHeight = (this.$refs.searchDiv&&this.$refs.searchDiv.offsetHeight)?this.$refs.searchDiv.offsetHeight:0;
				let selectDivHeight = (this.$refs.selectDiv&&this.$refs.selectDiv.offsetHeight)?this.$refs.selectDiv.offsetHeight:0;
				console.log(tipDivHeight,searchDivHeight,selectDivHeight,btnHeight);
				this.$refs.resultDiv.style.height = `calc(100% - ${btnHeight+tipDivHeight+searchDivHeight+selectDivHeight+12}px)`;
			},0)
			this.$loading.hide();
		},
		exportExcel(){
			let zxh = '盐都区'
			this.allurl = `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=51472`
			if (this.searchData.msr) {
				this.allurl += `_msr:${this.searchData.msr}`
			} else {
				this.allurl += `_msr:`
			}
			if (this.searchData.msrzjhm) {
				this.allurl += `_msrzjhm:${this.searchData.msrzjhm}`
			} else {
				this.allurl += `_msrzjhm:`
			}
			if (this.searchData.zl) {
				this.allurl += `_zl:${this.searchData.zl}`
			} else {
				this.allurl += `_zl:`
			}
			console.log(this.allurl);
			this.systemJudge();
		},
		systemJudge(){
			function checkMobile() {
				var pda_user_agent_list = new Array("2.0 MMP", "240320", "AvantGo", "BlackBerry", "Blazer",
						"Cellphone", "Danger", "DoCoMo", "Elaine/3.0", "EudoraWeb", "hiptop", "IEMobile", "KYOCERA/WX310K", "LG/U990",
						"MIDP-2.0", "MMEF20", "MOT-V", "NetFront", "Newt", "Nintendo Wii", "Nitro", "Nokia",
						"Opera Mini", "Opera Mobi",
						"Palm", "Playstation Portable", "portalmmm", "Proxinet", "ProxiNet",
						"SHARP-TQ-GX10", "Small", "SonyEricsson", "Symbian OS", "SymbianOS", "TS21i-10", "UP.Browser", "UP.Link",
						"Windows CE", "WinWAP", "Android", "iPhone", "iPod", "iPad", "Windows Phone", "HTC"/*, "GTB"*/);
				var pda_app_name_list = new Array("Microsoft Pocket Internet Explorer");
				var user_agent = navigator.userAgent.toString();
				for (let i = 0; i < pda_user_agent_list.length; i++) {
					if (user_agent.indexOf(pda_user_agent_list[i]) >= 0) {
						return true;
					}
				}
				var appName = navigator.appName.toString();
				for (let i = 0; i < pda_app_name_list.length; i++) {
					if (user_agent.indexOf(pda_app_name_list[i]) >= 0) {
						return true;
					}
				}
				return false;
			}
			if (checkMobile()) {
				//移动端------
				let u = navigator.userAgent;
				let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
				let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
				if(isAndroid){
					//这个是安卓操作系统
					window.location.href = this.allurl;
				}
				if(isIOS){
				  //这个是ios操作系统
				  this.dialog_xiazai = true;//使用复制链接的方法
				}
			}else {
				//pc端------------
				window.open(this.allurl);
			}
		},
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
