<template>
	<div class="bit-page-container" v-if="!isLoad">
		<!-- 横向滚动区域 -->
		<div class="scroll-area" ref="scrollRef">
			<template v-if="pageSetData.scrollArea.show">
				<notice relative :text="pageSetData.scrollArea.text"></notice>
			</template>
		</div>
		<!-- 内容区域 -->
		<div class="content-area pt-1 px-4 pb-3" ref="contentRef">
			<!-- 提示区域 -->
			<div class="tip-area" ref="tipRef">
				<div class="tip-div my-1" v-if="pageSetData.tipArea.show">
					<span>{{pageSetData.tipArea.text1}}</span>
					<span>{{pageSetData.tipArea.text2}}</span>
				</div>
			</div>
			<!-- 搜索区域 -->
			<div class="search-area" ref="searchRef">
				<div class="search-div">
					<div class="r" v-if="pageSetData.searchArea.show">
						<!-- <template>
							<bit-input v-for="(search,index) in pageSetData.searchArea.keywordArr" :key="index" class="search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label"></bit-input>
						</template>
						<template>
							<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
								<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
								搜索
							</v-btn>
						</template> -->
					</div>
				</div>
			</div>
			<!-- 切换区域 -->
			<div class="switch-area" ref="switchRef">
				<div class="switch-div" v-if="pageSetData.switchArea.show">
					<!-- <v-switch :disabled="listData.length<2" class="bit-list-switch" label="住宅+车库(车位)" v-model="multipleMode"></v-switch> -->
				</div>
			</div>
			<!-- 结果区域 -->
			<div class="result-area" ref="resultRef">
				<v-data-table
				class="bit-table-2"
				ref="bitTable2Ref"
				:headers="headers"
				:items="listData"
				:height="resultRefH-1"
				:mobile-breakpoint="959"
				item-key="uuid"
				hide-default-footer
				fixed-header
				single-expand
				:expanded.sync="expanded"
				disable-pagination
				disable-filtering
				disable-sort
				v-tablePullLoading:[listLoad]="pullLoadingFn"
				>
				<!-- 多选 -->
				<template v-slot:item.multipleSelect="{item}">
					<template v-if="multipleMode">
						<bit-checkbox v-model="listSelectArr" :items="[{text:'',value:item}]"></bit-checkbox>
					</template>
				</template>
				<!-- 操作 -->
				<template v-slot:item.btns="{ item }">
					<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="switchExpandFn(item)">
						楼盘表
						<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn>
				</template>
				<!-- 楼盘表 -->
				<template v-slot:expanded-item="{ headers, item }">
					<td :colspan="headers.length" class="py-3 px-3 pt-2">
						<lpb :jzhwzht="item.jzhwzht"  :hddy="ywdy.hddy" :zl="item.zl" :data="item.lpb" :height="+resultRefH-150" :width="resultRefW-24" ref="lpb"></lpb>
					</td>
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
			<!-- 按钮区域 -->
			<div class="btn-area" ref="btnRef">
				<div class="btn-tip" v-if="pageSetData.btnArea.show">
					<span>{{pageSetData.btnArea.tip}}</span>
				</div>
				<div class="btn-div" v-if="pageSetData.btnArea.show">
					<v-btn class="mb-1 mx-1 mt-1 font-size-16" large :color="btn.color?btn.color:'primary'" v-for="(btn,index) in pageSetData.btnArea.btns" :key="index" @click="btn.fn">
						<v-icon v-if="btn.icon" size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">{{btn.icon}}</v-icon>
						{{btn.text}}
					</v-btn>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
