<template>
	<div class="page-list" v-if="!isLoad">
		<!-- 提示信息 -->
		<template>
			<div class="tip-div" ref="tipDiv">
			</div>
		</template>
		<!-- 查询 -->
		<template>
			<div class="search-div" ref="searchDiv" >
				<div class="r" v-if="this.versionType.indexOf('重庆')<0">
					<bit-input class="search-input" v-if='false' required v-model="searchData.grqch" auto-grow label="全称" placeholder="请输入全称"></bit-input>
					<bit-input class="search-input" v-if='false' required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
					<!-- <bit-input class="search-input" required v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input> -->
					<bit-input class="search-input" required v-model="searchData.djywzmzshm" auto-grow label="所有权证号" placeholder="所有权证号"></bit-input>
					<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
						<v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
						搜索
					</v-btn>
				</div>
				<qzhSearch v-if="this.versionType.indexOf('重庆')>=0" @qzhSearchClicj='searchClick'></qzhSearch>
			</div>
		</template>
		<!-- 查询结果 -->
		<template>
			<div ref="resultDiv" class="result-div mt-1 mt-md-4 " v-pullLoading:[listLoad]="pullLoadingFn">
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
					<template v-slot:item.btns="{ item }">
						<!-- 业务办理 房 -->
						<template>
							<v-btn class="ml-1 l0" color="primary" @click="goApplyFn(item)">
								申请房源复核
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
		
		<!-- 按钮 -->
		<btn v-if="isMiddleman" ref="btn" :btnType="btnType"></btn>
	</div>
</template>

