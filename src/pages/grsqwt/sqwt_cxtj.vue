<template>
	<div class="page-list px-4 py-3" >
		<!-- 查询 -->
		<template>
			<div class="bit-title">
			  <bit-title title="皖信签接口调用统计"></bit-title>
			</div>	
		</template>
		<template>
			<div class="search-div">
				<div class="r">
					<template>
						<v-row >
							  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								  <bit-select label="接口类型" :noDefault='true'  v-model="searchData.jklx" :items="jklx" item-text="dickey" 
								item-value="dicvalue" ></bit-select>
							  </v-col>
							  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								  <bit-date label="开始时间" auto-grow v-model="searchData.startDate" :today="false"></bit-date>
							  </v-col>
							  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								  <bit-date label="结束时间" auto-grow v-model="searchData.endDate" :today="false"></bit-date>
							  </v-col>
							  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							  	  <bit-input   class="search-input" v-model="zdqcs" disabled  label="总调取次数"  auto-grow  ></bit-input>
							  </v-col>
						</v-row>
					</template>
					<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
						<v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
						查询
					</v-btn>
					<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="exportExcel">
						<v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
						导出
					</v-btn>
				</div>
			</div>
		</template>
		<!-- 查询结果 -->
		<template>
			<div  class="result-div mt-1 mt-md-4 mt-lg-8">
				<v-data-table  ref='scroll'
					class="bit-table"
					:headers="headers"
					:items="listData"
					:height="resultRefH-1"
					:mobile-breakpoint="959"
					@scroll="watchsrcoll"
					hide-default-footer
					fixed-header
					disable-pagination
					disable-filtering
					disable-sort
					v-tablePullLoading:[listLoad]="pullLoadingFn"
				>
				 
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
</template>