import notice from '@/components/notice/notice.vue';
import lpb from '@/components/modules/lpb.vue';
import { nameExit } from '@/pages/apply/name';
export default {
	name: 'list_zjjg_lpb',
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {notice,lpb},
	data() {
		return {
			nameExit,
			jdrData:[{}],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad:true,
			paramId:null,
			paramData:null,
			searchData:{},
			pageSetData:{},
			tablePageData: {
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
			resultRefH:0,
			resultRefW:0,
			multipleMode:false,
			listLoad:false,
			headers:[],
			listData:[],
			listSelectArr:[],
			ywdy:{},
			ywxh:'',
			expanded:[],
			singleExpand:true
		};
	},
	async mounted() {
		if(this.$route.query.ywxh){
			this.ywxh = this.$route.query.ywxh;
		}else if (this.$route.query.paramId){
			this.paramId = this.$route.query.paramId;
			this.paramData = JSON.parse(this.$bit.session.getItem(`${this.paramId}`));
			this.ywxh = this.paramData.ywxh;
			this.jsxmxh = this.paramData.xmData.xh;
			console.log('建设项目信息',this.jsxmxh);
		}
		if (this.ywxh) {
			await this.init();
		}else{
			await this.$confirm('参数错误!', [
				{
					text: '知道了'
				}
			]);
		}
		
	},
	methods: {
		//上拉加载
		async pullLoadingFn(){
			if(!this.listLoad){
				await document.activeElement.blur();
				await this.$loading.show()
				this.listLoad = true;
				this.tablePageData.currPageNo++;
				await this.getListDataFn();
			}	
		},
		//初始化
		async init(){
			await this.$loading.show();
			this.isLoad = true;
			this.listLoad = true;
			if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
				this.searchData.grqch = this.grInfo.grqch;
				this.searchData.zjhm = this.grInfo.zjhm;
				this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
			}else{
				this.searchData.grqch = this.grInfo.dwinfo.dwqch;
				this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
				this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
			}
			let size = Math.ceil(window.innerHeight / 50) + 2;
			console.log('pagesize', size);
			this.tablePageData.pageSize = size > 5 ? size : 5;
			await this.headersFn();
			await this.pageSetAreaShowFn();
			await this.getYwdyFn(async ()=>{
				await this.getListDataFn();
				let timer = setTimeout(()=>{
					clearTimeout(timer);
					this.pageSetAreaHeightFn();
					this.$loading.hide();
				},0)
			})	
		},
		//页面区域显示设置
		pageSetAreaShowFn(){
			this.pageSetData = {
				scrollArea:{
					show:false,
					text:''
				},
				tipArea:{
					show:false,
					text1:'',
					text2:'',
				},
				searchArea:{
					show:false,
					keywordArr:[{
							label:'关键词',
							value:'keyWord',
							type:'input'
						}]
				},
				switchArea:{
					show:false
				},
				btnArea:{
					show:true,
					tip:'请先选择房屋',
					btns:[
						{
							text:this.ywxh=='820445'?'变更':'申请',
							fn:async ()=>{
								await this.applyFn();
							}
						}
					]
				}
			}
		},
		//页面区域高度设置
		pageSetAreaHeightFn(){
			let scrollRefH = this.$refs.scrollRef?this.$refs.scrollRef.offsetHeight:0,
					tipRefH = this.$refs.tipRef?this.$refs.tipRef.offsetHeight:0,
					searchRefH = this.$refs.searchRef?this.$refs.searchRef.offsetHeight:0,
					switchRefH = this.$refs.switchRef?this.$refs.switchRef.offsetHeight:0,
					btnRef = this.$refs.btnRef?this.$refs.btnRef.offsetHeight:0;
			this.$refs.contentRef.style.height = `calc(100% - ${scrollRefH}px)`;
			this.$refs.resultRef.style.height = `calc(100% - ${scrollRefH+tipRefH+searchRefH+switchRefH+btnRef}px)`;
			this.resultRefH = this.$refs.resultRef.offsetHeight;
			this.resultRefW = this.$refs.resultRef.offsetWidth;
			if(this.$bit.deviceType==='PC'){
				try{
					this.$refs.bitTable2Ref.$el.querySelector('.v-data-table__wrapper').style.width = `calc(100% + 17px)`;
				}catch(e){
					//TODO handle the exception
				}
			}else{
				try{
					this.$refs.bitTable2Ref.$el.querySelector('.v-data-table__wrapper').style.width = `100%`;
				}catch(e){
					//TODO handle the exception
				}
			}
			
		},
		//列表头部
		headersFn(){
			this.headers = [
				{ text: '小区/院号', align: 'center', value: 'xqyh' },
				{ text: '坐落', align: 'center', value: 'zl' },
				{ text: '操作', align: 'center nowrap', value: 'btns' }
			];
		},
		//switchExpandFn
		async switchExpandFn(item){
			let index = this.expanded.findIndex(val=>val.uuid===item.uuid);
			if(item.hList&&item.hList.length>0){
				if(!item.lpb){
					item.lpb = this.$bit.housesGroupFn(item.hList);
				}
				if(index!=-1){
					this.expanded.splice(index,index>-1?1:0);
				}else{
					if(this.singleExpand){
						this.expanded = [];
						setTimeout(()=>{
							this.expanded.push(item)
						},0)
					}else{
						setTimeout(()=>{
							this.expanded.push(item)
						},0)
					}	
				}
				await this.$loading.hide();
			}else{
				await this.$confirm('该幢下还未建户信息,请先建户!',[{text:'知道了'}])
			}
			console.log(item)
		},
		//搜索
		async searchFn(){
			await document.activeElement.blur();
			console.log(this.searchData)
			await this.$loading.show()
			this.tablePageData.currPageNo = 1;
			await this.getListDataFn();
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
		//获取列表数据
		async getListDataFn(btnFn){
			/* await this.$http.post('/getZhListByJsxmxh', { ...this.paramData,jsxmxh:this.paramData.xmData.xh ,ywxh: this.ywxh,...this.tablePageData,...{dqdwlb:this.grInfo.dqdwlb,llywmc:this.ywdy.hddy.llywmc}},{bitload:false}).then(async res=>{
				if(this.tablePageData.currPageNo==1){
					this.listData = res.zhList.filter(val=>{val.uuid = this.$bit.uuid(); return val});
				}else{
					this.listData = [...this.listData,...res.zhList.filter(val=>{val.uuid = this.$bit.uuid(); return val})];
				}
				this.listLoad = false;
				this.isLoad = false;
				await this.$loading.hide();
			})	
			 */
			let url = '';
			let getListData = {};
			if(this.$route.query.ywxh){
				url = '/getZhListByLoginUser';
				getListData={grqch:this.grInfo.dwinfo.dwqch ,ywxh: this.ywxh,...this.tablePageData,...{dqdwlb:this.grInfo.dwinfo.dwlb,llywmc:this.ywdy.hddy.llywmc}}
			}else if(this.paramData){
				url = '/getZhListByJsxmxh';
				getListData={...this.paramData,jsxmxh:this.paramData.xmData.xh ,ywxh: this.ywxh,...this.tablePageData,...{dqdwlb:this.grInfo.dqdwlb,llywmc:this.ywdy.hddy.llywmc}}
			}
			await this.$http.post(url, getListData,{bitload:false}).then(async res=>{
				if(this.tablePageData.currPageNo==1){
					this.listData = res.zhList.filter(val=>{val.uuid = this.$bit.uuid(); return val});
				}else{
					this.listData = [...this.listData,...res.zhList.filter(val=>{val.uuid = this.$bit.uuid(); return val})];
				}
				this.listLoad = false;
				this.isLoad = false;
				console.log(51,this.listData)
				await this.$loading.hide();
			})
		},
		
		//申请多套
		async applyFn() {
			await document.activeElement.blur( );
			//await this.$loading.show();
			let zhlist = this.dealHDataFn();
			console.log("申请幢list",zhlist);
			if(zhlist.length>0){
				let choosedArr2 = [];
				for(let i = 0; zhlist.length > i; i++){
					if(zhlist[i].hlist.length > 0){
						choosedArr2.push(zhlist[i]);
					}
				}
				let data = {};
				data.ywxh = this.ywxh;
				data.fwxx = [];
				let sendData = {};
				sendData.ywxh = this.ywxh;
				sendData.fwxx = [];
				for(let i = 0; choosedArr2.length > i; i++){
					for(let j = 0; choosedArr2[i].hlist.length > j; j++){
						let aaa = {};
						let bbb = {};
						//2021-9-14 盐城 张老师指示预售许可申请前需验证是否在办预售许可业务
						aaa.bdcdyh = choosedArr2[i].hlist[j].hdjdydm;
						bbb.fbm = choosedArr2[i].hlist[j].fbm;
						bbb.fh = choosedArr2[i].hlist[j].fh;
						data.fwxx.push(aaa);
						sendData.fwxx.push(bbb);
						if(this.versionType.indexOf('北海') >= 0 && (this.ywxh=='15781' || this.ywxh=='15931' || this.ywxh=='820425' || this.ywxh=='820465')){
							if(choosedArr2[i].hlist[j].fwlx=='公共部分'){
								await this.$confirm('您所选房屋'+choosedArr2[i].hlist[j].zl+'为公共部分，不能申请此业务!',[{text:'知道了'}]);
								return false;
							}
						}
					}
				}	
				console.log("choosedArr2",choosedArr2)
				this.$http.post("/v2/business/validateCanDone", data).then(res => {//校验房屋是否有在办理
					this.$store.commit("userInfo/set", choosedArr2);//将勾选的房屋存到storage里面
					if(this.ywxh=='15781' || this.ywxh=='41213' || this.ywxh=='15931' || this.ywxh=='820425' || this.ywxh=='820445' || this.ywxh=='820465' || this.ywxh=='15941'){//预售许可新建和预售方案新建和现售方案/价格新建/价格变更
						if(this.ywxh=='15931' && this.versionType.indexOf('北海') >= 0){//北海现售许可新建校验不动产落宗情况20230927
							this.$http.post("/v2/business/validate/checkFwlzzt", sendData).then(res => {//校验房屋状态
								if(res && res.indexOf('请确认是否继续提交业务') != -1){
									  this.$confirm(res, [
										  {
											text: '取消'
										  },
										  {
											text: '确认',
											onPress: async () => {
												this.saveCreatYwFn();
											}
										  }
									  ])
								}else{
									this.saveCreatYwFn();
								}
							}).catch(async err => {
							  console.log("err",err);
							  await this.$loading.hide();
							});
						}else{
							this.saveCreatYwFn();
						}
					}else if(this.ywxh=='18511'){//建设进度查勘新建
						this.$bit.router.push('/applyys_jsjd', { ywxh: this.ywxh, zh1Arr: zhlist ,jsxmxx: this.jsxmxh}, true);
					}else if(this.ywxh=='18605'){//幢价格会商新建
						this.$bit.router.push('/applyys_zjghs', { ywxh: this.ywxh, zh1Arr: zhlist ,jsxmxx: this.jsxmxh}, true);
					}
				});
			}else{
				await this.$loading.hide();
				await this.$confirm('请先选择房屋!',[{text:'知道了'}]);
				return false;
			}
		},
		
		//处理选择的房屋信息
		dealHDataFn(){
			let returnData = [];
			this.listData.forEach(zh=>{
				if(zh.lpb){
					let ysZh = Object.assign({},zh);
					delete ysZh.hList;
					delete ysZh.lpb;
					delete ysZh.sfyx;
					zh.lpb.dy.forEach(dy=>{
						dy.c.forEach(c=>{
							c.h.forEach(h=>{
								let ysH = Object.assign({},h);
								delete ysH.sfyx;
								if(h.sfyx=='1'){
									let zhIndex = returnData.findIndex(val=>{return val.zxh==zh.zxh});
									let hObj = {
										...ysH
									}
									if(zhIndex>-1){
										let hIndex = returnData[zhIndex].hlist.findIndex(val=>{return val.uuid==zh.uuid});
										if(hIndex>-1){
											returnData[zhIndex].hlist[hIndex] = hObj;
										}else{
											returnData[zhIndex].hlist.push(hObj);
										}	
									}else{
										returnData.push({
											hlist:[hObj],
											...ysZh
										})
									}
								}
							})
						})
					})
				}
			})
			let yxReturnData = [];
			returnData.forEach(zh=>{
				if(zh.hlist&&zh.hlist.length>0){
					yxReturnData.push(zh);
				}
			})
			return yxReturnData;
		},
		
		async setJdrData(){
			this.jdrData = []
			//获取将登人从getSession
				if(this.jdrData.length == 0){
				 await this.$http.get("/v1/user/getSession").then(res => {
						console.log("res");
						console.log(res);
						let aaa = {};
						if(this.grInfo.dqdwlb==='有房家庭'){
							aaa.grlb = "出让方";
							aaa.grqch = res.userinfo.grqch;
							aaa.zjhm = res.userinfo.zjhm;
							aaa.zjlb = res.userinfo.zjlb;
							aaa.lxdh = this.grInfo.lxdh;
							aaa.dz = this.grInfo.dz;
							aaa.wxno = res.userinfo.wxno;
						}else{
							if(res.dwinfo){
								aaa.grlb = "出让方";
								aaa.grqch = res.dwinfo.dwqch;
								aaa.zjhm = res.dwinfo.zjhm;
								aaa.zjlb = res.dwinfo.zjlb;
								aaa.lxdh = this.grInfo.lxdh;
								aaa.dz = this.grInfo.dz;
								aaa.wxno = res.userinfo.wxno;
							}else{
								aaa.grlb = "出让方";
								aaa.grqch = res.userinfo.grqch;
								aaa.zjhm = res.userinfo.zjhm;
								aaa.zjlb = res.userinfo.zjlb;
								aaa.lxdh = this.grInfo.lxdh;
								aaa.dz = this.grInfo.dz;
								aaa.wxno = res.userinfo.wxno;
							}
						}
						
						this.jdrData.push(aaa);
						console.log('设置setJdrData',this.jdrData)
					}).catch(err=>{
						console.log(err);
					});
				}
		},
		
		setSrf(ss){
			console.log(ss)
			let aaa = {};
			for(let i = 0;ss.length > i; i++){
				
				// data.jd_gr.qllb = this.ywdy.hddy.hdczqllb;//"所有权"
				aaa.qllb = "所有权";//"所有权"
				aaa.grlb = ss[i].grlb;//单位类别
				aaa.grqch = ss[i].grqch;
				aaa.zjlb = ss[i].zjlb;//证件类别
				aaa.zjhm = ss[i].zjhm;//证件号码
				aaa.lxdh = ss[i].lxdh;//联系电话
				aaa.dz = ss[i].dz;//联系电话
				aaa.wxno = ss[i].wxno;
				
			}
			return aaa 
		},
		
		//生成业务
		async saveCreatYwFn() {
			document.activeElement.blur();
			this.$loading.show();
			
			await this.setJdrData();
			//组装数据
			let data = {};
			data.ywbh = '';
			data.ywxh = this.ywxh;
			//活动
			data.hd = {};
			data.hd.ywxlxh = this.ywdy.ywdy.ywdyxh; //业务序号细类
			//将登人 
			data.jd_gr = [];
			// await data.jd_gr.push(this.setSrf(this.jdrData))
			console.log(this.grInfo)
			console.log('将登人信息===',this.jdrData)
			if(this.grInfo.dqdwlb==='有房家庭'){
				data.jd_gr.push(this.setSrf(this.jdrData))
			}else{
				let kfqyInfo = {}
				await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
					kfqyInfo = {...res}
					kfqyInfo.fddbr.grxh = null;
					kfqyInfo.fddbr.dwxh = null;
					kfqyInfo.fddbr.grlb = '法定代表人';
					kfqyInfo.dwlb = '开发企业'
					kfqyInfo.grxx = [kfqyInfo.fddbr]
					kfqyInfo.dwxh = null
					kfqyInfo.grqch = this.grInfo.dwinfo.dwqch
					kfqyInfo.grlb = '出让方'
					
					delete kfqyInfo.fddbr
					delete kfqyInfo.js
					let ss = JSON.parse(JSON.stringify(this.grInfo))
					delete ss.dwinfo
					ss.grlb = '法定代理人'
					ss.grxh = null
					ss.dwxh = null
					kfqyInfo.grxx.push(ss)
					kfqyInfo.qllb = '所有权'
				});
				console.log(kfqyInfo)
				data.jd_gr.push(kfqyInfo)
			}
		
			//将登权利（从将登人里面取得）
			data.jd_ql = {};
			data.jd_ql.syq = [];
			data.jd_ql.dyq = [];
			data.jd_ql.xzq = [];
			data.jd_ql.yyq = [];
			for(let i = 0; this.jdrData.length > i; i++){
				if(this.jdrData[i].grlb == "出让方"){//出让方
					let syq = {...this.jdrData[i],qllb:"所有权",gyqk:"单独所有"};
					
					data.jd_ql.syq.push(syq);
					syq.qllb = "抵押权"
					data.jd_ql.dyq.push(syq);
					syq.qllb = "限制权"
					data.jd_ql.xzq.push(syq);
					syq.qllb = "用益权"
					data.jd_ql.yyq.push(syq);
				}
			}
		
			
				//将登房
			data.jd_f = {};
			let zlist = this.dealHDataFn();
			
			data.jd_f.zhlist = zlist;
			data.zjr = [];
			
			console.log("data---------")
			console.log(data)
			this.$loading.show();
			
			console.log('申请的数据:',data)
			await this.$bit.tdhzjgcfFn(data,this.ywdy.hddy,async ()=>{
				await this.$api.saveData(data).then(async res => {
						this.ywbh = res;
						this.$loading.show();
						if(this.ywxh=='15781' || this.ywxh=='41213'){
							this.$bit.router.push('/detailYuShou', { ywbh: res, ywxh: this.ywxh });
						}else if(this.ywxh=='15931'){
							this.$bit.router.push('/detailXian_Shou', { ywbh: res, ywxh: this.ywxh });
						}else if(this.ywxh=='820425' || this.ywxh=='820445' || this.ywxh=='820465'){
							this.$bit.router.push('/detail_ysjgba', { ywbh: res, ywxh: this.ywxh });
						}else if(this.ywxh=='15941'){
							this.$bit.router.push('/detail_scdj', { ywbh: res, ywxh: this.ywxh });
						}
					}).catch(async err => {
						 this.$loading.hide();
					});
			})
				
			
		},
		
	}
};
</script>