<script>
import btn from '@/components/modules/btn';
import { nameExit } from '@/pages/apply/name';
import qzhSearch from '@/components/qzhSearch/qzhSearch'
import {http_no_response} from '@/common/http'
export default {
	name: 'list_fyfh',
	components: {btn,qzhSearch},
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
			btnType:{},
			zjrData:{},
			isMiddleman:false,

			ywbh:''
		};
	},
	created() {},
	watch: {},
	async mounted() {
		this.isLoad = true;
		this.ywbh = this.$route.query.ywbh
		this.zjrData.grqch = this.$route.query.dlr
		this.zjrData.dwqch = this.$route.query.dw
		let size = Math.ceil(window.innerHeight/50)+2;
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
				await this.$http.post('/myhouse/business/house/list', { ...this.searchData, ...this.pageData}).then(async res=>{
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
					//以人查房先获取人信息
							if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
								this.searchData.grqch = this.grInfo.grqch;
								this.searchData.zjhm = this.grInfo.zjhm;
								this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
							}else if(this.grInfo.dwinfo.dwlb.indexOf('开发企业')!=-1){
								this.searchData.grqch = this.grInfo.dwinfo.dwqch;
								this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
								this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
							}
						
					this.headerFn();
				    if(this.versionType.indexOf('重庆')>=0){
						await this.initHeight()
						this.isLoad = false;
				        await this.$loading.hide();
					}else{
                        await this.getListDataFn(async()=>{
							await this.initHeight()
						});
					}
						

					
				});
			}else{
				this.$confirm('业务序号不能为空!', [{ text: '知道了' }]);
				return false;
			}
		},
		//初始化header
		headerFn(){
			this.selected = [];
				this.headers = [
					{ text: '权利人', align: 'center', sortable: false, class: 'bit-table-header', value: 'grqch' },
					{ text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
					{ text: '是否已查封', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcf' },
					{ text: '是否已抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfdy' },
					{ text: '是否已落宗', align: 'center', sortable: false, class: 'bit-table-header', value: 'hdjdydm' },
					{ text: '规划用途', align: 'center', sortable: false, class: 'bit-table-header', value: 'ghyt' },
					{ text: '备注', align: 'center', sortable: false, class: 'bit-table-header', value: 'bz' },
					{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'btns' }
				]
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
		initHeight(){
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let tipDivHeight = (this.$refs.tipDiv&&this.$refs.tipDiv.offsetHeight)?this.$refs.tipDiv.offsetHeight:0;
				let btnHeight = (this.$refs.btn&&this.$refs.btn.$el.offsetHeight)?this.$refs.btn.$el.offsetHeight:0;
				let searchDivHeight = (this.$refs.searchDiv&&this.$refs.searchDiv.offsetHeight)?this.$refs.searchDiv.offsetHeight:0;
				let selectDivHeight = (this.$refs.selectDiv&&this.$refs.selectDiv.offsetHeight)?this.$refs.selectDiv.offsetHeight:0;
				console.log(tipDivHeight,searchDivHeight,selectDivHeight,btnHeight);
				this.$refs.resultDiv.style.height = `calc(100% - ${btnHeight+tipDivHeight+searchDivHeight+selectDivHeight+12}px)`;
			},0)
		},
		
		//获取表格数据
		async getListDataFn(callback){
			let url;
			url = '/v2/business/bdc/house/list';
			await this.$http.post(url, { ...this.searchData,ywxh: 15991,houseType:'存量房',llywmc:'存量房转移：网签资管备案|收款|登记新建',...this.pageData}).then(async res=>{
				console.log(res)
				if(res!=null){
					this.listData = res.filter(val=>{val.uuid = this.$bit.uuid(); return val});
				    this.listLoad = false;
				}else{
                    this.listData = []
				}
				this.isLoad = false;
				await this.$loading.hide();
			})
			if (callback) {
					callback();
				}
			
		},
		searchClick(string){
            this.searchData.djywzmzshm = string
			this.searchFn()
		},
		//搜索
		async searchFn(){
			await document.activeElement.blur();
			if(this.versionType.indexOf('重庆')!=-1){
				if(this.searchData.djywzmzshm==''||this.searchData.djywzmzshm==undefined||this.searchData.djywzmzshm==null){ 
					await this.$message.warning('请输入不动产所有权证号');
					return false;
				}
			}
			await this.$loading.show()
			this.pageData.currPageNo = 1;
			await this.getListDataFn()
		},
		//申请业务
		async goApplyFn(item){
			let house = item
			this.$loading.show()
			//调用张凯的接口    但是不支持房源发布业务
			let data = {ywxh: 15991,houseArr: [item],...item,...{dqdwlb:this.grInfo.dqdwlb,llywmc:'存量房转移：网签资管备案|收款|登记新建'}}
			//这里是调取老接口获取数据 拼装
		    let res =  {}
			//这里是调取老接口获取数据 拼装
			let houseInfoObj =  await http_no_response.post('/businesslpb/getHouseDetail',data,{bitload:false})
			if(houseInfoObj.data&&houseInfoObj.data.data){
				res = houseInfoObj.data.data
			}else{
				this.$confirm(res.msg, [{text: '查询失败请核对信息后重试'}]);
				this.$loading.hide()
				return false
			}
			if(res.type=='error'){
				if(res.msg.indexOf('找不到节点')>=0){
					this.$confirm(res.msg, [{text: '查询失败请核对信息后重试'}]);
				}else{
					this.$confirm(res.msg, [{text: '知道了'}]);
				}
				this.$loading.hide()
				return false
			}
			let savedata = {
                jd_ql:{},
                jd_gr:[],
                ywxh:this.$route.query.ywxh,
                hd:{ywxlxh:90070}
            }
            savedata.jd_f = res.yd_f
            if(item.zjhm.indexOf('/')!=-1){
                let idArr = item.zjhm.split('/')
                let nameArr = item.grqch.split('/')
                savedata.jd_ql.syq = [{}]
                nameArr.forEach((e,index)=>{
                    let geren  = {
                        grqch: nameArr[index],
                        zjlb: '居民身份证',
                        zjhm: idArr[index],
                        grlb:'受让方',
                        js:'受让方',
                        dwlb:'有房家庭',
                        qllb:'所有权'
                    }
                    savedata.jd_gr.push(geren)
                    let qlobj = {
                        grqch: nameArr[index],
                        zjhm:idArr[index],
                        djywzmzshm : res.yd_ql.syq[0].djywzmzshm
                    }
                    savedata.jd_ql.syq.push(qlobj)
                })
            }else{
                let weituodw  = {
                    grlb: '受让方',
                    grqch: this.grInfo.grqch,
                    zjlb:  this.grInfo.zjlb,
                    zjhm: this.grInfo.zjhm,
                    dwlb:'有房家庭',
                    js:'受让方',
                    qllb:'所有权'
                }
                 savedata.jd_ql.syq = [{}]
                savedata.jd_gr.push(weituodw)
                savedata.jd_ql.syq[0].grqch = this.grInfo.grqch
                savedata.jd_ql.syq[0].zjhm = this.grInfo.zjhm
                savedata.jd_ql.syq[0].djywzmzshm = res.yd_ql.syq[0].djywzmzshm
            }

				this.$loading.show()
				this.$api.saveData(savedata).then(async res=>{
					this.$loading.show()
                    //查询不动产的信息
					//let housedata = await this.$http.get("/query/query/adi/house?ywbh="+res)
					let hunacundata = this.huancun(house)
					hunacundata.forEach(data=>{
						data.ywbh = res
						data.sm = '房源复核'
						if(data.name=='fh_zl'){data.data=savedata.jd_f.zhlist[0].hlist[0].zl}
						if(data.name=='fh_mj'){data.data=savedata.jd_f.zhlist[0].hlist[0].jzmj}
						if(data.name=='fh_ghyt'){data.data=savedata.jd_f.zhlist[0].hlist[0].ghyt}
					})
					await this.$http.post('/v2/business/save/pre/store',[...hunacundata])
					this.$loading.hide()
					this.$router.push({path:'/fwfh_xq',query:{ywbh:res,ywxh:this.$route.query.ywxh}})
				})
			    

	
		},
		
	
	    //缓存数据保存
		huancun(item){
			let key = ['fh_cqly','fh_scgfxz','fh_ywdy','fh_ywcf','fh_lxdh','fh_sfcb','fh_zl','fh_mj','fh_ghyt']
			let huancunArr = []
			key.forEach(key=>{
				let obj = {
					ywbh:'',
					type:'房源复核',
					name:key,
					data:'',
					id:'',
				}
				huancunArr.push(obj)
			})
			huancunArr.forEach(data=>{
				if(data.name=='fh_ywdy'){
					if(item.sfdy=='是'){
						data.data = '1'
					}else if(item.sfdy=='否'){
						data.data = '0'
					}
					
				}
				if(data.name=='fh_ywcf'){
					if(item.sfcf=='是'){
						data.data = '1'
					}else if(item.sfcf=='否'){
						data.data = '0'
					}
				}
				if(data.name=='fh_lxdh'){
					data.data = this.grInfo.lxdh ?  this.grInfo.lxdh :''
				}
				
			})
			return huancunArr
			
		},
		//获取经纪人信息
		async getZJRDataFn(callback){
			let info =  	await  this.$api.queryDetailData({ywbh:this.$route.query.ywbh})
			info.yd_gr.forEach(item=>{
				if(item.js=='经纪企业'){
                    this.zjrData.dwqch = item.dwqch
					item.grxx.forEach(gr=>{
                        if(gr.grlb=='代理人'){
							this.zjrData.grqch = gr.grqch
						}
					})
				}
				
			})
				if (callback) {
					callback();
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
