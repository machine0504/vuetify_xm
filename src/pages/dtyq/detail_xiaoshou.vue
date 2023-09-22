<template>
    <div>
        <div class="page-zjjg" ref="pageZjjg" v-if="!ifShow">
            <v-tabs
                v-model="tab"
                class="bit-tabs"
                :class="{ vertical: $bit.deviceType == 'PC' }"
                dark
                center-active
                :centered="false"
                :vertical="$bit.deviceType == 'PC' ? true : false"
                :grow="$bit.deviceType == 'PC' ? false : true"
                :prev-icon="undefined"
                :next-icon="undefined"
                
		    >
                <v-tab href="#tab_yewu"  key="tab_yewu" title="业务">
					<span>业务</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_yewu" key="tab_yewu">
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
                </v-tab-item>

                <v-tab href="#tab_qiye"  key="tab_qiye" title="开发企业">
					<span>开发企业</span>
				</v-tab>
                <v-tab-item  value="tab_qiye" key="tab_qiye">
                    <kaifaqiye :ywbh="ywbh" :canEdit='canEdit' :ywdy="ywdy"  :data="kaifaqiye"  :fr='fr' :dlr='dlr' :fzr='fzr'></kaifaqiye>
                </v-tab-item>

                 <v-tab  href="#tab_xiangmu"  key="tab_xiangmu" title="项目">
					<span>项目</span>
				</v-tab>
                <v-tab-item value="tab_xiangmu" key="tab_xiangmu">
                   <xiangmu :ywbh="ywbh" :canEdit='canEdit' :ywdy="ywdy" :data="ywData"></xiangmu>
                </v-tab-item>

                <v-tab href="#tab_zongdi"  key="tab_zongdi" title="宗地">
					<span>宗地</span>
				</v-tab>
                <v-tab-item  value="tab_zongdi" key="tab_zongdi">
                  	<zongdi :ywbh="ywbh" :canEdit='canEdit' :ywdy="ywdy" :data="ywData"></zongdi>
                </v-tab-item>

                <v-tab href="#tab_zhuang" :eager='showTabItem'  key="tab_zhuang" title="幢">
					<span>幢</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_zhuang" key="tab_zhuang">
                    <zhuang ref='zhuangvalue' :ywbh="ywbh" :ywdy="ywdy"  :data="ywData" :canEdit='canEdit'></zhuang>
                </v-tab-item>

                <v-tab href="#tab_jindu"  key="tab_jindu" title="建设进度情况">
					<span>建设进度情况</span>
				</v-tab>
                <v-tab-item  value="tab_jindu" key="tab_jindu">
                    <jingdu :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :kcr='kcr' :canEdit='canEdit'></jingdu>
                </v-tab-item>

                <v-tab href="#tab_jiage"  key="tab_jiage" title="价格备案情况">
					<span>价格备案情况</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_jiage" key="tab_jiage">
                    <jiagebeian ref="jiagebeian" :isPassZxh='isPassZxh'  :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :canEdit='canEdit'></jiagebeian>
                </v-tab-item>

                 <v-tab href="#tab_fangyuan"  key="tab_fangyuan" title="自留房源">
					<span>自留房源</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_fangyuan" key="tab_fangyuan">
                    <fangyuan :ywbh="ywbh" :canEdit='canEdit' :ywdy="ywdy" :data="ywData"> </fangyuan>
                </v-tab-item>

                <v-tab href="#tab_xiaoshou"  key="tab_xiaoshou" title="销售方式">
					<span>销售方式</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_xiaoshou" key="tab_xiaoshou">
                    <cqxsfa ref="xiaoshou" :zhuangfwlxObj='cafwlxshow' :isPassZxh='isPassZxh'  @zhuzhai='fileZhuzhai'  @changexiaoshou='changefujian' :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :canEdit='canEdit' :dwinfoData="dwinfoData"></cqxsfa>
                </v-tab-item>

                <v-tab  href="#tab_diya"  key="tab_diya" title="抵押情况">
					<span>抵押情况</span>
				</v-tab>
                <v-tab-item :eager='showTabItem'  value="tab_diya" key="tab_diya">
                    <cqdyqk  ref="cqdyqk" :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :dwinfoData="dwinfoData" :canEdit='canEdit'></cqdyqk>
                </v-tab-item>

                <v-tab href="#tab_zijin"  key="tab_zijin" title="预售资金监管">
					<span>预售资金监管</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_zijin" key="tab_zijin">
                    <zijin  ref="zijin" :ywbh="ywbh" :ywdy="ywdy" :canEdit='canEdit' :data="ywData"></zijin>
                </v-tab-item>

                <v-tab href="#tab_wuye"  key="tab_wuye" title="物业服务">
					<span>物业服务</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_wuye" key="tab_wuye">
                    <wuyefuwu ref='wuyefuwu' :zhuangfwlxObj='cafwlxshow'  :ywbh="ywbh" :ywdy="ywdy" :canEdit='canEdit' :data="ywData" :wyfwqy='wyfwqy' :wybabm='wybabm' :wyxpqy='wyxpqy' ></wuyefuwu>
                </v-tab-item>

                <v-tab href="#tab_chengnuo"  key="tab_chengnuo" title="预售行为承诺">
					<span>预售行为承诺</span>
				</v-tab>
                <v-tab-item value="tab_chengnuo" key="tab_chengnuo">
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
                </v-tab-item>
                
                <v-tab href="#tab_fujian" :eager='showTabItem'  key="tab_fujian" title="附件">
					<span>附件</span>
				</v-tab>
                <v-tab-item value="tab_fujian" key="tab_fujian">
                    <template v-if='zjlbData.length>0'>
                        <div style='padding-top:10px'><v-btn @click='fujianshowbox=true'>文件拖曳预览</v-btn></div>
                        <up-load :ywbh="ywbh" :uploadAble="ywdy.hddy.hdwzh == '首活动'" :zjlbData="zjlbData"></up-load>
				    </template>
                </v-tab-item>

                <v-tab v-if="ywdy.hddy.hdwzh != '首活动'" href="#tab_xiangguanfujian"  key="tab_xiangguanfujian" title="相关附件">
					<span>前期资料</span>
				</v-tab>
                <v-tab-item value="tab_xiangguanfujian" key="tab_xiangguanfujian">
                    <template v-if='xiangguanfile.length>0'>
                        <div style='padding-top:10px'><v-btn @click='xiangguanshow=true'>相关文件拖曳预览</v-btn></div>
					    <up-load :ywbh="ywbh" :uploadAble="ywdy.hddy.hdwzh == '首活动'"  :zjlbData="xiangguanfile">
							<span class='titlestring' slot='title'>
								以下资料为企业前期申报业务时上传的附件，供审核人员查询，不需审核。
							</span>
						</up-load>
				    </template>
                </v-tab-item>
                
            </v-tabs>
            <div v-if="ywdy.hddy.hdwzh == '首活动'">
                <bit-tip tip="请确认以上信息,如实无误" center></bit-tip>
                <div class='btn-box' v-if='qianZhangObj.status'>
                    <v-btn v-for="(btn, index) in btnType.btns"  
                    :key="'index_btn'+index"
                    class="bit-button mx-2" 
                    x-large min-width="90" 
                    dark :color="btn.color ? btn.color : '#FF9652'" @click="btnClick(index)">
                        {{ btn.str }}
                    </v-btn>
                </div>
				<div v-else class='btn-box'>
					<v-btn   class="bit-button mx-2"  x-large min-width="90" dark color="#FF9652">
                        正在加载相关数据
                    </v-btn>
				</div>
        </div>
        </div>
        <!-- 按钮 -->
       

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

