<template>
	<div class="page-list px-4 py-3" v-if="!isLoad">
		<!-- 查询 -->
		<template>
			<div class="search-div" ref="searchDiv" >
				<div class="r" v-if="this.versionType.indexOf('重庆')<0&&this.versionType.indexOf('宝鸡')<0">
					<bit-input v-if='false' class="search-input" required v-model="searchData.grqch" auto-grow label="全称" placeholder="请输入全称"></bit-input>
					<bit-input v-if='false' class="search-input" required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
					<bit-input class="search-input" required v-model="searchData.djywzmzshm" auto-grow label="不动产权证号" placeholder="请输入28位不动产单元号"></bit-input>
					<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
						<v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
						搜索
					</v-btn>
				
				</div>
				<qzhSearch v-if="this.versionType.indexOf('重庆')>=0" @qzhSearchClicj='searchClick'></qzhSearch>
			</div>
		</template>
		<div ref="selectDiv" class="select-div">
			<v-switch v-if="versionType.indexOf('邢台')>=0" :disabled="listData.length<2" class="bit-list-switch" v-model="showSelect" label="多选模式" ></v-switch>
		</div>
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
					:show-select="showSelect"
					:single-select="false"
					v-model="selected"
				>
					<template v-slot:header.data-table-select></template>
					<!-- 按钮 -->
					<template v-slot:item.btns="{ item }">
						<!-- 业务办理 房 -->
						<template>
							<v-btn v-if="!showSelect" class="ml-1 l0" color="primary" @click="goApplyFn(item)">
								申请发布房源
								<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
							</v-btn>
							
						</template>
					</template>
					<!-- 是否已查封 -->
					<template v-slot:item.sfdy="{ }">
						<span style="width: 0 !important;">/</span>
					</template>
					<template v-slot:item.sfcf="{}">
						<span style="width: 0 !important;">/</span>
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

		<div class="create-btn-div" v-if="showSelect"><span class="create-btn" title="申请" @click.prevent="goApplyFn1(null)">申请</span></div>
	</div>
</template>

