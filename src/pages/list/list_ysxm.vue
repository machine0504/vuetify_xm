<template>
	<div class="page-list px-4 py-3" v-if="!isLoad">
		
		<!-- 查询结果 -->
		<template>
			<div ref="resultDiv" class="result-div mt-1 mt-md-4 mt-lg-8" v-pullLoading:[listLoad]="pullLoadingFn">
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
					:single-select="false"
					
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
</template>

<script>
import btn from '@/components/modules/btn';
import { nameExit } from '@/pages/apply/name';
export default {
	name: 'list_ysxm',
	components: {},
	data() {
		return {
			nameExit,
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
			ywxh:'',
			ywdy:{},
			searchData:{
				grqch:'',
				dqdwlb:'',
				zjhm:'',
				zl:''
			},
			btnType:{}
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
				await this.$http.post('/getJsxmList', { ...this.pageData}).then(async res=>{
					this.listData = res.jsxmList.filter(val=>{val.uuid = this.$bit.uuid(); return val});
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
				this.listData = [];
				this.pageData.currPageNo = 1;
				console.log('初始化...')
				await this.getYwdyFn(async()=>{
					this.headerFn();
					await this.getListDataFn(true);
				});
			}else{
				this.$confirm('业务序号不能为空!', [{ text: '知道了' }]);
				return false;
			}
		},
		//初始化header
		headerFn(){
			this.headers = [
				{ text: '开发企业', align: 'center', sortable: false, class: 'bit-table-header', value: 'kfqy' },
				{ text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'xmzl' },
				{ text: '项目名称', align: 'center', sortable: false, class: 'bit-table-header', value: 'xmmc' },
				{ text: '建筑面积', align: 'center', sortable: false, class: 'bit-table-header', value: 'jzmj' },
				{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', value: 'btns' }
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
		async getListDataFn(btnFn){
			await this.$http.post('/getJsxmList', { ...this.pageData}).then(async res=>{
				this.listData = res.jsxmList.filter(val=>{val.uuid = this.$bit.uuid(); return val});
				console.log(this.listData,this.pageData.pageSize)
				this.listLoad = false;
				if(btnFn){
					this.btnTypeFn();
				}else{
					this.isLoad = false;
					await this.$loading.hide();
				}
			})
		},
		//申请业务
		async goApplyFn(item,callback){
			let aaa = {};
			aaa.jsydghxkzh = item.jsydghxkzh;
			aaa.tdsyqzh = item.tdsyqzh;
			aaa.bcxslzsztdzsh = item.bcxslzsztdzsh;
			aaa.jsgcghxkzh = item.jsgcghxkzh;
			aaa.jzgcsgxkzh = item.jzgcsgxkzh;
			aaa.xmmc = item.xmmc;
			aaa.lh = item.lh;
			aaa.jsfs = item.jsfs;
			aaa.xmtgm = item.xmtgm;
			aaa.gabzmph = item.gabzmph;
			aaa.xmzl = item.xmzl;
			aaa.zdmj = item.zdmj;
			aaa.jzmj = item.jzmj;
			aaa.zzs = item.zzs;
			aaa.rjl = item.rjl;
			aaa.lhl = item.lhl;
			aaa.tdsyqqdfs = item.tdsyqqdfs;
			aaa.tdyt = item.tdyt;
			aaa.tdsynx = item.tdsynx;
			aaa.kgrq = item.kgrq;
			aaa.jgrq = item.jgrq;
			this.$bit.router.push('/list_yslpb',{ywxh: this.ywxh,jsxmxh:item.xh, jsxmxx:aaa},true)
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
.checkbox{
	width:120px;
	height: 32px;
	box-sizing: border-box;
	.checkbox-item{
          width: 60px;
		  height: 32px;
		  float: left;
		  line-height: 32px;
		  font-size: 14px;
		  text-align: right;
		  position: relative;
		  .checkbox-gou{
			  position:absolute;
			  top: 6px;
			  left: 20px;
			  width: 20px;
			  height: 20px;
			  border: 1px solid #000;
			  box-sizing: border-box;
			  float: left;
			  display: flex;
			  justify-content: center;
			  align-items: center;
			  background: cornflowerblue;
			  .checkbox-showgou{
				    width: 6px;
                    height: 12px !important;
                    border-color: white;
                    border-style: solid;
                    border-width: 0 2px 2px 0;
                    transform: rotate(45deg);
			  }
		  }
	}
	
}
.containertest {
     width: 8px;
     height: 16px !important;
     border-color: white;
     border-style: solid;
     border-width: 0 2px 2px 0;
     transform: rotate(45deg);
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