export default {
    inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
    name:'detail_xiaoshou',
    components: {kaifaqiye ,xiangmu,zongdi,zhuang,jingdu,jiagebeian,fangyuan,cqxsfa,cqdyqk,zijin,wuyefuwu,upLoad,xuanfukuang},
    data(){
        return {
            
            ifShow: true,
            
            tab:{},
            tabArr:['tab_qiye','tab_xiangmu','tab_zongdi', 'tab_zhuang',  'tab_jindu'  ,
                    'tab_jiage'  , 'tab_fangyuan',  'tab_xiaoshou', 'tab_diya','tab_zijin','tab_wuye'  ,
                    'tab_chengnuo' , 'tab_fujian'  , 'tab_xiangguanfujian'],

            ywbh:'',
            ywdy:{
                hddy:{

                }
            },
            
			ywxh:null,
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
        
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

			
			isPassZxh:{},


			jiagehuishangcailiao:{},
 
            

			cqfwlx:[],
			cafwlxshow:false,

            btnType: {},

			//首次进入是否渲染 仅在申请阶段是
			showTabItem:false
        }
    },
    async mounted(){
        console.log('20230404')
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
        await Promise.all([this.getYwdy(),this.getDanwei()])
       
		if(this.ywdy.hddy.hdwzh == '首活动'){
			//this.$http.post('/jgdzqz/bcywsfxyqz', {ywbh: this.ywbh,ywsfxyqz: '是'} )
            this.newQianZi(async ()=>{
                this.btnTypeFn()
		    })
		}
        this.$loading.show()
		await this.init()
		let msgjiaoyan =  /^[0-9]{12}[A-Z]{2}[0-9]{5}[F]{1}[0]{8}$/
		if(!msgjiaoyan.test(this.ywData.jd_f.zddjdydm)){
			this.$confirm('您的宗地登记单元代码格式需核实', [{ text: '知道了' ,onPress:()=>{}},]);
		}
		this.getfujian()
		if(this.ywdy.hddy.hdwzh == '首活动'){
            this.getjghsfujian()
		}
		
		this.fileSort()
    },

    methods:{
        //初始化数据
        init(){
			//先获取业务定义
			return new Promise((reslove,reject)=>{
				this.$loading.show()
				this.ifShow = true
				//再获取详情
				this.$api.queryDetailData({ywbh:this.ywbh}).then(res=>{
					this.ywxh = res.ywxh;
					this.ywbh = res.ywbh;
					this.ywData  =  res

					//循环企业把他放到幢上
					this.ywData.jd_gr.forEach(qy=>{
						if(qy.dwlb=='自销企业'||qy.dwlb=='代销企业'){
							qy.zhinfolist = []
							qy.xsxx.forEach(xs=>{
								qy.zhinfolist.push( xs.zhdjdydm)
							})
							//循环个人 判断个人是属于那个幢的 并将该幢的登记单元代码放到个人数组中去
							qy.grxx.forEach(gr=>{
								gr.zhdjdydmlist = []
								qy.xsxx.forEach(xs=>{
									if(xs.xsfzr.indexOf(gr.zjhm)>=0&&gr.zhdjdydmlist.indexOf(xs.zhdjdydm)<0){
										gr.zhdjdydmlist.push(xs.zhdjdydm)
									}
								})
							})

							
						}
					})
					//把没有幢相关的企业过滤掉
					this.ywData.jd_gr = this.ywData.jd_gr.filter(qy=>{
						return (qy.xsxx&&qy.xsxx.length>0)||(qy.dwlb!='自销企业'&&qy.dwlb!='代销企业')
					})
					//将不属于幢的销售人给去除掉
					this.ywData.jd_gr.forEach(qy=>{
						if(qy.dwlb=='自销企业'||qy.dwlb=='代销企业'){
							qy.grxx = qy.grxx.filter(gr=>{
								return gr.zhdjdydmlist.length>0||gr.grlb=='法定代表人'
							})
						}
					})
					try{
                        this.ywData.jd_f.fpq = this.ywData.jd_f.pq.split('/')[0]
					    this.ywData.jd_f.zpq = this.ywData.jd_f.pq.split('/')[1]
					}catch(e){

					}
				    if(this.ywData.jd_f.zpq == null||this.ywData.jd_f.zpq == undefined){
						this.ywData.jd_f.zpq = '无'
					}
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
							zh.zh1bhjl.sm = JSON.parse(zh.zh1bhjl.sm)
							zh.zh1bhjl.ywbh = this.ywbh
							if(!zh.zh1bhjl.sm.bcywwylx){
								this.cafwlxshow = true
							}
						})
					}catch(e){
						console.log(e)
						this.cafwlxshow = true
					}
					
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
					this.$loading.hide()
                    this.ifShow = false;
				
					if( this.$store.state.appBar.routechange=='/pdf-view'){
						this.$store.commit("appBar/setRouteChange", '已使用');
						this.tab = 'tab_fujian'
					}
					//this.$loading.hide()
					reslove()
				})
			})
			
		},
        //获取ywdy
		getYwdy(){
			return new Promise((reslove,reject)=>{
                this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
						this.ywdy = res;
                        console.log(this.ywdy)
						if (this.ywdy.ywxl.length == 0) {
							this.ywdy.ywxl.push(this.ywdy.ywdy);
						}
						this.selectYwxl = this.ywdy.ywdy.ywdyxh;
						if(this.ywdy.hddy.hdwzh=='首活动' && this.ywdy.hddy.xtmc == '一体化' ){
							this.canEdit = true;
							this.showTabItem = true
						}else{
							this.checkbox = true
							this.canEdit = false;
						}

						if(this.ywdy.hddy.sjywmc=='预售方案变更'){
							this.checkbox = true
							this.canEdit = false;
						}
						reslove()
				})
			})
		},
        btnClick(index){
            this.btnType.btns[index].fn();
        },
        //按钮判断
        btnTypeFn(){
            if(this.qianZhangObj.status!='0'){
                this.canEdit = false
            }
            if(this.qianZhangObj.status=='0'){
                this.btnType = {
                    tip: "请确认以上信息,如实无误!",
                    backFn:'否',
                    btns:[
                        {
                            str: `保存`,
                            color: "#FF9652",
                            fn: async () => {
                                this.saveFn(async ()=>{
									let zongdi = this.testNumber()
									if(zongdi=='错误'){
										return false
									}
                                    await this.init()
                                })
                            },
                        },
                        {
                            str: `提交业务给签章人员`,
                            color: "#FF9652",
                            fn: async () => {
								let zongdi = this.testNumber()
								if(zongdi=='错误'){
									return false
								}
								this.$refs.xiaoshou.savexiaoshou()
								if(this.checkbox==false){
									this.$message.error('请先同意预售行为承诺')
									return false
								}
								if(!this.$refs.cqdyqk.validate()){
									this.$message.error('请将抵押情况填写完成')
									this.$loading.hide()
									this.tab = 'tab_diya'
									return false
								}
								if(!this.$refs.zhuangvalue.validate()){
									this.$message.error('请将幢相关信息填写完成')
									this.$loading.hide()
									this.tab = 'tab_zhuang'
									return false
								}
								if(!this.$refs.wuyefuwu.validate()){
									this.$message.error('请将物业服务相关信息填写完成')
									this.$loading.hide()
									this.tab = 'tab_wuye'
									return false
								}
								if(!this.$refs.xiaoshou.validate()){
									this.$message.error('请将销售方式相关信息填写完成')
									this.$loading.hide()
									this.tab = 'tab_xiaoshou'
									return false
								}
								if(!this.$refs.zijin.validate()){
									this.$message.error('请将监管银行信息填写完成')
									this.$loading.hide()
									this.tab = 'tab_zijin'
									return false
								}
								
								let fujianBoolean = await this.validatefile()
								if(!fujianBoolean){
									this.$message.error('附件未上传完成')
									return false
								}

								let  ids = []
								let zhxARR = []
								this.ywData.jd_f.zhlist.forEach(item=>{
									ids.push(item.zxh+'')
								})
								
								this.$loading.show()
								let jinDuKanChaJiaoYan = await this.$http.post('/v2/business/validate/houses',{data:ids})
								if(jinDuKanChaJiaoYan&&!jinDuKanChaJiaoYan.data){
									this.$loading.hide()
									this.$confirm(`请等待业务中的幢进度勘察完成`,[{ text: '知道了' ,onPress:()=>{}},])
									return false
								}
								this.$loading.hide()
								this.$confirm(`当前开盘日期是:${this.ywData.jd_f.zhlist[0].kprq},请确认是否正确`,[{ text: '取消' ,onPress:()=>{}},{ text: '确定' ,onPress:()=>{this.SubmitQianZhang()}}])
                                
                            },
                        },
                     
                    ]
                }
            }else if(this.qianZhangObj.status=='1'){
                this.btnType = {
                    tip: "请确认以上信息,如实无误!",
                    backFn:'否',
                    btns:[{str: `等待签章完成`,color: "#FF9652",fn: async () => {},},]
                }
            }else {
                this.btnType = {
                    tip: "请确认以上信息,如实无误!",
                    backFn:'否',
                    btns:[{str: `提交管理部门`,color: "#FF9652",fn: async () => {
						let zongdi = this.testNumber()
						if(zongdi=='错误'){
							return false
						}
						this.submitFn()},},
					]
                }
            }
			//添加一个预售方案数据更正的按钮
            if(this.ywdy.hddy.sjywmc=='预售方案变更'){
				this.btnType = {
                    tip: "请确认以上信息,如实无误!",
                    backFn:'否',
                    btns:[
                        {
                            str: `保存`,
                            color: "#FF9652",
                            fn: async () => {
                                this.saveFn(async ()=>{
									let zongdi = this.testNumber()
									if(zongdi=='错误'){
										return false
									}
                                    
                                })
                            },
                        },
                        {
                            str: `提交管理部门`,
                            color: "#FF9652",
                            fn: async () => {
								let zongdi = this.testNumber()
								if(zongdi=='错误'){
									return false
								}
								this.$refs.xiaoshou.savexiaoshou()
								if(this.checkbox==false){
									this.$message.error('请先同意预售行为承诺')
									return false
								}
								if(!this.$refs.cqdyqk.validate()){
									this.$message.error('请将抵押情况填写完成')
									this.$loading.hide()
									this.tab = 'tab_diya'
									return false
								}
								if(!this.$refs.zhuangvalue.validate()){
									this.$message.error('请将幢相关信息填写完成')
									this.$loading.hide()
									this.tab = 'tab_zhuang'
									return false
								}
								if(!this.$refs.wuyefuwu.validate()){
									this.$message.error('请将物业服务相关信息填写完成')
									this.$loading.hide()
									this.tab = 'tab_wuye'
									return false
								}
								if(!this.$refs.xiaoshou.validate()){
									this.$message.error('请将销售方式相关信息填写完成')
									this.$loading.hide()
									this.tab = 'tab_xiaoshou'
									return false
								}
								if(!this.$refs.zijin.validate()){
									this.$message.error('请将监管银行信息填写完成')
									this.$loading.hide()
									this.tab = 'tab_zijin'
									return false
								}
								
								let fujianBoolean = await this.validatefile()
								if(!fujianBoolean){
									this.$message.error('附件未上传完成')
									return false
								}

								let  ids = []
								
								this.ywData.jd_f.zhlist.forEach(item=>{
									ids.push(item.zxh+'')
								})
								this.$loading.show()
								let jinDuKanChaJiaoYan = await this.$http.post('/v2/business/validate/houses',{data:ids})
								if(jinDuKanChaJiaoYan&&!jinDuKanChaJiaoYan.data){
									this.$loading.hide()
									this.$confirm(`请等待业务中的幢进度勘察完成`,[{ text: '知道了' ,onPress:()=>{}},])
									return false
								}
								this.saveFn(async ()=>{
									let zongdi = this.testNumber()
									if(zongdi=='错误'){
										return false
									}
                                    this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
										await this.$loading.hide();
										await this.$message.success("提交成功!");
										this.$bit.router.replace("/index");
									})
                                })
								
                                
                            },
                        },
                     
                    ]
                }
			}
        },
       
        //保存与回显数据
        async saveFn(callback){
			 this.$loading.show()
			 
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
			
			if(!this.$refs.cqdyqk.validate()){
                this.$message.error('请将抵押情况填写完成')
				this.$loading.hide()
				this.tab = 'tab_diya'
				return false
			}
			

            this.$refs.xiaoshou.savexiaoshou()
			this.$refs.wuyefuwu.savewuye()
            
			//权力当中去除当中登记单元代码
			try{
				this.ywData.jd_ql.syq.forEach(syq=>{
					syq.djdydm = null
					syq.hdjdydm = null
				})
			}catch{

			}
			
			this.ywData.jd_gr.forEach(qy=>{
				if(qy.dwlb=='自销企业'||qy.dwlb=='代销企业'){
                    qy.xsxx.forEach(xs=>{
						xs.xsfzr = []
						qy.grxx.forEach(gr=>{
							if(gr.grlb=='销售负责人'){
								if(gr.zjhm!=''&&gr.zhdjdydmlist.indexOf(xs.zhdjdydm)>=0&&xs.xsfzr.indexOf(gr.zjhm)<0){
									xs.xsfzr.push(gr.zjhm)
								}
							}
							
						})
					})
				}
			})
			//修改物业费用
            this.$api.saveData(this.ywData).then(async res => {
                let httpArr = [];
                if(this.$refs.cqdyqk&&this.$refs.cqdyqk.saveYsxkdyxxHttp){
                    httpArr.push(this.$refs.cqdyqk.saveYsxkdyxxHttp())
                }
                console.log(httpArr)
                if(httpArr.length>0){
                    this.$http.all(httpArr).then(async resArr=>{
                        if(typeof callback === "function"){
                            callback()
                        }else{
                            this.init()
                        }
                    }).catch(async err=>{
                        await this.$loading.hide();
                    })
                }else{
                    if(typeof callback === "function"){
                        callback()
                    }else{
                        this.init()
                    }
                }				
            })
		},
        //提交给签章人员
        async SubmitQianZhang(){
			if(this.checkbox==false){
				this.$message.error('请先同意预售行为承诺')
                return false
			}
			if(!this.$refs.cqdyqk.validate()){
                this.$message.error('请将抵押情况填写完成')
				this.$loading.hide()
				this.tab = 'tab_diya'
				return false
			}
			if(!this.$refs.zhuangvalue.validate()){
                this.$message.error('请将幢相关信息填写完成')
				this.$loading.hide()
				this.tab = 'tab_zhuang'
				return false
			}
			if(!this.$refs.wuyefuwu.validate()){
                this.$message.error('请将物业服务相关信息填写完成')
				this.$loading.hide()
				this.tab = 'tab_wuye'
				return false
			}
			if(!this.$refs.xiaoshou.validate()){
                this.$message.error('请将销售方式相关信息填写完成')
				this.$loading.hide()
				this.tab = 'tab_xiaoshou'
				return false
			}
			if(!this.$refs.zijin.validate()){
				this.$message.error('请将监管银行信息填写完成')
				this.$loading.hide()
				this.tab = 'tab_zijin'
				return false
			}
			
			let fujianBoolean = await this.validatefile()
            if(!fujianBoolean){
                this.$message.error('附件未上传完成')
                return false
            }

			let  ids = []
			this.ywData.jd_f.zhlist.forEach(item=>{
				ids.push(item.zxh+'')
			})
			
			this.$loading.show()
			let jinDuKanChaJiaoYan = await this.$http.post('/v2/business/validate/houses',{data:ids})
			if(jinDuKanChaJiaoYan&&!jinDuKanChaJiaoYan.data){
				this.$loading.hide()
				 this.$confirm(`请等待业务中的幢进度勘察完成`,[{ text: '知道了' ,onPress:()=>{}},])
				return false
			}
			this.$loading.show()
			try{
                let numberinfo =  await this.$http.post('/query/zh1/change/record',[...ids])
				this.ywData.jd_f.zhlist.forEach(item=>{
					numberinfo.forEach(shuju=>{
						if(shuju.zxh == item.zxh){
							item.zh1bhjl.dscs = shuju.records[0].dscs  
							item.zh1bhjl.dxcs = shuju.records[0].dxcs  
						}
					})
					
				})
			}catch(e){
				console.log(e)
			}
			
			this.$loading.show()
			this.saveFn(()=>{
                this.ifShow = false
				this.submitFn()
			})
		},
        //提交管理部门
		async submitFn(){
			let fujianBoolean = await this.validatefile()
            if(!fujianBoolean){
                this.$message.error('附件未上传完成')
                return false
            }
			let  ids = []
			this.ywData.jd_f.zhlist.forEach(item=>{
				ids.push(item.zxh+'')
			})
			this.$loading.show()
			let jinDuKanChaJiaoYan = await this.$http.post('/v2/business/validate/houses',{data:ids})
			if(jinDuKanChaJiaoYan&&!jinDuKanChaJiaoYan.data){
				this.$loading.hide()
				 this.$confirm(`请等待业务中的幢进度勘察完成`,[{ text: '知道了' ,onPress:()=>{}},])
				return false
			}
			let jiage = await this.$http.post('/validate/validate/exists/price/consult',ids)
			if(jiage&&jiage.length>0){
				this.$loading.hide()
				this.$confirm(`请等待业务中的幢自律会商或自律再会商完成`,[{ text: '知道了' ,onPress:()=>{}},])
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
					this.fileZhuzhai()
				
				});
			}else{
				let fujiancesh= []
                fujiancesh = await this.$api.getZjList({ ywbh: this.$route.query.ywbh })
                this.zjlbData = fujiancesh.total
				this.zjlbData = this.zjlbData.filter(file=>{
                    return  file.uploadList.length && file.uploadList.length>0
                })

				// 这里添加审核人员上传资料排序
				let qitafile = {}
				this.zjlbData.forEach(file=>{
					if(file.wjmc=='审核人员上传资料'){
						qitafile = JSON.parse(JSON.stringify(file)) 
					}
					
				})
				this.zjlbData =this.zjlbData.filter(file=>{
					return file.wjmc!='审核人员上传资料'
				})
				if(qitafile.wjmc=='审核人员上传资料'){
					this.zjlbData.unshift(qitafile)
				}

				let Zxharr = []
				this.ywData.jd_f.zhlist.forEach(item=>{
					Zxharr.push(item.zxh+'')
				})
				this.$http.post('/file/file/relate/adjuncts',{jsxmxh:this.ywData.jd_f.zhlist[0].jsxmxh,ywbh:this.$route.query.ywbh,zxh:[...Zxharr],excludeYwbh:this.$route.query.ywbh}).then(res=>{
					try{
						this.xiangguanfile = []
						let wjmc = []
						this.xiangguanfile = []
						res.data.forEach(item=>{
							if(wjmc.indexOf(item.wjmc)<0){
								wjmc.push(item.wjmc)
								this.xiangguanfile.push(item)
							}else{
								this.xiangguanfile.forEach(wj=>{
									if(wj.wjmc==item.wjmc){
										wj.uploadList = [...item.uploadList,...wj.uploadList]
									}
								})
							}
							
						})
					}catch(e){
						this.xiangguanfile = []
					}
                    this.xgfileSort()
				})
			}
		},
    
        //价格会商附件判断
        getjghsfujian(){
            let zhxarr = []
			this.isPassZxh = {}
			this.ywData.jd_f.zhlist.forEach(item=>{
				zhxarr.push(item.zxh+'')
			})
            this.$http.post('/validate/validate/is/complete/pass',[...zhxarr]).then(res=>{
				this.isPassZxh = res
				if(this.isPassZxh){
					this.ywData.jd_f.zhlist.forEach(zh=>{
						if(this.isPassZxh[zh.zxh]){
							try{
								zh.zh1bhjl.bcxszzmj = zh.bcxszzmj
								zh.zh1bhjl.pzzzjj = zh.pzzzjj
							}catch(e){}
						}
						
						
					})
				}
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

        //监听住宅建筑面积
		fileZhuzhai(){
			let xszhuzhai = false
            this.ywData.jd_f.zhlist.forEach(zh=>{
				if(zh.zh1bhjl.bcxszzmj>0){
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
        xgfileSort(){
			let qitafile = {}
			let sortFile = {}
			let smsort = {}
            this.xiangguanfile.forEach(file=>{
                if(file.wjmc=='重庆市工程现场勘察记录表（单位填报)'){
                    qitafile = JSON.parse(JSON.stringify(file)) 
                }
				if(file.wjmc=='重庆市中心城区商品住房销售价格自律会商确认表'){
                    sortFile = JSON.parse(JSON.stringify(file)) 
                }
				if(file.wjmc=='重庆市商品住房项目预售备案价格说明表'){
                    smsort = JSON.parse(JSON.stringify(file)) 
                }
				
            })
            this.xiangguanfile =this.xiangguanfile.filter(file=>{
                return file.wjmc!='重庆市工程现场勘察记录表（单位填报)'
            })
            if(qitafile.wjmc&&qitafile.wjmc=='重庆市工程现场勘察记录表（单位填报)'){
                this.xiangguanfile.unshift(qitafile)
            }
			this.xiangguanfile =this.xiangguanfile.filter(file=>{
                return file.wjmc!='重庆市中心城区商品住房销售价格自律会商确认表'
            })
            if(sortFile.wjmc&&sortFile.wjmc=='重庆市中心城区商品住房销售价格自律会商确认表'){
                this.xiangguanfile.unshift(sortFile)
            }
			this.xiangguanfile =this.xiangguanfile.filter(file=>{
                return file.wjmc!='重庆市商品住房项目预售备案价格说明表'
            })
            if(smsort.wjmc&&smsort.wjmc=='重庆市中心城区商品住房销售价格自律会商确认表'){
                this.xiangguanfile.unshift(smsort)
            }
			
		},
		//校验宗地登记单元代码
		testNumber(){
			let zongdimsg = /^[0-9]{12}[A-Z]{2}[0-9]{5}[F]{1}[0]{8}$/
			if(!zongdimsg.test(this.ywData.jd_f.zddjdydm)){
				this.$loading.hide()
				this.$confirm('您的宗地登记单元代码格式需核实', [{ text: '知道了' ,onPress:()=>{}},]);
				return '错误'
			}else{
				return '正确'
			}
		}
    }
}
</script>

<style lang="scss" scoped>
::v-deep .v-window__container{
	overflow-y: auto;
}
.page-zjjg {
	box-sizing: border-box;
	width: 100%;
	position: fixed;
    height: calc(100% - 140px);
	z-index: 4;
	top: 60px;
	left: 0;
}
.modules-content {
	width: 100%;
	margin-top: 4px;
	margin-bottom: 8px;
	position: relative;
	overflow-y: auto;
    overflow-x: hidden;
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
.select-title {
	height: 44px;
	width: 100%;
	padding-left: 13px;
	box-sizing: border-box;
	position: relative;
	.select-text {
		font-size: 17px;
		letter-spacing: 1px;
		line-height: 44px;
		text-align: left;
	}
	.select-icon {
		width: 6px;
		height: 13px;
		background-color: #ffb25a;
		position: absolute;
		top: 50%;
		left: 0px;
		transform: translate(0, -50%);
	}
}
::v-deep .v-list-item__action {
	display: none !important;
}
.add-btn-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  
  
}
.btn-box{
    height: 60px;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.02);
}

.bit-required-dtyq{
    color: #ff5252 !important;
    font-weight: 700;
	label{
        padding-bottom: 4px;
    }
  
}
::v-deep.v-text-field .v-label{
    color: #ff5252 !important;
}
.titlestring{
    color: #ff5252 !important;
}
</style>