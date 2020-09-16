<template>
	<div class="page-list pa-4" v-if="!isLoad">
		<div class="list-div">
			<!-- 房屋列表 -->
			<template v-if="dataList.length>0">
				<v-card class="mb-5" v-for="(list,index) in dataList" :key="'index1_'+index">
					<v-card-text class="pa-2 pb-3">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="权利人" v-model="list.grqch"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="建筑面积" v-model="list.jzmj" suffix="㎡"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="是否抵押" :color-red="list.sfdy=='是'" v-model="list.sfdy"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="是否查封" :color-red="list.sfcf=='是'" v-model="list.sfcf"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="8">
								<bit-input disabled auto-grow label="坐落" v-model="list.zl"></bit-input>
							</v-col>
						</v-row>
						<div class="btn-div mt-2" style="display: flex;justify-content: flex-end;align-items: center;flex-wrap: nowrap;padding:0 26px;">
							<template v-if="+list.tz==-1">
								<v-btn class="ml-3" color="primary" @click="goApplyFn(list)">申请</v-btn>
							</template>
							<template v-if="+list.tz==0">
								<v-btn class="ml-3" color="primary" @click="goProcessFn(list)">进度</v-btn>
								<v-btn class="ml-3" color="primary" @click="goDetailFn(list)">详情</v-btn>
							</template>
						</div>
					</v-card-text>
				</v-card>
			</template>
			<!-- 历史记录 -->
			<template v-if="recordList.length>0">
				<v-card class="mb-5" v-for="(record,index) in recordList" :key="'index2_'+index">
					<v-card-text class="pa-2 pb-3">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="业务编号" v-model="record.ywbh"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="当前步骤" v-model="record.hdmc"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="业务名称" v-model="record.sjywmc"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="创建时间" v-model="record.cjsj"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="8">
								<bit-input disabled auto-grow label="坐落" v-model="record.zl"></bit-input>
							</v-col>
						</v-row>
						<div class="btn-div mt-2" style="display: flex;justify-content: flex-end;align-items: center;flex-wrap: nowrap;padding:0 26px;">
							<template v-if="record.hdmc=='申请'&&record.cjrxh==grInfo.grxh">
								<v-btn class="ml-3" color="error" @click="revokeFn(record)">取消申请</v-btn>
							</template>
							<v-btn class="ml-3" color="primary" @click="goProcessFn(record)">进度</v-btn>
							<v-btn class="ml-3" color="primary" @click="goDetailFn(record)">详情</v-btn>
						</div>
					</v-card-text>
				</v-card>
			</template>
			<template v-if="dataList.length==0&&recordList.length==0">
				<bit-empty tip=""></bit-empty>
			</template>
		</div>
	</div>
</template>

