<template>
<div class="page-apply-yuShou" v-if="!ifShow" >
    <div class="step">
			<div>
				<v-tabs v-model="Step"  
				 next-icon="mdi-arrow-right"
                 prev-icon="mdi-arrow-left"
                 show-arrows
				 center-active
				 left>
					<v-tab :value="0">1.业务</v-tab>
					<v-tab :value="1">2.开发企业</v-tab>
					<v-tab :value="2">3.项目</v-tab>
					<v-tab :value="3">4.宗地</v-tab>
					<v-tab :value="4">5.幢</v-tab>
					<v-tab :value="5">6.建设进度情况</v-tab>
					<v-tab :value="6">7.价格备案情况</v-tab>
					<v-tab :value="7">8.自留房源</v-tab>
					<v-tab :value="8">9.销售方式</v-tab>
					<v-tab :value="9">10.抵押情况</v-tab>
					<v-tab :value="10">11.预售资金监管</v-tab>
					<v-tab :value="11">12.物业服务</v-tab>
					<v-tab :value="12">13.预售行为承诺</v-tab>
					<v-tab :value="13">14.附件</v-tab>
					<v-tab v-if="ywdy.hddy.hdwzh != '首活动'" :value="14">15.相关附件</v-tab>
				</v-tabs>
			</div>
		</div>
		
			<div class="pa-2" v-show="Step == 0">
						<!-- 活动 -->
					<div class="modules-div">
						<v-card flat>
						
						<div class="modules-content" style="margin-top: 20px;">
							<v-card outlined>
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
						</v-card>
					</div>
			</div>
			
			<!-- 企业 -->
			<div class="pa-2 paddingbox" v-show="Step == 1">
				<kaifaqiye :ywbh="ywbh" :canEdit='canEdit' :ywdy="ywdy"  :data="kaifaqiye"  :fr='fr' :dlr='dlr' :fzr='fzr'></kaifaqiye>
			</div>
			<!-- 项目 -->
			<div class="pa-2 paddingbox" v-show="Step == 2">
				<xiangmu :ywbh="ywbh" :canEdit='canEdit' :ywdy="ywdy" :data="ywData"></xiangmu>
			</div>
			<!-- 宗地 -->
			<div class="pa-2 paddingbox" v-show="Step == 3">
				<zongdi :ywbh="ywbh" :canEdit='canEdit' :ywdy="ywdy" :data="ywData"></zongdi>
			</div>
			<!-- 幢 -->
			<div class="pa-2 paddingbox" v-show="Step == 4">
				<zhuang ref='zhuangvalue' :ywbh="ywbh" :ywdy="ywdy"  :data="ywData" :canEdit='canEdit'></zhuang>
			</div>
			<!-- 进度 -->
			<div class="pa-2 paddingbox" v-show="Step == 5">
				<jingdu :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :kcr='kcr' :canEdit='canEdit'></jingdu>
			</div>
		      <!-- 价格备案情况 -->
			<div class="pa-4 paddingbox" v-show="Step == 6">
                <jiagebeian ref="jiagebeian" v-if='!ifShow' :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :canEdit='canEdit'></jiagebeian>
			</div>

             <div  class="pa-4 paddingbox" v-show="Step == 7">
				 <fangyuan :ywbh="ywbh" :canEdit='canEdit' :ywdy="ywdy" :data="ywData"> </fangyuan>
			 </div>
			<!-- 6.销售计划 -->
			<div class="pa-4 paddingbox" v-show="Step == 8">
				<cqxsfa ref="xiaoshou" :zhuangfwlxObj='cafwlxshow' :jiagehuishangzhuang='jiagehuishangzhuang' @zhuzhai='fileZhuzhai'  @zhdjdydm='zhuangadd' @changexiaoshou='changefujian' :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :canEdit='canEdit' :dwinfoData="dwinfoData"></cqxsfa>
			</div>

			<!-- 7.抵押 -->
			<div class="pa-2 paddingbox" v-show="Step == 9">
				<cqdyqk  ref="dyqk" @zhdjdydm='zhuangadd' :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :dwinfoData="dwinfoData" :canEdit='canEdit'></cqdyqk>
			</div>
          
			<!-- 8.预售资金监管 -->
			<div class="pa-4 paddingbox" v-show="Step == 10">
				<zijin  ref="zijin" :ywbh="ywbh" :ywdy="ywdy" :canEdit='canEdit' :data="ywData"></zijin>
			</div>

			<!-- 9.物业服务 -->
			<div class="pa-4 paddingbox" v-show="Step == 11">
				<wuyefuwu ref='wuyefuwu' :zhuangfwlxObj='cafwlxshow'  :ywbh="ywbh" :ywdy="ywdy" :canEdit='canEdit' :data="ywData" :wyfwqy='wyfwqy' :wybabm='wybabm' :wyxpqy='wyxpqy' ></wuyefuwu>
			</div>


			<div class="pa-2 paddingbox" v-show="Step == 12">
				<v-form ref="form" lazy-validation>
						<div class="modules-div">
							<v-card flat>
							<div class="bit-title"><bit-title title="预售行为承诺"></bit-title></div>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-2 pb-3 pt-1">
										<span style="color: forestgreen;">
											<p>1、本方案各项内容申报属实，并严格履行本方案中的各项内容。如方案内容发生变更，本公司将按规定向当地房地产交易监督管理部门办理备案。</p>
											<p>2、严格遵守国家法律法规，合法、诚信经营，公平公正公开销售商品房；不捏造、散布涨价信息、虚假宣传等方式恶意炒作、哄抬房价，扰乱市场秩序。</p>
											<p>3、有序接待到访客户，不集中组织购房人登记办卡，不集中组织开盘活动，避免引起购房现场排长队和秩序混乱。</p>
											<p>4、未取得商品房预售许可证，不以认购、预订、排号、发卡等方式向买受人收取定金、预订款、诚意金等费用，不擅自销售商品房；不采取任何形式变相收款、落位、锁房；不以存款证明、冻结资金等强制资金限制作为看房条件。</p>
											<p>5、自取得商品房预售许可证10日内在销售现场醒目位置公示房源信息，并一次性公开销售全部房源，不捂盘惜售或囤积房源，不预留关系房源、内部房源；收取购房者预定款性质费用时，按照可销售房源与需求购房者1：1的比例确定交款购房户数，不高于可售房源数量收取购房者预定款性质费用。</p>
											<p>6、在 年 月 日前（应在开盘时间前3日），按照价格主管部门的规定，制作每幢预售商品房面积价格公示栏，并在销售现场公示每套预售商品房的建面、套面销售价格，以及与商品房价格密切相关的因素。严格按照不高于在主管部门备案的“一房一价”价格销售商品房，不自行或委托第三方收取除房价款外的“会员费”“团购费”“信息咨询费”“茶水费”“指标费”等其他任何费用。</p>
											<p>7、采取公平公正公开的方式销售商品房，不强制要求购房人一次性付款或一次性付款优先选房，不按首付款支付比例高低差别化安排客户选房顺序，不拒绝购房人正常使用住房公积金或商业个人贷款购房；不强制要求购房人在购买商品房时一并购买车位及地下室或签订房屋装修合同等捆绑搭售行为。</p>
											<p>8、不采取返本销售或者变相返本销售的方式销售商品房，不采取售后包租或者变相售后包租的方式销售未竣工商品房。</p>
											<p>9、本公司或委托的销售代理机构不在企业内部系统、互联网平台、网络自媒体、APP软件、销售现场等发布任何与中小学入学资格相关的广告宣传，不出现“名校”“学区房”“学位房”“学府房”“指标房”等词语。在商品房销售过程中，不以任何方式与商品房买受人签订或约定中小学入读协议。</p>
											<p>10、每幢预售商品住房中若有自留商品住房的，将在备注栏中明确房屋数量和用途，自留房源数原则上不得超过办理预售总房源的10%，自留房源在办理新建房屋首次登记前，不对外进行销售。</p>
											<p>11、在售房现场主动公示房地产管理部门批准的预售商品房幢号、套数和面积，并进行购房风险提示，欢迎群众举证举报，加强公司内部审计，规范公司人员从业行为。</p>
											<p>若违背以上承诺，自愿接受暂停网上签约、暂缓后续项目预售许可办理等行政限制措施，并立即整改；若发现公司销售人员有违规行为，将对销售人员进行严厉处罚直至解除劳动合同，若发现代理销售的中介机构及人员有违规收取其他费用等违规行为，将解除代理协议，并与代理机构共同承担相应责任；发现违法行为的，及时移送有关机关查处。</p>
											</span>
											<v-row justify="center" align="center">
											<v-checkbox v-model="checkbox"  :rules="[v => !!v || '请同意预售承诺相关协议']" required color="green">
												<template v-slot:label>
												<div @click.stop>
													是否同意该预售行为承诺?
												</div>
												</template>
											</v-checkbox>
											</v-row>
									</v-card-text>
								</v-card>
							</div>
							</v-card>
						</div>
				</v-form>
			</div>

			<div class="pa-2 paddingbox" v-show="Step == 13">
				<template v-if='zjlbData.length>0'>
					<div style='padding-top:10px'><v-btn @click='fujianshowbox=true'>文件拖曳预览</v-btn></div>
					<up-load :ywbh="ywbh" :uploadAble="ywdy.hddy.hdwzh == '首活动'" :zjlbData="zjlbData"></up-load>
				</template>
			</div>

			<div class="pa-2 paddingbox" v-show="Step == 14">
				<template v-if='zjlbData.length>0'>
					<div style='padding-top:10px'><v-btn @click='xiangguanshow=true'>相关文件拖曳预览</v-btn></div>
					<up-load :ywbh="ywbh" :uploadAble="ywdy.hddy.hdwzh == '首活动'" :zjlbData="xiangguanfile"></up-load>
				</template>
			</div>


		<div class="classbts" v-if='canEdit'>
			<div class="btn-div">
				<v-row justify="center">
					<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
						<bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap ></bit-tip>
						<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
							<v-btn class="px-3" x-large dark color="#FF9652" v-if="qianZhangObj.status=='2'" @click="submitFn">提交管理部门</v-btn>
							<v-btn class="px-3" x-large dark color="#FF9652"  v-if="qianZhangObj.status=='0'" @click="saveFn">保存</v-btn>
							<v-btn class="px-3" x-large dark color="#FF9652"  v-if="qianZhangObj.status=='0'" @click="SubmitQianZhang">提交给签章人员</v-btn>
							<v-btn class="px-3" x-large dark color="#FF9652"  v-if="qianZhangObj.status=='1'" >等待签章完成</v-btn>
						</div>
					</v-col>
				</v-row>
			</div>
		</div>
	<!-- 附件悬浮框 -->
    <xuanfukuang :showbox='fujianshowbox' @cancelShowfujian='fujianshowbox=false'  :imgArr='zjlbData'></xuanfukuang>
	<xuanfukuang :showbox='xiangguanshow' @cancelShowfujian='xiangguanshow=false'  :imgArr='xiangguanfile'></xuanfukuang>