<script>
import btn from '@/components/modules/btn';
import { nameExit } from '@/pages/apply/name';
import qzhSearch from '@/components/qzhSearch/qzhSearch'
import {http_no_response} from '@/common/http'
export default {
	name: 'list_clf',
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
        //2022 3月3日  文鑫和胜哥说的 可以没得中介人
		this.isLoad = true;
		this.ywbh = this.$route.query.ywbh
		let size = Math.ceil(window.innerHeight/50)+2;
		this.pageData.pageSize = size>5?size:5;
		if (this.versionType.indexOf('宝鸡') != -1) {
		this.xzqhdmArr = this.$bit.returnQXArrFn('610300');
		}
		await this.init();
	},
	async beforeRouteEnter(to, from, next) {
		next();
	},
	methods: {
		searchClick(string){
            this.searchData.djywzmzshm = string
			this.searchFn()
		},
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
					if(this.versionType.indexOf('重庆')>=0||this.versionType.indexOf('宝鸡')>=0){
						this.isLoad = false;
				        await this.$loading.hide();
						if(this.versionType.indexOf('宝鸡')>=0){
							this.$inputDialog([{ text: '区划', value: 'xzqhdm', type: 'select', items: this.xzqhdmArr, itemText: 'dickey', itemValue: 'dicvalue' }], async res => {
								this.searchData.xzqhdm = res.xzqhdm;
								await this.$loading.show();
								this.getListDataFn()
							}, async colse => {
								await this.$bit.router.back();
							})
						}
						
                        await this.initHeight()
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
		//搜索
		async searchFn(){
			await document.activeElement.blur();
			if(this.ywdy.hddy.sjywmc.indexOf('注销')!=-1){
				if(!this.searchData.grqch){
					await this.$message.warning('请输入全称');
					return false;
				}
				if(!this.searchData.zjhm){
					await this.$message.warning('请输入证件号码');
					return false;
				}
			}
			await this.$loading.show()
			this.pageData.currPageNo = 1;
			await this.getListDataFn()
		},
		 //缓存数据保存
		huancun(item){
			let key = ['fb_scjy','fb_thbi','fb_cqnx','fb_xqmc','fb_ywdy','fb_ywcf','fb_fwjzzt']
			let huancunArr = []
			key.forEach(key=>{
				let obj = {
					ywbh:'',
					type:'房源发布',
					name:key,
					data:'',
					id:'',
					sm:"房源发布",
				}
				if(key=='fb_ywdy'){
					obj.data = item.sfdy
				}
				if(key=='fb_ywcf'){
					obj.data = item.sfcf
				}
				if(key=='fb_fwjzzt'){
					obj.sm = "房屋居住状态"
				}
				huancunArr.push(obj)
			})
			return huancunArr
		},
		//申请业务
		async goApplyFn(item){
			this.$loading.show()
			//调用张凯的接口    但是不支持房源发布业务
			let data = {ywxh: 15991,houseArr: [item],...item,...{dqdwlb:this.grInfo.dqdwlb,llywmc:'存量房转移：网签资管备案|收款|登记新建'}}
			let jiaoyan = [{bdcqzh:item.bdcqzh,bdcdyh:item.bdcdyh,fbm:item.fbm}]
			//发起之前先校验是否存在房源发布业务
			let fwxx = await this.$http.post(`/validate/validate/publish/is/only`,jiaoyan)
			if(!fwxx.isPass){
				this.$loading.hide()
				this.$message.error(`存在在办或办结的房源发布业务:${fwxx.mesg}`)
				return false
			}
			
			//申请之前先校验是否 有存量房买卖业务
			if(this.versionType.indexOf('重庆')>=0){
				let fwmm = await this.$http.post('/validate/validate/is/only',  {ywxh:'15991',fwxx:[{...data}]})
				if(!fwmm.isPass){
					this.$loading.hide()
					this.$message.error(`存在在办或办结的全款买卖或贷款买卖业务:${fwmm.mesg}`)
					return false
				}
			}
			
			
			//这里是调取老接口获取数据 拼装
		    http_no_response.post('/businesslpb/getHouseDetail',data,{bitload:false}).then(datat=>{
				let res  = {}
				if(datat.data&&datat.data.data){
					res = datat.data.data
				}else{
					this.$confirm('查询失败请核对信息后重试', [{text: '知道了'}]);
					this.$loading.hide()
						return false
				}
				if(res.type=='error'){
					if(res.msg.indexOf('找不到节点')>=0){
                        this.$confirm('查询失败请核对信息后重试', [{text: '知道了'}]);
					}else{
						this.$confirm(res.msg, [{text: '知道了'}]);
					}
					this.$loading.hide()
					return false
				}
				let data = {}
                data.hd = {}
                data.ywxh = this.$route.query.ywxh
                data.hd.ywxlxh = '80032'
                data.jd_f  =res.yd_f

                data.jd_ql = {}
                data.jd_gr = []
				data.jd_gr = res.yd_gr
				data.jd_ql = res.yd_ql

				data.jd_gr.forEach(item=>{
					if(item.qllb=='所有权'){
						item.grlb = '受让方'
						item.js = '受让方'
					}
				})
			
               
                this.$api.saveData(data).then(async res=>{
					let hunacundata = this.huancun(item)
					hunacundata.forEach(data=>{data.ywbh = res})
					this.$loading.show()
					await this.$http.post('/v2/business/save/pre/store',[...hunacundata])
					this.$loading.show()
					this.$router.push({path:'/fwfb_xq',query:{ywbh:res,ywxh:this.$route.query.ywxh}})
				})
			})
			
		},

		 //申请多套
		 async goApplyFn1() {
			if (this.selected.length > 0) {
				let jiaoyan = []
				this.selected.forEach(h=>{
					console.log(h)
					let obj = {
						bdcqzh:h.bdcqzh,
						bdcdyh:h.bdcdyh,
						fbm:h.fbm
					}
					jiaoyan.push(obj)
				})
			let fwxx = await this.$http.post(`/validate/validate/publish/is/only`,jiaoyan)
			if(!fwxx.isPass){
				this.$loading.hide()
				this.$message.error(`存在在办或办结的房源发布业务:${fwxx.mesg}`)
				return false
			}
			this.$loading.show();
			let yzData = {};
			yzData.ywxh = this.ywxh;
			yzData.fwxx = [...this.selected];
			let indexModulesData = {hd:{}};
			
				//获取每个房子的七大段 应校验权利人是否一致~
				await this.$http.all(this.postArrFn(this.selected)).then(async res => {
					indexModulesData = await this.$bit.mergeModulesDataFn(res);
					indexModulesData.ywxh = this.$route.query.ywxh
					indexModulesData.hd = {}
					indexModulesData.hd.ywxlxh = '80032'
					
					indexModulesData.jd_gr =  JSON.parse(JSON.stringify( indexModulesData.yd_gr))
					indexModulesData.jd_ql =  JSON.parse(JSON.stringify( indexModulesData.yd_ql))
					indexModulesData.jd_f  = JSON.parse(JSON.stringify( indexModulesData.yd_f))
					
					indexModulesData.yd_gr = null
					indexModulesData.yd_ql = null
					indexModulesData.yd_f = null
					indexModulesData.jd_gr.forEach(item=>{
					    if(item.qllb=='所有权'){
							item.grlb = '受让方'
							item.js = '受让方'
						}
					})
					console.log('初次保存的数据:', indexModulesData)
					this.$api.saveData(indexModulesData).then(async res1 => {
						let hunacundata = this.huancun(this.selected[0])
						hunacundata.forEach(data=>{data.ywbh = res1})
						this.$loading.show()
						await this.$http.post('/v2/business/save/pre/store',[...hunacundata])
						this.$loading.show()
						this.$router.push({path:'/fwfb_xq',query:{ywbh:res1,ywxh:this.$route.query.ywxh}})
					})
				})
			} else {
			 this.$message.warning(`请选择不动产!`);
			}
      

    },

	//生成请求
    postArrFn(validateArr){
    	let postArr = [];
    	validateArr.forEach(h=>{
    		let url = '/businesslpb/getHouseDetail';
    		let data = {ywxh:'15991',...h,...{dqdwlb:this.grInfo.dqdwlb,llywmc:'存量房转移：网签资管备案|收款|登记新建'}};
    		postArr.push(this.$http.post(url,data,{bitload:false}));	
    	})
    	return postArr;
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
</style>