<style lang="scss" scoped>
.bit-page-container {
	position: fixed;
	top: 60px;
	padding: 0 !important;
	height: calc(100% - 60px) !important;
	width: 100%;
	height: 100%;
	box-sizing: border-box;
	overflow: hidden;
	z-index: 1;
}
.content-area {
	width: 100%;
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	align-items: flex-start;
	overflow: hidden;
}
.tip-area {
	width: 100%;
	display: flex;
	justify-content: center;
	align-items: center;
	.tip-div {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		span{
			text-align: center;
		}
	}
}
.search-area {
	width: 100%;
}
.switch-area {
	width: 100%;
	.switch-div {
		display: flex;
		justify-content: flex-end;
	}
}
.result-area {
	width: 100%;
	flex: 1;
	box-sizing: border-box;
}
.btn-area {
	width: 100%;
	.btn-tip {
		display: flex;
		justify-content: center;
		align-items: center;
		font-size: 14px;
		color: #f0ad4e;
		span {
			margin-top: 3px;
		}
	}
	.btn-div {
		display: flex;
		justify-content: center;
		align-items: center;
		.font-size-16{
			font-size: 16px;
		}
	}
}
@media screen and (min-width: 960px) {
	.search-div {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: nowrap;
		flex-direction: column;
		margin-top: 6px;
		.r {
			width: 80%;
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
		margin-top: 6px;
		.r {
			text-align: right;
		}
	}
}

</style>