</div>



</template>

<script>
import Vue from 'vue'
import { nameExit } from '@/pages/apply/name';
import cqxsfa from '@/components/yushou/cqxsfa.vue';
import cqdyqk from '@/components/yushou/cqdyqk.vue';
import kaifaqiye from '@/components/yushou/kaifaqiye.vue';
import xiangmu from '@/components/yushou/xiangmu.vue';
import zongdi from '@/components/yushou/zongdi.vue';
//import upLoad from '@/components/uploads/zjdata';
import zhuang from '@/components/yushou/zhuang';
import jingdu from '@/components/yushou/jingdu';
import zijin from '@/components/yushou/zijin';
import fangyuan from '@/components/yushou/fangyuan';
import wuyefuwu from '@/components/yushou/wuyefuwu';
//import jieneng from '@/components/yushou/jieneng';
import jiagebeian from '@/components/yushou/jiagebeian';
import upLoad from '@/components/uploads/zjdata';

import xuanfukuang from '@/components/XuanFuKuang/index.vue';
import familyMembersStaff副本Vue from '../../components/modules/familyMembersStaff - 副本.vue';

export default {
	components: { kaifaqiye,xiangmu,zhuang,jingdu,cqxsfa,zijin,wuyefuwu,cqdyqk,jiagebeian,upLoad,zongdi,fangyuan,xuanfukuang},
    name:'xiaoshoufangan',
	data(){
		return {
			//值不产生改变
			Step:0,
			ywdy: null,
			ywbh:null,
			ywxh:null,
			ifShow:true,
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            hdjdydm:'',
			danyuanIndex:[],
			allChoose:[],
			//三个角色
			fr:{
				grlb: "法定代表人"
			},
			dlr:{
				grlb: "法定代理人"
			},
			fzr:{
				grlb:"项目负责人",
			},
			kcr:{},
			kaifaqiye:{},

			//销售方案需要的对象
			dwinfoData:{},

			//物业服务需要
			qqwygl:'',
			wybabm:{
				dwlb:"住建/房管",
				grlb:"住建/房管",
				zjlb:"统一社会信用代码",
				js:"住建/房管"
			},
			wyxpqy:{
				dwlb:"业主委员会",
				grlb:"业主委员会",
				zjlb:"统一社会信用代码",
				js:"住建/房管"
			},
			wyfwqy:{
				dwlb:"物管企业",
				grlb:"物管企业",
				zjlb:"统一社会信用代码",
				js:"住建/房管"
			},
			checkbox:true,

			zjlbData:[],
			canEdit:true,

			fujianshowbox:false,
			xiangguanshow:false,
			xiangguanfile:[],

			qianZhangObj:{},

			daixiaofujian:{},

			jiagehuishangzhuang:[],


			jiagehuishangcailiao:{},
 
            

			cqfwlx:[],

			cafwlxshow:false,
		}
	},
	async mounted(){
	
		this.ifShow = true


		this.$loading.show();

		let itemstttt = JSON.parse(localStorage.getItem("tempSelectList")).zhgdxj
        if(!itemstttt){
        localStorage.removeItem('tempSelectList') 
         let cqres =    await Vue.prototype.$http.get('/dictionary/all', { errorHandle:false})
			let tempSelectList = {};
			for (let dicObj of cqres) {
				if (tempSelectList[dicObj.dictype]) {
					tempSelectList[dicObj.dictype].push(dicObj);
				} else {
					tempSelectList[dicObj.dictype] = [];
					tempSelectList[dicObj.dictype].push(dicObj);
				}
			}
			Vue.prototype.$bit.storage.setItem('tempSelectList', JSON.stringify(tempSelectList));
			Vue.prototype.$selectList = tempSelectList;
        }

        this.ywbh = this.$route.query.ywbh
		try{
            let cqfwghyt = JSON.parse(localStorage.getItem('tempSelectList')).cqfwghyt
			this.cqfwlx = cqfwghyt.map(item=>{
			    return item.dickey
			})
		}catch(e){
            
		}
	   
	
		await this.getYwdy()
		await this.getDanwei()

		await this.newQianZi(async ()=>{
            await this.init()
			
			this.getfujian()
			this.getjghsfujian()
			this.fileSort()
		})
		
		
	},
	methods:{
		init(){
			//先获取业务定义
			return new Promise((reslove,reject)=>{
				this.$loading.show()
				//再获取详情
				this.$api.queryDetailData({ywbh:this.ywbh}).then(res=>{
					this.ywxh = res.ywxh;
					this.ywbh = res.ywbh;
					this.ywData  =  res
					try{
                        this.ywData.jd_f.fpq = this.ywData.jd_f.pq.split('/')[0]
					    this.ywData.jd_f.zpq = this.ywData.jd_f.pq.split('/')[1]
					}catch(e){}
				
					//开发企业页签数据处理
					let showfzr = false
					let showfr = false
					let showdlr = false
                    
					//销售方式添加字典兼容模式
					this.cafwlxshow = false
					try{
                        this.ywData.jd_f.zhlist.forEach(zh=>{
							if(zh.jzwjbyt.indexOf(',')<0){
                                if(this.cqfwlx.indexOf(zh.jzwjbyt)<0){
									throw  "存在不标准的字典值输入"
								}
							}else{
                                let cqfwyt = zh.jzwjbyt
								cqfwyt = cqfwyt.split(',')
								cqfwyt.forEach(item=>{
									if(this.cqfwlx.indexOf(item)<0){
										throw  "存在不标准的字典值输入"
									}
								})
							}
							
						})
					}catch(e){
						console.log(e)
						this.cafwlxshow = true
					}
					console.log(this.cafwlxshow)
					
				
					this.ywData.jd_gr.forEach(item=>{
						if(item.qllb=='所有权'&&item.js=='出让方'){
							this.kaifaqiye = item
							if(item.grxx!=null&&item.grxx!=undefined){
								item.grxx.forEach(itemt=>{
									
									if(itemt.grlb == '法定代表人'){
										this.fr = itemt
									}
									if(itemt.grlb=='法定代理人'){
										this.dlr = itemt
									}
									if(itemt.grlb == '项目负责人'){
										showfzr = true
										this.fzr = itemt}
									if(itemt.grlb == '勘察联系人'){
                                        this.kcr = itemt
									}
								})
							}else{
								this.kaifaqiye.grxx = []
							}
							
						}
						if(item.dwlb == '物管企业'){
							this.wyfwqy = item
						}
						if(item.dwlb == '住建/房管'){
							this.wybabm = item
						} 
						if(item.dwlb == '业主委员会'){
							this.wyxpqy = item
						}
					})
					
					//判断是否存在 项目负责人 法定代理人  法定代表人
					if(!showfzr){
						this.kaifaqiye.grxx.push(this.fzr)
					}
					if(!showfr){
						this.kaifaqiye.grxx.push(this.fr)
					}
					if(!showdlr){
						this.kaifaqiye.grxx.push(this.dlr)
					}
					
					//防止有些项目土地出让金没有填写
					// if(this.ywData.jd_f.xmtdcrj==''||this.ywData.jd_f.xmtdcrj==null||this.ywData.jd_f.xmtdcrj==undefined){
					// 	this.ywData.jd_f.xmtdcrj = (this.ywData.jd_f.lmdj *10000) * (this.ywData.jd_f.jzmj*10000)/10000/10000
					// }

				    //以前规划用途没有字典   在这里添加兼容模式  如果规划用途全是标准的字典值就按照字典值筛选页面输入框
					
				    this.ifShow = false
					this.$loading.hide()
					reslove()
				})
			})
			
		},
		//获取ywdy
		getYwdy(){
			return new Promise((reslove,reject)=>{
                this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
						this.ywdy = res;
						if (this.ywdy.ywxl.length == 0) {
							this.ywdy.ywxl.push(this.ywdy.ywdy);
						}
						this.selectYwxl = this.ywdy.ywdy.ywdyxh;
						if(this.ywdy.hddy.hdwzh=='首活动' && this.ywdy.hddy.xtmc == '一体化' ){
							this.canEdit = true;
						}else{
							this.checkbox = true
							this.canEdit = false;
						}
						reslove()
				})
			})
		},
		//获取单位信息
        getDanwei(){
			return new Promise((reslove,reject)=>{
                this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
					this.dwinfoData = res ? res : {};
					reslove()
				})
			})
		},
		//获取附件列表
		async getfujian(){
			if(this.ywdy.hddy.hdwzh == "首活动"){
				this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(async (res) => {
					this.zjlbData = res.total; 

					this.zjlbData.forEach(item=>{
						if(item.wjmc=='代理销售资料（经纪机构备案证明、委托代理合同、营业执照）'){
							this.daixiaofujian = JSON.parse(JSON.stringify(item))
						}
						if(item.wjmc=='价格会商结果证明材料'){
							this.jiagehuishangcailiao = JSON.parse(JSON.stringify(item))
						}
					})
					let filearr = []
					let daixiao = true
					
					this.ywData.jd_gr.forEach(item=>{
						if(item.dwlb=='开发企业'){
							if(item.jslb!='联建'){
                                filearr.push('属联合开发项目的收取各方签订《联建房屋分配协议》')
							}
						}
						if(item.dwlb=='代销企业'){
							daixiao = false
						}

					})
					if(daixiao){
						filearr.push('代理销售资料（经纪机构备案证明、委托代理合同、营业执照）')
					}

					let zhuzhai = false
					let zhuangxiu = false
					let xszhuzhai = false
					this.ywData.jd_f.zhlist.forEach(item=>{
						if(item.zzmj>0){

						}else{
							//住宅面积小于0  判断为幢不是住宅
							zhuzhai = true
						}
                        //判断是否有住宅装修交付
						if(item.sfcpzfjf==1){
						
                            zhuangxiu = true
						}
						//判断是否有销售住宅面积
						if(item.bcxszzmj>0){
                            xszhuzhai = true
						}
					})
					if(!zhuzhai){
						filearr.push('经规划部门盖章的分层平面图（非住宅）')
					}
					if(!zhuangxiu){
						filearr.push('装修施工许可证')
					}
					if(!xszhuzhai){
						filearr.push('价格会商结果证明材料')
					}
					filearr.push('审核人员上传资料')
					this.zjlbData = this.zjlbData.filter(file=>{return filearr.indexOf(file.wjmc)<0})
				
				});
			}else{
				let fujiancesh= []
                fujiancesh = await this.$api.getZjList({ ywbh: this.$route.query.ywbh })
                this.zjlbData = fujiancesh.total
				this.zjlbData = this.zjlbData.filter(file=>{
                    return  file.uploadList.length && file.uploadList.length>0
                })
				let Zxharr = []
				this.ywData.jd_f.zhlist.forEach(item=>{
					Zxharr.push(item.zxh+'')
				})
				this.$http.post('/file/get/picture/list',{zxhList:[...Zxharr],ywbh:this.$route.query.ywbh}).then(res=>{
					this.xiangguanfile = []
					//将相同文件类型的文件链接进行合并展示
					res.total.forEach(item=>{
						let tianjia = true
						if(this.xiangguanfile.length>0){
						this.xiangguanfile.forEach(img=>{
							if(img.wjmc==item.wjmc){
								img.uploadList = [...img.uploadList,...item.uploadList]
								tianjia = false
							}
						})
						if(tianjia){
							this.xiangguanfile.push(JSON.parse(JSON.stringify(item)))
						}
						}else{
							this.xiangguanfile.push(item)
						}
					})
					this.xiangguanfile =  this.xiangguanfile.filter(file=>{
                        return  file.uploadList.length && file.uploadList.length>0
                    })
				})
			}
		},
        //更新签章状态
		
		async newQianZi(callback){
			let qianzhang =  await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh})
			let qianzhangdata = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
			if(qianzhang.isExist&&qianzhangdata.type=='fail'){
				if(qianzhang.signData.isFinish){ 
				await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
				await this.$http.post('/jgdzqz/update/data',{ywbh:this.$route.query.ywbh})
				}
					}
			this.qianZhangObj = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
			if(callback){
			    callback()
			}
		},

        //提交给签章人员
		async SubmitQianZhang(){
			if(this.checkbox==false){
				this.Step = 12
				this.$message.error('请先同意预售行为承诺')
                return false
			}
			if(!this.$refs.wuyefuwu.validate()){
                this.$message.error('请将物业服务相关信息填写完成')
				this.$loading.hide()
				this.Step = 11
				return false
			}
			if(!this.$refs.xiaoshou.validate()){
                this.$message.error('请将销售方式相关信息填写完成')
				this.$loading.hide()
				this.Step = 8
				return false
			}
			if(!this.$refs.zijin.validate()){
				this.$message.error('请将监管银行信息填写完成')
				this.$loading.hide()
				this.Step = 10
				return false
			}
			
			 let fujianBoolean = await this.validatefile()
            if(!fujianBoolean){
                this.$message.error('附件未上传完成')
                return false
            }
			
			this.$loading.show()
			this.saveFn(()=>{
				this.submitFn()
			})
		},

		//提交管理部门
		async submitFn(){
			if(!this.$refs.wuyefuwu.validate()){
                this.$message.error('请将物业服务相关信息填写完成')
				this.$loading.hide()
				this.Step = 11
				return false
			}
			if(!this.$refs.xiaoshou.validate()){
                this.$message.error('请将销售方式相关信息填写完成')
				this.$loading.hide()
				this.Step = 8
				return false
			}
			if(!this.$refs.zijin.validate()){
				this.$message.error('请将监管银行信息填写完成')
				this.$loading.hide()
				this.Step = 10
				return false
			}
			 let fujianBoolean = await this.validatefile()
            if(!fujianBoolean){
                this.$message.error('附件未上传完成')
                return false
            }
			this.$loading.show()
				//先生成需要签名的文件
			    await this.$api.queryhtpage({ ywbh:this.$route.query.ywbh})
				await this.$http.post('/jgdzqz/bcywsfxyqz',{ywbh:this.ywbh,ywsfxyqz:'是'})
                let qianzhangdata = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
				await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh}).then(async qianzhang=>{
					if(qianzhang.isExist&&qianzhangdata.type=='fail'){
						if(qianzhang.signData.isFinish){
							await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
							await this.$http.post('/jgdzqz/update/data',{ywbh:this.$route.query.ywbh})
						}
					}
					await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh}).then(res=>{
						if(res.type=='fail'){
							this.$loading.hide()
							this.$confirm(res.message, [{ text: '知道了' ,onPress:()=>{this.$router.replace('/index');}},]);
						}else{
							this.$loading.show()
							this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
							await this.$loading.hide();
							await this.$message.success("提交成功!");
							this.$bit.router.replace("/index");
							})
						}
				    })
				})
			
		},

		async saveFn(callback){
			
			//传回调是为了提交管理部门时先执行保存方法
			 this.$loading.show()
			 
			 this.ywData.jd_f.zhlist.forEach(item=>{
				item.hlist[0].hdjdydm = this.ywData.jd_f.qx
			})
			 //判断是否存在以下三中企业
			 let dw = ''
			 this.ywData.jd_gr.forEach(item=>{
                dw = dw + item.dwlb
			 })
			 if(dw.indexOf('物管企业')<0){
				 this.ywData.jd_gr.push(this.wyfwqy)
			 }
			 if(dw.indexOf('住建/房管')<0){
				 this.ywData.jd_gr.push(this.wybabm)
			 }
			  if(dw.indexOf('住建/房管')<0){
				 this.ywData.jd_gr.push(this.wyxpqy)
			 }
			
			if(!this.$refs.dyqk.validate()){
                this.$message.error('请将抵押情况填写完成')
				this.$loading.hide()
				this.Step = 9
				return false
			}
			

            this.$refs.xiaoshou.savexiaoshou()
			this.$refs.wuyefuwu.savewuye()

			//修改物业费用
      await this.$api.saveData(this.ywData).then(async res => {
      	let httpArr = [];
      	if(this.$refs.dyqk&&this.$refs.dyqk.saveYsxkdyxxHttp){
      		httpArr.push(this.$refs.dyqk.saveYsxkdyxxHttp())
      	}
      	if(this.$refs.zjjg&&this.$refs.zjjg.saveYsxkzjjgHttp){
      		httpArr.push(this.$refs.zjjg.saveYsxkzjjgHttp())
      	}
      	if(httpArr.length>0){
      		this.$http.all(httpArr).then(async resArr=>{
      			if(typeof callback === "function"){
      				callback()
      			}else{
      				this.ifShow = true
      				this.init()
      			}
      		}).catch(async err=>{
      			await this.$loading.hide();
      		})
      	}else{
      		if(typeof callback === "function"){
      			callback()
      		}else{
      			this.ifShow = true
      			this.init()
      		}
      	}				
      })
		},

		zhuangadd(index){
			if(this.ywData.jd_f.zhlist[index].zhdjdydm==''||this.ywData.jd_f.zhlist[index].zhdjdydm==null){
				 	this.ywData.jd_f.zhlist[index].zhdjdydm =  this.$bit.uuid()
			}
		
		},

		async validatefile(){
            return new Promise((resolve,reject)=>{
                let  fujianvalidate = true
                     this.zjlbData.forEach(item=>{
                        if(item.uploadList.length<1&&
						   item.wjmc!='电子签名'&&
						   item.wjmc!='市场监督管理局备案的商品房买卖合同模板及附件'&&
						   item.wjmc!='市场监督管理局的商品房买卖合同模板备案证明'&&
						   item.wjmc!='其他资料（非必传资料）'&&
						   item.wjmc!='拟预售楼盘土地及建筑物未抵押证明（高新区必传）'){
                            fujianvalidate = false
                        }
                    })
                resolve(fujianvalidate)
            })
        },

		changefujian(){
			let addfujian = false
			this.ywData.jd_gr.forEach(item=>{
				if(item.dwlb=='代销企业'){
                    addfujian = true
				}
			})
			if(addfujian){
				let daixiao = true
                this.zjlbData.forEach(item=>{
                    if(item.wjmc=='代理销售资料（经纪机构备案证明、委托代理合同、营业执照）'){
						daixiao = false
					}
				})
				if(daixiao){
					 this.zjlbData.unshift(this.daixiaofujian)
				}
			}else{
				this.zjlbData = this.zjlbData.filter(file=>{return file.wjmc!='代理销售资料（经纪机构备案证明、委托代理合同、营业执照）'})
			}
		},
		//获取是否需要上传价格会商状态接口
		async getjghsfujian(){
            let zhxarr = []
			 this.jiagehuishangzhuang = []
			//如果有幢的价格会商没有做则不筛掉附件
			let shifoujiagehuishang = false
			this.ywData.jd_f.zhlist.forEach(item=>{
				zhxarr.push(item.zxh+'')
			})

			for(let i = 0;i<zhxarr.length;i++){
                let zhuanghao = []
				zhuanghao.push(zhxarr[i])
				let filearr =  await this.jghsfujian(zhuanghao)
                let fileimg = []
				let wenjianxianshi = false
				filearr.total.forEach(item=>{
					let tianjia = true
					if(fileimg.length>0){
					fileimg.forEach(img=>{
						if(img.wjmc==item.wjmc){
							img.uploadList = [...img.uploadList,...item.uploadList]
							tianjia = false
						}
					})
					if(tianjia){
						fileimg.push(JSON.parse(JSON.stringify(item)))
					}
					}else{
						fileimg.push(item)
					}
				})
				fileimg.forEach(file=>{
					if(file.wjmc=='重庆市房地产交易中心价格备案表'){
                       if(file.uploadList.length>0){
						   //有价格会商的证明材料
						   wenjianxianshi = true
						   this.jiagehuishangzhuang.push(zhxarr[i])
					   }
					}
				})
				//当有幢没有价格会商材料时
				if(!wenjianxianshi){
					shifoujiagehuishang = true
				}
			}
			
			if(!shifoujiagehuishang){
				this.zjlbData = this.zjlbData.filter(file=>{return file.wjmc!='价格会商结果证明材料'})
			}
		},
        
		async jghsfujian(zxh){
			return new Promise((reslove,reject)=>{
                 this.$http.post('/file/get/picture/list',{zxhList:[...zxh],ywbh:this.$route.query.ywbh}).then(res=>{
					 reslove(res)
				 })
			})
		},
		
         //将其他资料 排序到最后
		fileSort(){
            let qitafile = {}
            this.zjlbData.forEach(file=>{
                if(file.wjmc=='其他资料（非必传资料）'){
                    qitafile = JSON.parse(JSON.stringify(file)) 
                }
                
            })
            this.zjlbData =this.zjlbData.filter(file=>{
                return file.wjmc!='其他资料（非必传资料）'
            })
            if(qitafile.wjmc=='其他资料（非必传资料）'){
                this.zjlbData.unshift(this.qitafile)
            }

        },

		//监听住宅建筑面积
		fileZhuzhai(){
			let xszhuzhai = false
            this.ywData.jd_f.zhlist.forEach(zh=>{
				if(zh.bcxszzmj>0){
					xszhuzhai = true
				}
			})
			if(!xszhuzhai){
				this.zjlbData = this.zjlbData.filter(file=>{return file.wjmc!='价格会商结果证明材料'})
			}else{
				let showjiage = false
				this.zjlbData.forEach(item=>{
					if(item.wjmc=='价格会商结果证明材料'){
						showjiage = true
					}
				})
				if(!showjiage){
					this.zjlbData.unshift(this.jiagehuishangcailiao)
				}
			}
		},

		
	}
}
</script>