<script>
export default {
	name: 'list',
	components: {},
	data() {
		return {
			isLoad:true,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			ywxh:null,
			ywdy:null,
			keyword:{},
			currPageNo: 1, //当前页
			pageSize: 10000, //每页显示多少
			pageTotal: 0, //总页数
			total: 0, //总数
			recordList:[],//历史记录
			dataList:[],//存量房列表
			ignoreLb:['经纪企业','住建/房管','资规局','法院']
		};
	},
	async mounted() {
		await this.init();
	},
	async beforeRouteEnter(to, from, next) {
		next();
	},
	methods: {
		//初始化
		async init(){
			this.recordList = [];
			this.dataList = [];
			if (this.$route.query.ywxh){
				this.ywxh = this.$route.query.ywxh;
				await this.getYwdyFn(async ()=>{
					await this.getFDataFn();
					await this.getRecordListFn();
				})
			}else{
				await this.$loading.hide();
				await this.$confirm('_f:ywxh不存在!',[{text:'知道了'}])
			}
		},
		
		//根据业务序号和获取ywdy
		async getYwdyFn(callback) {
			await this.$loading.show();
			await this.$api.getYwdy({ywmcxh: this.ywxh}).then(async res => {
					this.ywdy = res;
					if(callback){callback()}
				});
		},
		//获取房列表
		async getFDataFn(callback){
			let searchObj={};
			if(this.grInfo.dwinfo){
				searchObj = {
					grqch:this.grInfo.dwinfo.dwqch,
					zjhm:this.grInfo.dwinfo.zjhm,
					djywzmzsh:"",
					zl:""
				}
			}else{
				searchObj = {
					grqch:this.grInfo.grqch,
					zjhm:this.grInfo.zjhm,
					djywzmzsh:"",
					zl:""
				}
			}
			await this.$api.getClfList({ ywxh:this.ywxh,houseType:'存量房',...searchObj}).then(async res=>{
				this.dataList = res;
				if(callback){
					callback()
				}else{
					this.isLoad = false;
					await this.$loading.hide();
				}
			}).catch(err => {
				this.isLoad = false;
			});
		},
		//获取历史记录
		async getRecordListFn(){
			let gridData = gridData = {
				rows: this.pageSize,
				page: this.currPageNo,
				query:{
					ywxh:this.ywxh,
					type: 1,
				}
			};
			await this.$api.getHandleBussDataList(gridData).then(async res=>{
				this.recordList = res.rows;
				this.isLoad = false;
				await this.$loading.hide();
			}).catch(async err=>{
				this.isLoad = false;
				await this.$loading.hide();
			})
		},
		//申请
		async goApplyFn(item){
			let path ;
			if(this.ywdy.hddy.hdbgdnr.indexOf("转移") != -1){
			    if(this.ignoreLb.includes(this.grInfo.dqdwlb)){
			    	path = "/applyzy_gov";//转移 政府
			    }else{
			    	path = "/applyzy_self";//转移 自行成交
			    } 
			}else if(this.ywdy.hddy.hdbgdnr.indexOf("更名") != -1){
			    path = "/applygrm";//更名
			}else if(this.ywdy.hddy.hdbgdnr.indexOf("更物") != -1){
			    path = "/applygw";//更物
			}else if(this.ywdy.hddy.hdbgdnr.indexOf("更内容") != -1){
			    path = "/applygnr";//更内容
			}
			//验证是否可申请业务
			let yzData = {};
			yzData.ywxh = this.ywxh;
			yzData.fwxx = [{
				hxh:item.hxh?item.hxh:'',
				fbm:item.fbm,
				bdcdyh:item.hdjdydm
			}];
			if(item.infoComplete&&item.infoComplete==true){
				await this.$http.post("/v2/business/validateCanDone", yzData).then(async res=>{
					let pathData = {};
					if(this.grInfo.dwinfo){
						pathData = {
							grqch:this.grInfo.dwinfo.dwqch,
							zjhm:this.grInfo.dwinfo.zjhm,
							djywzmzsh:"",
							zl:"",
							ywxh:this.ywxh,
							hdjdydm:item.hdjdydm?item.hdjdydm:'',
							hxh:item.hxh?item.hxh:'',
							fbm:item.fbm?item.fbm:''
						}
					}else{
						pathData = {
							grqch:this.grInfo.grqch,
							zjhm:this.grInfo.zjhm,
							djywzmzsh:"",
							zl:"",
							ywxh:this.ywxh,
							hdjdydm:item.hdjdydm?item.hdjdydm:'',
							hxh:item.hxh?item.hxh:'',
							fbm:item.fbm?item.fbm:''
						}
					}
					this.$bit.router.push(path,pathData);
				})
			}else{
				await this.$confirm(`${item.infoCompleteTips}`,[{text:'知道了'}])
			}
		},
		//流程进度
		goProcessFn(item) {
			if(this.ywdy.hddy.xtmc=='一体化'){
				this.$bit.router.push('/process', { ywbh: item.ywbh?item.ywbh:item.ywbm, ywxh: this.ywxh });
			}else{
				this.$bit.router.push('/ctt/yw/pubyw/process', { ywbh: item.ywbh?item.ywbh:item.ywbm, ywxh: this.ywxh });
			}	
		},
		//详情
		async goDetailFn(item) {
			if(this.ywdy.hddy.llywmc.indexOf('许可')!=-1){
				this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh?item.ywbh:item.ywbm, ywxh: this.ywxh });
			}else{
				this.$bit.router.push('/detail', { ywbh: item.ywbh?item.ywbh:item.ywbm, ywxh: this.ywxh });
			}
		},
		//撤销
		async revokeFn(item){
			await this.$confirm(`确定要取消业务编号:${item.ywbh} 的申请?`,[{text:'暂不取消'},{text:'取消申请',onPress:async ()=>{
				await this.$loading.show();
				await this.$api.ywCancel(item).then(async res=>{
					await this.$loading.hide();
					await this.init();
				})
			}}]);
		}	
	}
};
</script>

<style lang="scss" scoped>

</style>