<script>
import {http_no_response} from '@/common/http'
export default {
	name: 'sqwt_cxtj',
	components: {},
	inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
	data() {
		return {
			isLoad:true,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			pageData:{
				currPageNo: 1, //当前页
				pageSize: 10000, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
			zdqcs:null,
			resultRefH: 0,
			listLoad: false,
			headers: [],
			listData:[],
			dataHeight:[],
			searchData:{
				jklx:"",
				startDate:"",
				endDate:"" 
			},
			jklx:[{dickey:'电子签章',dicvalue:'电子签章'},
				{dickey:'电子签名',dicvalue:'电子签名'},
				{dickey:'视频认证',dicvalue:'视频认证'}
			]
		};
	},
	created() {
		
	},
	watch: {
		startDate(val, oldVal) {
		      if (this.searchData.endDate) {
		        if (new Date(val).getTime() > new Date(this.searchData.endDate).getTime()) {
		          this.$nextTick(() => {
		            this.searchData.startDate = oldVal
		            this.$confirm(`开始时间不能晚于结束时间!`, [{ text: '知道了' }]);
		          })
		        }
		      }
		    },
		endDate(val, oldVal) {
		  if (this.searchData.startDate) {
			if (new Date(val).getTime() < new Date(this.searchData.startDate).getTime()) {
			  this.$nextTick(() => {
				this.searchData.endDate = oldVal
				this.$confirm(`结束时间不能早于开始时间!`, [{ text: '知道了' }]);
			  })
			}
		  }
		}
	},
	async mounted() {
		await this.init();
	},
	async beforeRouteEnter(to, from, next) {
		next();
	},
	methods: {
		//滚动时的方法监听
		watchsrcoll(){
			let odivArr = document.querySelectorAll('.lighten-5')
			if(odivArr.length!=this.dataHeight.length){
				this.dataHeight = []
				let showheight = 0
		        odivArr.forEach(div=>{
					showheight = div.offsetHeight +24 + showheight
					this.dataHeight.push(showheight )
				})
			}
			for(let i=0;i<this.dataHeight.length;i++ ){
				if(this.$refs.scroll.scrollTop+100<this.dataHeight[i]){
					this.pageInfoIndex = i+1
					break
				}
			}
			
		},
		//上拉加载
		async pullLoadingFn() {
		  if (!this.listLoad) {
		    await document.activeElement.blur();
		    await this.$loading.show()
		    this.listLoad = true;
		    this.pageData.currPageNo++;
		    await this.getListDataFn();
		  }
		},
		//初始化
		async init(){
			this.listData = [];
			this.headerFn();
			//this.getListDataFn();
		},
		//初始化header
		headerFn(){
			this.headers = [
					{ text: '序号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'xh' },
					{ text: '接口类型', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'jklx' },
					{ text: '业务编号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywbh' },
					{ text: '调用时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'dysj' },
					/* { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '25%', value: 'dysj' } */
				];
		},
		//获取数据
		async getListDataFn(callback){
			let getData = {
				rows: this.pageData.pageSize,
				page: this.pageData.currPageNo,
				query: {
					...this.searchData
				}
			}
			await this.$loading.show();
			await this.$http.post("/sqwtjktj/sqwtjkTongJi", getData).then(async res => {
					this.listData = [];
					this.zdqcs=res.rows.length;
					if (res.rows.length > 0) {
						this.listData = res.rows;
						this.listData.forEach(item => {
						  if (item.dysj.indexOf('T')) {
						    item.dysj = this.$bit.bitDateFormat(item.dysj)
						  }
						})
						this.pageData.pageSize = +res.pageSize;
						this.pageData.currPageNo = +res.currPageNo;
						this.pageData.pageTotal = +res.pageTotal;
						this.pageData.total = +res.total;
						this.isLoad = false;
						await this.$loading.hide();
					} else {
						this.isLoad = false;
						await this.$loading.hide();
					}
				}).catch(err => {
					this.isLoad = false;
				});
		},
		//搜索
		async searchFn(){
			await document.activeElement.blur();
			await this.$loading.show()
			this.pageData.currPageNo = 1;
			await this.getListDataFn()
		},
		exportExcel() {
		  this.$loading.show()
		  let getData = {
		  	rows: this.pageData.pageSize,
		  	page: this.pageData.currPageNo,
			tempid:"70",
		  	query: {
		  		...this.searchData
		  	}
		  }
		  http_no_response.post('/export/preExcel',getData).then(res=>{
		  	this.fileInfo ={fileuuid:res.data.fileuuid} 
			this.exportfile();
		  	this.$loading.hide()
		  })
		},
		exportfile(){
		    if(this.fileInfo.fileuuid!=''&&this.fileInfo.fileuuid!=null&&this.fileInfo.fileuuid!=undefined){
		        this.$loading.show()
				let  tempid="70";
		        http_no_response.get(`/export/downloadExcelAfterQuery?fileuuid=${this.fileInfo.fileuuid}&filename=${this.fileInfo.fileuuid}&tempid=${"70"}`,{responseType: 'arraybuffer'}).then(res=>{
		            let blob =  new Blob([res.data],{ type: 'application/vnd.ms-excel;charset=utf-8;'})
		            let objectUrl = URL.createObjectURL(blob);
		            let aLink =  document.createElement('a');//新添加的  尝试
		            let evt = document.createEvent("HTMLEvents");
		            evt.initEvent("click",true,true);
		            aLink.download = this.fileInfo.fileuuid;//新添加的  尝试
		            aLink.href= objectUrl;
		            aLink.click() 
		            this.$loading.hide()
		        })
		    }else{
		         this.$message.error('生成报表数据出错，请重试！')
		    }
		},
	    systemJudge() {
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
			if (isAndroid) {
			  //这个是安卓操作系统
			  window.location.href = this.allurl;
			}
			if (isIOS) {
			  //这个是ios操作系统
			  this.dialog_xiazai = true;//使用复制链接的方法
			}
		  } else {
			//pc端------------
			window.open(this.allurl);
		  }
		}
		
	}
};
</script>

<style lang="scss" scoped>
	.create-btn-div {
		position: fixed;
		right: 60px;
		bottom: 30px;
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
.bit-table{
    width: 100%;
	
	overflow-y: auto;
    padding-bottom:40px ;
	padding-top:20px ;
}
.bit-table::-webkit-scrollbar {
  display: none;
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