<style lang="scss" scoped>

.page-apply-yuShou{
	.classbts {
		position: fixed;
		margin-left: auto;
		margin-right: auto;
		width: 100%;
		bottom: 0px;
		z-index:0;
	}
	
	margin-top: 30px;
	margin-bottom: 100px;
	background-color: white;
	font-size: 14px;
	.modules-content.pt-3{
		margin-bottom: 20px;
	}
	.modules-content {
		width: 100%;
		margin-top: 4px;
		margin-bottom: 8px;
		position: relative;
	}
	.add-btn {
		min-width: initial !important;
		padding: 0 !important;
		margin-right: 4px;
	}
	.del-btn-div {
		width: 100%;
		display: flex;
		justify-content: flex-end;
		align-items: center;
		margin-bottom: -12px;
	}
	.del-btn {
		position: relative;
		right: 9px;
		top: 2px;
		z-index: 1;
		min-width: initial !important;
		padding: 0 !important;
	}
	.step-tools{
		position: fixed;
		right:10px;
		bottom: 150px;
		z-index: 4;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		.tool{
			display: flex;
			justify-content: center;
			align-items: center;
			background-image: linear-gradient(to left, #FFC35E, #FFA15B, #FB8633);
			color: #fff;
			width: 50px;
			height: 50px;
			border-radius: 50px;
			overflow: hidden;
			opacity: .8;
			position: relative;
			cursor: pointer;
			margin-top: 1px;
		}
		.tool_none{
			display: flex;
			justify-content: center;
			align-items: center;
			width: 50px;
			height: 50px;
			border-radius: 50px;
			overflow: hidden;
			opacity: .8;
			position: relative;
			cursor: pointer;
			margin-top: 1px;
		}
		.tool:hover{
			background-image: linear-gradient(to left, #FB8633, #FB8633, #FB8633);
		}
		.tool>i{
			color: #fff;
			font-size: 22px;
		}
	}
	.info-box{
	   
	    width: 100%;
	    .info-box-item{
	        height: 172px;
	        width: 100%;
	        padding-left: 20px;
	        box-sizing: border-box;
	        .info-title{
	            width: 100%;
	            height: 24px;
	            span{
	                  display: inline-block;
	                  width: 6px;
	                  
	                  height: 13px;
	                  background-color: #FFB25A;
	                  margin-right: 8px;
	            }
	        }
	        .info-file{
	            padding: 12px;
	            margin:  0 40px;
	           
	            height: 126px;
	            box-sizing: border-box;
	            position: relative;
	            .input{
	                position: absolute;
	                z-index: 10;
	                left: 12px;
	                top: 12px;
	                width: 102px;
	                height: 102px;
	                background: none;
	                cursor: pointer;
	                input{
	                    display: none;
	                }
	                label{
	                    display: inline-block;
	                    width: 100%;
	                    height: 100%;
	                   cursor: pointer;
	                }
	            }
	            .upload-file {
	                width: 102px ;
	                height: 102px ;
	                border: 1px dashed #8a8a8a;
	                padding-top: 0px ;
	                box-sizing: border-box;
	                margin-top: 0px ;
	                border-radius: 10px;
	                position: relative;
	               img{
	                    width: 100px ;
	                    height: 100px ;
	               }
	               .file-title{
	                   position: absolute;
	                   bottom: -30px;
	                   left: 50%;
	                   height: 30px;
	                   text-align: center;
	                   font-size: 16px;
	                   line-height: 30px;
	                   width: 200px;
	                   overflow:hidden;
	                   text-overflow:ellipsis;
	                    white-space:nowrap;
	                   transform: translate(-50%,0);
	               }
	               .delete-img{
	                    position: absolute;
	                    top:-15px;
	                    right: -15px;
	                    width: 30px;
	                    height: 30px;
	                    cursor: pointer;
	               }
	              
	              }
	        }
	    }
	}
	.a-upload {
		width:150px;
	    padding: 4px 10px;
	    height: 30px;
	    line-height: 20px;
	    position: relative;
	    cursor: pointer;
	    color: #888;
	    background: rgb(241, 242, 243);
	    border: 1px solid #ddd;
	    border-radius: 4px;
	    overflow: hidden;
	    display: inline-block;
		text-align: center;
	    *display: inline;
	    *zoom: 1
	}
	
	.a-upload  input {
	    position: absolute;
	    font-size: 100px;
	    right: 0;
	    top: 0;
	    opacity: 0;
	    filter: alpha(opacity=0);
	    cursor: pointer
	}
	
	.a-upload:hover {
	    color: #444;
	    background: #eee;
	    border-color: #ccc;
	    text-decoration: none
	}

	.step{
		position: fixed;
		right:0px;
		top: 60px;
		z-index: 4;
		width: 100%;
		// height: 60px;
		background-color: #ffffff;
		// padding-top: 9px;
		// padding-left: 8px;
		.title1{
			color: #545454;
			float: left;
			margin-right: 20px;
			margin-top: 5px;
		}
		.step_1{
			float: left;
			width: 80px;
			margin-left: -40px;
		}
		.value{
			margin-left: auto;
			margin-right: auto;
			width: 30px;
			height: 30px;
			border-radius: 30px;
			border: solid 1px #BEBEBE;
			text-align: center;
			padding-top: 3px;
			color: #BEBEBE;
		}
		.valuePre{
			margin-left: auto;
			margin-right: auto;
			width: 30px;
			height: 30px;
			border-radius: 30px;
			text-align: center;
			padding-top: 1px;
			background-color: #FFA95B;
			font-size: 18px;
			color: #ffffff;
		}
		.title_1{
			color: #FFA95B;
			text-align: center;
			margin-top: 4px;
		}
		.v-slide-group__prev{
			display: none!important;
		}
		.v-tab--active{
			background-color: #FFF2E8!important;
			color:#F6844A!important;
		}
	}
}
//楼盘表的-----
		.stepper1{
			.error--text{
				color: rgb(85, 85, 85)!important;
			}
		}
		.stepperA{
			.v-carousel__item{
				height: auto!important;
				min-height:80px;
				// max-height:calc(100% - 100px); 
				max-height: calc(100vh - 100px); 
				// max-height: 400x;
			}
		}
		
		.ps__rail-x {
		  display: block;
		  z-index: 99; /*大于fixed table 的z-index*/
		}
		.aaa{
		  color:#3b8347;
		  border: solid 1px #d1d4d6;
		  text-align: center;
		  background-color: #f56839;
		  overflow-x: hidden;
		}
		.chaoChu{
		  white-space: nowrap;
		  overflow-x: scroll;
		}
		.chaoChu_col{
		  display:inline-block;
		  width: 100px;
		  margin-right: 10px;
		  margin-top: 12px;
		}
		
		.neibu_col{
		  position: relative;
		  top: 0;
		  height:100%;
		  overflow-x: scroll;
		  white-space: nowrap;
		  padding: 0;
		}
		.classCard{
		  /* background-color: #007ae1!important;
		  color: #000; */
		  width: 100px;
		  height: 30px;
		}
		.classCardWu{
		  width: 100px;
		  height: 26px;
		  background-color: #EAE9E8!important;
		  border: dashed 1px #ABF1CA;
		}
		.classCardWu2{
		  width: 100px;
		  height: 26px;
		}
		.spanZi{
		  position: absolute;
		  top:10%;
		  bottom: 0%;
		  left: 0;
		  right: 0%;
		  z-index: 4;
		  font-weight: bold;
		  color: #313131;
		}
		.spanZi_jg{
		  position: absolute;
		  bottom: 10%;
		  left: 5%;
		  right: 0%;
		  z-index: 4;
		  font-weight: bold;
		  color: #313131;
		}
		
		.spanIcon{
		  position: absolute;
		  left: 0%;
		  z-index: 5
		}
		#bbb{
		  padding: 0;
		//   margin-top: 15.9px;
		  margin-left: 10px;
		  /*  */
		  height: 50px;
		}
		.checkBox{
		  display: inline;
		}
.paddingbox{
	padding-bottom: 100px !important;
}
		//楼盘表的-----
</style>