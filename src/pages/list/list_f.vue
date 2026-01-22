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
				<v-form ref="search" lazy-validation>
				<div class="search-div">
					<div class="r" v-if="pageSetData.searchArea.show">
						<template v-if="pageSetData.searchArea.keywordArr.length==1">
							<template v-for="(search,index) in pageSetData.searchArea.keywordArr">
								<bit-input v-if="!search.hide" :key="index" class="search-input  bit-search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label">
										<template v-slot:bitappend>
											<template>
												<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
													<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
													搜索
												</v-btn>
											</template>
										</template>
									</bit-input>
							</template>
						</template>	
						<template v-if="pageSetData.searchArea.keywordArr.length>1">
							<template  v-for="(search,index) in pageSetData.searchArea.keywordArr" >
								<bit-input v-if="!search.hide" :required="search.required"  :rules="(search.rules!=null&&search.rules!=undefined&&search.rules!='') ? formRules[search.rules] : []"  :key="index" class="search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label"></bit-input>
							</template>
							<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
								<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
								搜索
							</v-btn>
						</template>
						<template v-if="pageSetData.searchArea.keywordArr.length==0">
							<template v-if="ywdy.hddy.sjywmc == '期转现新建'&&versionType.indexOf('济源')>=0">
                                <bit-autocomplete class="search-input" required  label="项目名称" v-model="searchData.xmmc" select :items="xmQuery" :text="xmInfo.xmmc"       @change='autoXmChange'      item-text="xmmc"  item-value="xmmc"   auto-grow></bit-autocomplete>
							</template>
							<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
								<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
								搜索
							</v-btn>
						</template>
					</div>
				</div>
			    </v-form>
			</div>
		
			<!-- 切换区域 -->
			<div class="switch-area" ref="switchRef">
				<div class="switch-div" v-if="pageSetData.switchArea.show">
					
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
				:single-expand = "singleExpand"
				:expanded.sync="expanded"
				disable-pagination
				disable-filtering
				disable-sort
				v-tablePullLoading:[listLoad]="pullLoadingFn"
				>
				<!-- 操作 -->
				<template v-slot:item.btns="{ item }">
					<template v-if="ywxh!='81055'&&ywxh!='82055'">
						<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="switchExpandFn(item)">
							楼盘表
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
					</template>
					<template v-if="ywxh==='8093'">
						<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="toXApplyFn(item)">
							期转现
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
					</template>
					<template v-if="ywxh=='81055'||ywxh=='82055'">

						<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="gytdsyqscdj">
							申请
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
					</template>
				</template>
				<!-- 楼盘表 -->
				<template v-slot:expanded-item="{ headers,item }">
					<td :colspan="headers.length" class="py-3 px-3 pt-2">
						<lpb :jzhwzht="item.jzhwzht" :viewOnly="ywdy.hddy.llywmc.indexOf('期转现')!=-1?true:false" :hddy="ywdy.hddy" :showSelectMs="selectMs" :zl="item.zl" :data="item.lpb" :height="+resultRefH-150" :width="resultRefW-24" ref="lpb"></lpb>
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
			<div class="btn-area" ref="btnRef" v-if="ywxh!='81055'&&ywxh!='82055'">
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
import { formRules } from "@/common/validate-rules.js";
export default {
	name: 'list_f',
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	
	components: {notice,lpb},
	data() {
		return {
			nameExit,
			paramId:null,
			formRules,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad:true,
			urlObj:{},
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
			listLoad:false,
			headers:[],
			listData:[],
			listSelectArr:[],
			ywdy:{},
			ywxh:'',
			expanded:[],
			singleExpand:true,
			hasDy:false,

			autoXmList:[],
			xmInfo:{},

			selectMs:true,
		};
	},
	async mounted() {
		if (this.$route.query.ywxh) {
			this.ywxh = this.$route.query.ywxh;
			await this.init()
		}else{
			await this.$confirm('缺少ywxh!',[{text:'知道了',onPress:()=>{this.$bit.router.back()}}])
		}
	},
	methods: {
		//搜索
		autoXmChange(e){
		    this.autoXmList.then(res=>{
				res.forEach(item=>{
					if(item.dwxh == e) {
						this.xmInfo = item
					}
				})
			})
		},
		async xmQuery(v){
			let data =  await this.$http.post("/query/business/queryXmmc ", {xmmc: v,dwqch:this.searchData.grqch})
			this.autoXmList = data.dataList
			return this.autoXmList
		},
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
			let size = Math.ceil(window.innerHeight / 50) + 2;
			console.log('pagesize', size);
			this.tablePageData.pageSize = size > 50 ? size : 50;
			if(this.versionType.indexOf('盐城')>=0){
				this.tablePageData.pageSize = 30
			}
			await this.getYwdyFn(async ()=>{
				await this.headersFn();
				await this.pageSetAreaShowFn();
				if(this.ywxh=='8093'){
					this.pageSetData.btnArea.show = false;
				}
				if(this.$bit.isStaffFn({},this.ywdy.hddy)==='是'){
					this.searchData.grqch = '';
					this.searchData.zjhm = '';
					this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
				}
				else if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
					this.searchData.grqch = this.grInfo.grqch;
					this.searchData.zjhm = this.grInfo.zjhm;
					this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
				}else{
					this.searchData.grqch = this.grInfo.dwinfo.dwqch;
					this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
					this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
				}

				if(this.$bit.isStaffFn({},this.ywdy.hddy)==='是'){
					this.listLoad = false;
					this.isLoad = false;
				}else if(this.ywdy.hddy.sjywmc == '在建工程抵押'&&this.versionType.indexOf('铜陵')>=0){
					this.listLoad = false;
					this.isLoad = false;
				}else if((this.ywdy.hddy.sjywmc == '首次登记'||this.ywdy.hddy.sjywmc == '国有建设用地使用权首次登记'||this.ywdy.hddy.sjywmc == '国有建设用地抵押权转移登记')&&this.versionType.indexOf('铜陵')>=0){
					this.listLoad = false;
					this.isLoad = false;
				}else{
					await this.getListDataFn();			
				}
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
					show:true,
					keywordArr:[
						{
							label:'全称',
							value:'grqch',
							type:'input',
							hide:this.ywxh=='8093'?true:false
						},
						{
							label:'证件号码',
							value:'zjhm',
							type:'input',
							hide:this.ywxh=='8093'?true:false
						},
						{
							label:'关键词',
							value:'keyWord',
							type:'input'
						}
					]
				},
				switchArea:{
					show:false
				},
				btnArea:{
					show:true,
					tip:'请先选择不动产!',
					btns:[
						{
							text:'申请',
							fn:async()=>{
								await this.applyFn();
							}
						}
					]
				}
			}
			if(this.ywdy.hddy.sjywmc == '在建工程抵押'&&this.versionType.indexOf('铜陵')>=0){
				this.pageSetData.searchArea.keywordArr.unshift({
					label:'宗地代码',
					value:'zddm',
					type:'input',
					required:true,
					rules:'NOEmpty'
				})
			}if((this.ywdy.hddy.sjywmc == '首次登记'||this.ywdy.hddy.sjywmc == '国有建设用地使用权首次登记'||this.ywdy.hddy.sjywmc == '国有建设用地抵押权转移登记')&&this.versionType.indexOf('铜陵')>=0){
				this.pageSetData.searchArea.keywordArr.push({
					label:'宗地代码',
					value:'zddm',
					type:'input',
					required:true,
					rules:'NOEmpty'
				})
			}
			if(this.ywdy.hddy.sjywmc == '期转现新建'&&this.versionType.indexOf('济源')>=0){
				this.pageSetData.searchArea.keywordArr = []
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
			if(this.ywxh=='81055'||this.ywxh=='82055'){
				this.headers = [
					{ text: '坐落', align: 'center', value: 'zl' },
					{ text: '操作', align: 'center nowrap', value: 'btns' },
				];
			}else{
				this.headers = [
					{ text: '幢', align: 'center', value: 'lh' },
					{ text: '坐落', align: 'center', value: 'zl' },
					{ text: '操作', align: 'center nowrap', value: 'btns' },
				];
			}
		},
		//switchExpandFn
		async switchExpandFn(item){
			let index = this.expanded.findIndex(val=>val.uuid===item.uuid);
			if(item.lpb){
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
			}else{
				await this.$loading.show();
				await this.$http.post("/businesslpb/getlpb", {...this.searchData,ywxh:this.ywxh,...item,sjywmc:this.ywdy.hddy.sjywmc,llywmc:this.ywdy.hddy.llywmc},{bitload:false}).then(async res=>{
					if(res.lpb){
						item.lpb = this.$bit.housesGroupFn(res.lpb,this.ywdy.hddy);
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
						await this.$loading.hide();
						await this.$confirm('未查询到该幢下户信息!',[{text:'知道了'}])
					}	
				}).catch(async err=>{
					console.log(err)
					await this.$loading.hide();
				})
			}
		},
		//搜索
		async searchFn(){
			if(!this.$refs.search.validate()){
                this.$message.error('请填写必要信息!')
                return false
            }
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

				if(this.versionType.indexOf('盐城')>=0&&this.ywdy.hddy.sjywmc.indexOf('期房买卖')>=0){
					this.selectMs = false
				}
				if (this.ywdy.ywxl.length == 0) {
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
				if (callback) {
					callback();
				}
			});
		}, 
		gytdsyqscdj(){
			this.$loading.show();
			let yzData = {};
			yzData.ywxh = this.ywxh;
			yzData.hd = {};
			if(this.ywxh=='82055'){
				yzData.hd.ywxlxh = 82051;
				//宗地抵押登记
				yzData.yd_f = this.jsscdj.jd_f
				yzData.yd_gr = this.jsscdj.jd_gr
				//复制用户类型
				let Jd_gr_ql = []
				yzData.yd_gr.forEach(item=>{
				let syq_gr ={...item}
				syq_gr.grlb = '出让方' 
				syq_gr.qllb = '所有权' 
				syq_gr.js = '出让方' 
				syq_gr.dwlb = '开发企业'

				let dyq_gr ={...item}
				dyq_gr.qllb = '抵押权' 
				dyq_gr.js = '抵押人' 
				dyq_gr.grlb = '抵押人'
				dyq_gr.dwlb = '开发企业'

				let xzq_gr ={...item}
				xzq_gr.grlb = '被限制方' 
				xzq_gr.qllb = '限制权' 
				xzq_gr.js = '被限制方'
				xzq_gr.dwlb = '开发企业'

				let yyq_gr ={...item}
				yyq_gr.grlb = '出租方' 
				yyq_gr.qllb = '用益权' 
				yyq_gr.js = '出租方' 
				yyq_gr.dwlb = '开发企业'
				Jd_gr_ql.push(syq_gr)
				Jd_gr_ql.push(dyq_gr)
				Jd_gr_ql.push(xzq_gr)
				Jd_gr_ql.push(yyq_gr)
				})
				yzData.yd_gr = [...Jd_gr_ql]
				yzData.yd_ql = this.jsscdj.jd_ql
				yzData.yd_ql.syq.forEach(item=>{
				item.grlb = '出让方'
				item.js = "出让方"
				})
				yzData.yd_ql.xzq.forEach(item=>{
				item.grlb = '出让方'
				item.js = "被限制方"
				})
				yzData.yd_ql.dyq.forEach(item=>{
				item.grlb = '出让方'
				item.js = "抵押人"
				})
				yzData.yd_ql.yyq.forEach(item=>{
				item.grlb = '出让方'
				item.js = "出租方"
				})
			}else{
				//土地出让登记
				yzData.hd.ywxlxh = 81050;
				yzData.jd_f = this.jsscdj.jd_f
				yzData.jd_gr = this.jsscdj.jd_gr
				yzData.jd_gr.forEach(item=>{
					item.grlb = '出让方'
					item.dwlb = this.grInfo.dwinfo.dwlb
				})
				yzData.jd_ql = this.jsscdj.jd_ql
			}
		
			this.$api.saveData(yzData).then(async (res) => {
				await this.$loading.hide();
				await this.$message.success("业务创建成功!");
				if(this.ywdy.hddy.sjywmc.indexOf('国有建设用地抵押权转移登记')>=0){
					this.$bit.router.replace("/detail_qf", {
						ywbh: res,
						ywxh: this.ywxh,
					});
					return
				}
				await this.$bit.router.replace("/detail_scdj", {
					ywbh: res,
					ywxh: this.ywxh,
				});
				});
		},
		//获取列表数据
		async getListDataFn(btnFn){
			let url = '';
			let getListData = {};
			getListData = {...this.searchData,...this.tablePageData,ywxh:this.ywxh,dqdwlb:this.grInfo.dwinfo.dwlb,sjywmc:this.ywdy.hddy.sjywmc,llywmc:this.ywdy.hddy.llywmc}
			if(this.ywdy.hddy.llywmc.indexOf('')!=-1||this.ywdy.hddy.llywmc.indexOf('期房')!=-1||this.ywdy.hddy.llywmc.indexOf('期转现')!=-1){
				url = '/businesslpb/getLpbZh1';
			}
			else{
				url = '/v2/business/bdc/house/list';
			}
			if((this.ywdy.hddy.llywmc.indexOf('国有建设用地使用权首次登记')!=-1||this.ywdy.hddy.llywmc.indexOf('国有建设用地抵押权转移登记')!=-1)&&this.versionType.indexOf('铜陵')>=0){
				//铜陵土地出让
				await this.$http.post('/businesslpb/gytdsyqscdj',{
				zl:'',
				zddm:this.searchData.zddm,
				grqch:this.searchData.grqch,
				zjhm:this.searchData.zjhm
			},{bitload:false}).then(async res=>{
				this.jsscdj = res 
				this.gytdcrData=res
				let arr=[]
				arr.push(res.jd_f)
							this.listData = arr.filter(val=>{
								val.uuid = this.$bit.uuid();
								return val
							});
							this.listLoad = false;
							this.isLoad = false;
							await this.$loading.hide();
						})
			}else{
				await this.$http.post(url, getListData,{bitload:false}).then(async res=>{
					if(this.tablePageData.currPageNo==1){
						if(this.ywdy.hddy.llywmc.indexOf('首次登记')!=-1||this.ywdy.hddy.llywmc.indexOf('期房')!=-1||this.ywdy.hddy.llywmc.indexOf('期转现')!=-1){
							this.listData = res.zh1.filter(val=>{val.uuid = this.$bit.uuid(); return val});
						}else{
							this.listData = res.filter(val=>{val.uuid = this.$bit.uuid(); return val});
						}
						
					}else{
						if(this.ywdy.hddy.llywmc.indexOf('首次登记')!=-1||this.ywdy.hddy.llywmc.indexOf('期房')!=-1||this.ywdy.hddy.llywmc.indexOf('期转现')!=-1){
							this.listData = [...this.listData,...res.zh1.filter(val=>{val.uuid = this.$bit.uuid(); return val})];
						}else{
							this.listData = [...this.listData,...res.filter(val=>{val.uuid = this.$bit.uuid(); return val})];
						}
						
					}
					this.listLoad = false;
					this.isLoad = false;
					await this.$loading.hide();
				})	
			}
		},
		//处理选择的房屋信息
		dealSelectHFn(){
			let returnData = [];
			this.listData.forEach(zh=>{
				let lszh = Object.assign({},zh);
				delete lszh.hList;
				delete lszh.hlist;
				delete lszh.lpb;
				lszh.hlist = [];
				if(zh.lpb){
					zh.lpb.dy.forEach(dy=>{
						dy.c.forEach(c=>{
							c.h.forEach(h=>{
								if(h.sfyx=='1'){
									let hObj = {...h};
									lszh.hlist.push(hObj);
								}
							})
						})
					})
					if(lszh.hlist&&lszh.hlist.length>0){
						returnData.push(lszh);
					}
				}
			})
			return returnData;
		},
		//申请业务
		async applyFn(){
			await this.$loading.show();
			let postZhArr = this.dealSelectHFn();
			console.log(postZhArr)
			if(postZhArr.length<1){
				await this.$loading.hide();
				await this.$message.warning('请先选择不动产!');
			}else{
				if(this.versionType.indexOf('北海')>=0&&this.ywdy.hddy.sjywmc.indexOf('期房买卖')>=0){
					let sendData = {};
					sendData.ywxh = this.ywxh;
					sendData.fwxx = [];
					postZhArr.forEach(val=>{
						for(let i = 0; val.hlist.length > i; i++){
							let bbb = {};
							bbb.fbm = val.hlist[i].fbm;
							bbb.fh = val.hlist[i].fh;
							sendData.fwxx.push(bbb);
						}	
					})
					await this.lzjy(sendData)
					this.$loading.show()
				}

				let validateArr = [];
				postZhArr.forEach(val=>{
					validateArr = [...validateArr,...val.hlist];
				})
				//校验 选择房屋 状态ywxl一致
				let canNext = true;
				//20230413 在建工程抵押不校验
				if(this.ywdy.hddy.hdczqllb==='抵押权'&&this.ywdy.hddy.sjywmc.indexOf('在建工程')!=-1){
					canNext = true;
				}else{
					for(let val of validateArr) {
						if(val.ywxl!=validateArr[0].ywxl){
							console.log(val,validateArr[0])
							canNext = false;
							break;
						}
					}
				}
				if(canNext){
					//校验是否可申请
					await this.$http.post("/v2/business/validateCanDone",{ywxh:this.ywxh,fwxx:validateArr},{bitload:false}).then(async response=>{
						//获取每个房子的七大段 应校验权利人是否一致~
						//目前只取了第一套
						await this.$http.all(this.postArrFn([validateArr[0]])).then(async res=>{
							let jdqlsyqArr =[];
							let jdgrArr =[];
							res.forEach(modulesData=>{
								if(modulesData.jd_gr&&modulesData.jd_gr.length>0){
									modulesData.jd_gr.forEach(gr=>{
										if(gr.qllb==this.ywdy.hddy.hdczqllb&&(gr.grlb=='受让方'||gr.js=='受让方')){
											jdgrArr.push(gr)
										}
									})
								}	
								if(modulesData.jd_ql&&modulesData.jd_ql.syq&&modulesData.jd_ql.syq.length>0){
									modulesData.jd_ql.syq.forEach(syq=>{
										syq.fbm = modulesData.yd_f.zhlist[0].hlist[0].fbm;
										syq.hdjdydm = modulesData.yd_f.zhlist[0].hlist[0].hdjdydm;
										syq.zl = modulesData.yd_f.zhlist[0].hlist[0].zl;
										jdqlsyqArr.push(syq);
									})
									postZhArr.forEach(zh=>{
										if(zh.hlist){
											zh.hlist.forEach(h=>{
												if((h.fbm&&h.fbm==modulesData.yd_f.zhlist[0].hlist[0].fbm)||(h.hdjdydm&&h.hdjdydm==modulesData.yd_f.zhlist[0].hlist[0].hdjdydm)||(h.zl&&h.zl==modulesData.yd_f.zhlist[0].hlist[0].zl)){
													h.cjjg = modulesData.jd_ql.syq[0].cjjg;
												}
											})
										}
									})
								}	
							})
							let indexModulesData = await this.$bit.modulesDataFn(res[0]);
							indexModulesData.yd_f.zhlist = postZhArr;
							indexModulesData.jd_ql.syq = jdqlsyqArr;
							indexModulesData.jd_gr = jdgrArr;
							indexModulesData.ywxh = this.ywxh;
							indexModulesData.businessinfo.wqxtywzt = validateArr[0].ywxl?validateArr[0].ywxl:'';
							if(this.$route.query.ywxlxh){
								indexModulesData.hd.ywxlxh = this.$route.query.ywxlxh;
								indexModulesData.hd.ywxlxhAbled = false;
							}else{
								indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;					
							}	
							indexModulesData = await this.$bit.modulesDataFn(indexModulesData);
							if(this.ywdy.hddy.sjywmc.indexOf('抵(买卖)')!=-1){
								indexModulesData.sfcjdyyw = '是';
							}
							//获取联系信息
							await this.$bit.getLxxxFn(indexModulesData,this.ywdy.hddy).then(async (resModulesData) => {
								indexModulesData = resModulesData;
								if(this.$bit.isKFQYFn()=='否'){
									if(indexModulesData.hd.sfygdj=='否'&&indexModulesData.hd.sfjyba=='否'){
										indexModulesData = this.$bit.addJDGRFn(indexModulesData,this.ywdy.hddy);
										indexModulesData = this.$bit.addJDQLFn(indexModulesData,this.ywdy.hddy,this.grInfo);
									}else{
										indexModulesData = this.$bit.addDLRFn(indexModulesData,this.ywdy.hddy,'jd');
									}
								}else if(this.$bit.isKFQYFn()=='是'){
									indexModulesData = this.$bit.addDLRFn(indexModulesData,this.ywdy.hddy,'yd');
								}
								//初始化快递信息
								indexModulesData = this.$bit.initKDXXFn(indexModulesData);
								//获取房屋信息之后先保存一次,即先生成业务编号
								//await this.$loading.hide();
								console.log('初次保存的数据:',indexModulesData)
								//邢台 期房 带押交易
							    if(this.versionType.indexOf('邢台')!=-1&&this.ywxh=='15791'){
									let dq_grqch=''
									let dq_zjhm=''
									let dq_fbm=''
									let dq_fh=''
									let dq_bdcdyh=''
									let dq_zl=''
									indexModulesData.yd_gr.map( val => {
									if ( val.grlb=='出让方' ) {
										dq_grqch=val.grqch
										dq_zjhm=val.zjhm
										return
									}
									});
									indexModulesData.yd_f.zhlist.forEach(v=>{
										v.hlist.forEach(m=>{
										dq_fbm=m.fbm
										dq_fh=m.fh
										dq_zl=m.zl
										dq_bdcdyh=m.hdjdydm
										})
									})
									await this.$http.post('/v2/business/validate/validateCheckFwDyzt',{
										fwxx:[{
											fbm:dq_fbm,
											fh:dq_fh,
											zl:dq_zl,
											bdcdyh:dq_bdcdyh,
											grqch:dq_grqch,
											zjhm:dq_zjhm,
										}],
										ywxh:this.ywxh
										},{ bitload: false }).then(async res=>{
											if(res.hasDy){
												this.hasDy=res.hasDy
												this.$confirm(`该不动产存在抵押!请知晓`,[{
												text:'知道了'
												}])
											}else{
												this.hasDy=false
											}
											 //邢台期房-房屋有抵押 不传ywxlxh
											if(this.versionType.indexOf('邢台')!=-1){
												delete indexModulesData.hd.ywxlxh
											}
											await this.$bit.saveFn(indexModulesData,this.ywdy.hddy,this.ywxh,'').then(async res1=>{
												await this.$loading.hide();
												await this.$message.success('业务生成成功!');
												await this.$bit.router.push('/detail_qf',{ywbh:res1,ywxh:this.ywxh});
											})
										})
								}else{
                                    if(this.ywdy.hddy.sjywmc == '首次登记'){
										indexModulesData =  this.scdjDataChange(indexModulesData)
									}
									await this.$bit.saveFn(indexModulesData,this.ywdy.hddy,this.ywxh,'').then(async res1=>{
										await this.$loading.hide();
										await this.$message.success('业务生成成功!');
										if(this.ywdy.hddy.sjywmc == '首次登记'){
                                            await this.$bit.router.push('/detail_scdj',{ywbh:res1,ywxh:this.ywxh});
										}else{
                                            await this.$bit.router.push('/detail_qf',{ywbh:res1,ywxh:this.ywxh});
										}
										
									})
								}
							});
						})
						
					})
				}else{
					await this.$loading.hide();
					await this.$confirm('选择的房屋状态不一致,无法申请!',[{text:'知道了'}]);
				}
			}
			
		},
		//申请业务
		async applyFn1(item){
			console.log(item)
			await this.$http.post("/v2/business/validateCanDone",{ywxh:this.ywxh,fwxx:item},{bitload:false}).then(async response=>{

			})
		},
		lzjy(sendData){
			return new Promise((reslove,reject)=>{
				this.$http.post("/v2/business/validate/checkFwlzzt", sendData).then( res => {//校验房屋状态
					if(res && res.indexOf('请确认是否继续提交业务') != -1){
						this.$confirm(res, [
							{
								text: '取消',
								onPress:()=>{
									this.$loading.hide()
								}
							},
							{
								text: '确认',
								onPress: async () => {
									reslove()
								}
							}
						])
					}else{
						reslove()
					}
				})
			})
		},
		//生成请求
		postArrFn(validateArr){
			let postArr = [];
			validateArr.forEach(h=>{
				let url;
				if(h.ywxl&&(h.ywxl.indexOf('已认购')!=-1||h.ywxl.indexOf('已网签')!=-1||h.ywxl.indexOf('已备案')!=-1)){
					url = '/businesslpb/getblscqyxx';
				}else if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
					//中途上车 购房人发起
					url = '/businesslpb/getblscqyxx';
				}else{
					url = '/businesslpb/getHouseDetail';
				}
				let data = {...this.searchData, jzhwzht:2,ywxh: this.ywxh,...h,...{dqdwlb:this.grInfo.dqdwlb,sjywmc:this.ywdy.hddy.sjywmc,llywmc:this.ywdy.hddy.llywmc}};
				postArr.push(this.$http.post(url,data,{bitload:false}));	
			})
			return postArr;
		},
		//期转现 生成业务
		async toXApplyFn(item){
			let postZH = {...item};
			delete postZH.lpb;
			//获取房屋
			await this.$loading.show();
			await this.$http.post("/businesslpb/getlpb", {...this.searchData,ywxh:this.ywxh,...postZH},{bitload:false}).then(async res=>{
				if(res.lpb&&res.lpb.length>0){
					let postData = {
						ywxh:this.ywxh,
						hd:{
							ywxlxh:this.ywdy.ywxl[0].ywdyxh
						},
						zh:{
							qzh:postZH,
							xzh:null,
							f:[],
							qf:res.lpb
						},
					}
					res.lpb.forEach(val=>{
						postData.zh.f.push({
							qf:[val],
							xf:null
						})
					})

					//生成业务
					await this.$http.post("/v2/business/saveQzxData", postData,{bitload:false}).then(async res1=>{
						await this.$loading.hide();
						await this.$message.success('业务生成成功!');
						await this.$bit.router.push('detail_qzx',{ywxh:this.ywxh,ywbh:res1});
					})
				}else{
					await this.$loading.hide();
					await this.$confirm('未查询到该幢下户信息!',[{text:'知道了'}])
				}	
			}).catch(async err=>{
				await this.$loading.hide();
			})
			
		},

		//首次登记数据转换
		scdjDataChange(indexModulesData){
			let data = JSON.parse(JSON.stringify(indexModulesData)) 
			data.jd_gr = indexModulesData.yd_gr.filter(item=>{
				return item.qllb == '所有权'
			})
			data.jd_gr.forEach(item=>{
				item.grlb = '受让方'
				item.js = '受让方'
			})
			data.jd_ql = {syq:[],xzq:[],yyq:[],dyq:[]}
			data.jd_ql.syq = JSON.parse(JSON.stringify(data.yd_ql.syq )) 
			data.jd_f = data.yd_f
			data.zjr = []
			data.zjr.push({
				dwlb: this.grInfo.dwinfo.dwlb,
				dwqch: this.grInfo.dwinfo.dwqch,
				dwxh: this.grInfo.dwinfo.dwxh,
				grqch: this.grInfo.grqch,
				grxh: this.grInfo.grxh,
				zjhm: this.grInfo.zjhm,
				zjlb: '居民身份证',
				zjrlb: '将登代理人',
				qllb: this.ywdy.hddy.hdczqllb,
				grlb:'将登代理人',
				js:'将登代理人',
				lxdh: this.grInfo.lxdh,
				
				sfyx: '1'
			})
			return data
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
