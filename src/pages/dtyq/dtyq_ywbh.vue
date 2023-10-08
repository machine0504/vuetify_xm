<template>
<v-form ref="form_dtyq" lazy-validation >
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
            v-if='tabArr.length>0'
		>
		    <!-- 所有业务 -->
			<template v-for='yq in tabArr'>
				<v-tab :href="'#'+yq.yqbt +'tab'"  :key="yq.yqbt+'tab'" :title="yq.yqbt">
					<span>{{yq.yqbt}}</span>
				</v-tab>
				<v-tab-item :eager='showTabItem' :value="yq.yqbt+'tab'" :key="yq.yqbt+'tab'">
                    <div class="modules-div jghs-zt" v-if="yq.yqbt=='价格申报'">
                        温馨提示：开盘均价-楼栋均价（各申报楼栋总价之和除以可销售面积之和）≤±1
                    </div>
					<div class="modules-div" v-if="yq.yqbt!='附件'">
                        <!-- 以下为省市区组件 -->
                        <div class="modules-div" v-if="yq.sm.shengshiqu">
                            <v-card flat>
                            <div class="bit-title" v-if='isChongQing'>
                                <bit-title title="市、区"></bit-title>
                            </div>
                            <div class="bit-title" v-else>
                                <bit-title title="省、市、区"></bit-title>
                            </div>
                            <div class="modules-content" style="margin-top: 20px">
                                <v-card outlined>
                                <v-card-text class="pa-2 pb-3 pt-1">
                                    <add-ress
                                    :edit="ssqcanEdit"
                                    @areaChange="areaChangeFn"
                                    :area="{sheng:data.jd_f.sheng,shi:data.jd_f.shi,qx:data.jd_f.qx}"
                                    ></add-ress>
                                </v-card-text>
                                </v-card>
                            </div>
                            </v-card>
                        </div>

                        <div class="modules-content" v-for='(fenzu,fenzu_index) in yq.fzxxList' :key="fenzu.fzmc+fenzu_index">
                            <div v-if="fenzu.fzmc!='宗地规划方案'">
                            <div class="modules-content">
                                <div class="bit-title"><bit-title :title="fenzu.fzmc"></bit-title></div>
                                    <v-btn
                                        v-if="fenzu.sm.add&&(ymms=='进度勘察'||ymms=='价格会商')&&ywdy.hddy.hdwzh == '首活动'"
                                        title="移除"
                                        class="add-btn-two px-0"
                                        depressed
                                        text
                                        color="error"
                                        >
                                        <v-icon size="36" @click="deleteZhuang(fenzu_index, yq.fzxxList)">mdi-minus-circle</v-icon>
                                    </v-btn>
                            </div>
                            <div class="add-btn-div" v-if="fenzu.sm.add&&ymms=='项目管理'&&ywdy.hddy.hdwzh == '首活动'&&ywdy.hddy.sjywmc!='价格会商变更'">
                                <v-btn
                                    title="添加"
                                    class="add-btn px-0"
                                    depressed
                                    text
                                    color="primary"
                                    ><v-icon size="36"
                                    @click="addFenzu(fenzu, yq.fzxxList)"
                                    >mdi-plus-circle</v-icon></v-btn>
                                <v-btn
                                    title="移除"
                                    class="add-btn px-0"
                                    depressed
                                    text
                                    color="error"
                                    >
                                    <v-icon size="36" @click="deleteFenzu(fenzu_index, yq.fzxxList)">mdi-minus-circle</v-icon>
                                </v-btn>
                            </div>
                             <v-card outlined>
                                <v-card-text class="pa-2 pb-3 pt-1">
                                    <v-row class="pa-0 ma-0">
                                        <v-col
                                            v-for="zd in fenzu.ziduanList"
                                            :key="'zd' + zd.zdzwmc"
                                            class="pa-0 px-2"
                                            cols="12"
                                            sm="12"
                                            md="6"
                                            lg="4"
                                        >
                                            <template v-if="zd.xslx == 'input'">
                                            <bit-input
                                                :disabled="zd.sm.disabled"
                                                :append-icon="zd.sm.appendIcon"
                                                auto-grow
                                                @click:append="query(zd.sm.appendstring,fenzu_index)"
                                                @input="watchMoneyInput($event,fenzu_index,zd)"
                                                :rules="formRules[zd.sm.rules]"
                                                :clearable="zd.sm.clearable"
                                                :required='zd.sm.required'
                                                :suffix="zd.sm.suffix"
                                                :maxlength="zd.sm.maxlength"
                                                :label="zd.zdzwmc"
                                                v-model="zd.modelVal"
                                                :hint="zd.sm.message"
                                            >
                                            </bit-input>
                                            </template>
                                            <template v-if="zd.xslx == 'date'">
                                            <bit-date
                                                :label="zd.zdzwmc"
                                                auto-grow
                                                v-model="zd.modelVal"
                                                :rules="formRules[zd.sm.rules]"
                                                :clearable="zd.sm.clearable"
                                                :today="false"
                                                :disabled="zd.sm.disabled"
                                                :required='zd.sm.required'
                                                :allowed-dates="datetestobj[zd.sm.alloweddate]"
                                            ></bit-date>
                                            </template>
                                            <template v-if="zd.xslx == 'select'">
                                            <bit-select
                                                :label="zd.zdzwmc"
                                                auto-grow
                                                v-model="zd.modelVal"
                                                :rules="formRules[zd.sm.rules]"
                                                :clearable="zd.sm.clearable"
                                                :disabled="zd.sm.disabled"
                                                :items="zd.sm.items"
                                                @change="selectchange(zd,fenzu_index)"
                                                :itemText="zd.sm.itemText"
                                                :itemValue="zd.sm.itemValue"
                                                :required='zd.sm.required'
                                                :noDefault='true'
                                            ></bit-select>
                                            </template>
                                            <template  v-if="zd.xslx == 'mselect'">
                                                 <v-select
                                                :class="{ 'bit-required-dtyq': zd.sm.required }"
                                                :label="zd.zdzwmc"
                                                v-model="zd.modelVal"
                                                :rules="formRules[zd.sm.rules]"
                                                :clearable="zd.sm.clearable"
                                                :disabled="zd.sm.disabled"
                                                :items="zd.sm.items"
                                                :itemText="zd.sm.itemText"
                                                :itemValue="zd.sm.itemValue"
                                                :noDefault='true'
                                                :multiple = 'true'
                                                hint="规划用途可多选，有多用途的请填写完整"
                                                persistent-hint
                                            ></v-select>
                                            </template>
                                        </v-col>
                                        <!-- <v-col
                                            class="pa-0 px-2"
                                            cols="12"
                                            sm="12"
                                            md="6"
                                            lg="4"
                                        >
                                             <v-btn style='margin-top:10px'  color="primary" @click='saveinfoData'
                                              v-if="yq.yqbt=='业务'&&ymms=='项目管理'&&ywdy.hddy.hdwzh == '首活动'&&showSaveInfoButton">恢复缓存数据</v-btn>
                                        </v-col> -->
                                    </v-row>
                                </v-card-text>
                             </v-card>
                             
                             
                             </div>
                        </div>
                        <!-- 添加仅让政府看到的信息 -->
                        <jiagehuishang  v-if="yq.yqbt=='价格申报'&&(grInfo.dwinfo.dwlb=='住建/房管'||grInfo.dwinfo.dwlb=='房地产协会')&&ymms=='价格会商'&&ywdy.hddy.hdwzh != '首活动'" 
                                    :sjywmc='ywdy.hddy.sjywmc' :pricHistory='pricHistory'    :yishen='yishenyijian' :ershen='ershenyijian'  :ywdata='data'></jiagehuishang>
					</div>
                    <!-- 附件展示框 -->
                     <div v-if="zjlbData.length>0&&yq.yqbt=='附件'" class="modules-content" >
                        <div style='padding-top:10px'><v-btn @click='fujianshowbox=true'>文件拖曳预览</v-btn></div>
                        <up-load  :ywbh="ywbh" :uploadAble="ywdy.hddy.hdwzh == '首活动'" :zjlbData="zjlbData">
                        </up-load>
                    </div>
				</v-tab-item>
			</template>
            <template v-if="ywdy.hddy.hdwzh != '首活动'&&ywdy.hddy.sjywmc!='单位管理'">
                <v-tab href="#xiangguan"   title="相关附件">
					<span>前期资料</span>
			    </v-tab>
                <v-tab-item value="xiangguan" key="xiangguan'">
                    <div style='padding-top:10px'><v-btn @click='xiangguanshow=true'>相关文件拖曳预览</v-btn></div>
                    <up-load :ywbh="ywbh"  :uploadAble="canEdit" :zjlbData="xiangguanfujian">
                        <span class='titlestring' slot='title'>
                            以下资料为企业前期申报业务时上传的附件，供审核人员查询，不需审核。
                        </span>
                    </up-load>
                </v-tab-item>
            </template>

		</v-tabs>

		<!-- 按钮 -->
        <div v-if="ywdy.hddy.hdwzh == '首活动'||((ywxh==21417||ywxh==80038)&&(grInfo.dwinfo.dwlb=='住建/房管'||grInfo.dwinfo.dwlb=='房地产协会'))||change_ys">
            <bit-tip :tip="btnType.tip" center></bit-tip>
            <div class='btn-box'>
                <v-btn v-for="(btn, index) in btnType.btns"  
                :key="'index_btn'+index"
                class="bit-button mx-2" 
                x-large min-width="90" 
                dark :color="btn.color ? btn.color : '#FF9652'" @click="btnClick(index)">
                    {{ btn.str }}
                </v-btn>
            </div>
        </div>
	    <xuanfukuang :showbox='fujianshowbox' @cancelShowfujian='fujianshowbox=false'  :imgArr='zjlbData'></xuanfukuang>
        <xuanfukuang :showbox='xiangguanshow' @cancelShowfujian='xiangguanshow=false'  :imgArr='xiangguanfujian'></xuanfukuang>
	</div>
</v-form>
</template>

<script>
import Vue from 'vue'
import upLoad from '@/components/uploads/zjdata';
import xuanfukuang from '@/components/XuanFuKuang/index.vue';
import { nameExit } from '@/pages/apply/name';
import { formRules } from "@/common/validate-rules.js";

import { peizhi} from "./route.js";
import { saveInfo, queryInfo ,dateObj, dataVa} from "./savedata.js";
import addRess from "@/components/address/index.vue";

import jiagehuishang from './jiagehuishang.vue'
export default {
	inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
	components: {upLoad,addRess,xuanfukuang,jiagehuishang},
	name:'dtyq_ywbh',
	data() {
		return {
            tabArr: [],
            tab:{},
            ywdy: null,
            ywbh: null,
            ywxh: null,
            ifShow: true,
            nameExit,
            grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
            btnType: {},
            zjlbData: [],
            canEdit: true,
            ssqcanEdit:false,
            data: {},
           
            dtyqRt:'',
            dwinfoData:{},
            tabArrCopy:[],
            checkbox:'',
            ymms:'',
            formRules,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
            yqcanedit:0,
            pianqu:[],
            zipianqu:[],
            jiedaoArr:[],

            fujianshowbox:false,

            qianZhangObj:{},

        
            
            fujianlist:[],

            xiangguanfujian:[],
            xiangguanshow:false,

            datetestobj:dateObj,

           

            //签章签字对象
            qianzhangyi:{},
            qianzhanger:{},

            saveTime:null,

            showSaveInfoButton:false,
            showTabItem:false,

            yishenyijian:'',
            ershenyijian:'',

            pricHistory:[],

            change_ys:false,
        };
	},
	async mounted() {
        let itemstttt = JSON.parse(localStorage.getItem("tempSelectList")).zhgdxj
        if(!itemstttt){
        localStorage.removeItem('tempSelectList') 
         let res =    await Vue.prototype.$http.get('/dictionary/all', { errorHandle:false})
			let tempSelectList = {};
			for (let dicObj of res) {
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
       
       this.$loading.show()
	   this.ywbh = this.$route.query.ywbh
	   this.ywxh = this.$route.query.ywxh

       this.change_ys = this.$route.query.change_ys
       console.log('2022-01-11')
       //第一个请求时片区数据 第二个为街道办数据 第三个为业务数据 第四五个为签章签字数字
       let httpinfo = await Promise.all([this.$http.get('/v2/business/redis/getAreaInfo'), 
                                         this.$http.get('/v2/business/redis/getStreetInfo'),
                                         this.$api.queryDetailData({ywbh:this.ywbh}),
                                         this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh}),
                                         this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
                                         ])
       
       this.pianqu = httpinfo[0].data
       this.pianqu.unshift({key: "无",value:'无'})

       this.jiedaoArr= httpinfo[1]
       this.data = httpinfo[2]
       this.qianzhangyi = httpinfo[3]
       this.qianzhanger = httpinfo[4]
       
        try{
            if(localStorage.getItem('noSaveInfo')&&this.data.hd.hdmc=='申请'){
                let Testdata =  JSON.parse( localStorage.getItem('noSaveInfo'))
                if(Testdata&&Testdata.ywbh==this.$route.query.ywbh){
                       this.showSaveInfoButton= true
                }
            }
        }catch(e){
           
        }

        this.init()
       
	},
	watch:{
      
        
    },
	methods: {
        //初始化调用方法
        init(){
            this.newQianZi(async ()=>{
                await this.getYwdy(async ()=>{
                    let msgjiaoyan =  /^[0-9]{12}[A-Z]{2}[0-9]{5}[F]{1}[0]{8}$/
                    if(!msgjiaoyan.test(this.data.jd_f.zddjdydm)&&this.ywdy.hddy.sjywmc!='单位管理'){
                            this.$confirm('您的宗地登记单元代码格式需核实。', [{ text: '知道了' ,onPress:()=>{}},]);
                    }
                    await this.getdayq(async ()=>{
                        if(this.ymms=='价格会商'){
                            if(this.ywdy.hddy.hdwzh != '首活动'){
                                if(this.ywdy.hddy.sjywmc.indexOf('项目管理')<0){
                                    //this.$http.post('/jgdzqz/bcywsfxyqz', {ywbh: this.ywbh,ywsfxyqz: '是'} )
                                }
                                this.getport()
                            }
                        }
                        await this.getfujian(()=>{
                            this.btnTypeFn()
                            this.fileSort()
                        })
                    })
                })
            })
        },
        //获取已经保存的页面数据
        getYwData(){
			return new Promise((reslove,reject)=>{
				this.$loading.show()
				this.$api.queryDetailData({ywbh:this.ywbh}).then(res=>{
					this.data  = res
					reslove()
				})
			})
		},
        //获取ywdy
        async getYwdy(callback) {
            await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async (res) => {
                this.ywdy = res;
                if (this.ywdy.ywxl.length == 0) {
                    this.ywdy.ywxl.push(this.ywdy.ywdy);
                }
                this.selectYwxl = this.ywdy.ywdy.ywdyxh;
                if (this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化") {
                    this.canEdit = true;
                    this.showTabItem = true
                    if(this.qianZhangObj.status=='1'||this.qianZhangObj.status=='2'){
                        this.canEdit = false;
                        this.showTabItem = false
                    }
                    if(this.ywdy.hddy.sjywmc.indexOf('项目管理')>=0){
                        this.canEdit = true;
                    }
                    this.ssqcanEdit = !(this.ywdy.hddy.sjywmc=='价格再会商'||this.ywdy.hddy.sjywmc=='价格会商'||this.ywdy.hddy.sjywmc=='进度勘察')
                    if( this.data.xgr.jd_xgr.dwqch != this.grInfo.dwinfo.dwqch){
                        this.canEdit = false
                        this.showTabItem = false
                    }
                } else {
                    this.canEdit = false;
                    this.ssqcanEdit = false
                }
                
                if((this.ywxh=='21417'||this.ywxh=='80038')&&(this.grInfo.dwinfo.dwlb=='住建/房管'||this.grInfo.dwinfo.dwlb=='房地产协会')&&this.$route.query.change){
                    this.canEdit = true;
                }

                if(this.ywdy.hddy.sjywmc=='价格会商变更'){
                    this.canEdit = false;
                    this.ssqcanEdit = false
                }
                //添加价格会商二审可编辑
                this.dtyqRt=await peizhi(res.ywdy.sjywmc)
                if (callback) {
                    callback();
                }
            });
        },
        //获取动态页签
        getdayq(callback) {

            this.$loading.show();
            this.$api.getDtyq({ ymly: this.dtyqRt }).then((res) => {
                this.ymms = res.ymms
                this.tabArr = res.yqList;
                this.tabArr = this.tabArr.sort(this.arrSort("yqsx"));
                this.tabArr.forEach((yq) => {
                //页签sm转json
                if (yq.sm) {
                    yq.sm = JSON.parse(yq.sm);
                }
                yq.fzxxList.forEach((fenzu) => {
                    //分组sm转json
                    if (fenzu.sm) {
                    fenzu.sm = JSON.parse(fenzu.sm);
                    }
                    if (fenzu.ziduanList.length > 0) {
                    fenzu.ziduanList = fenzu.ziduanList.sort(this.arrSort("zdsx"))
                    fenzu.ziduanList.forEach((zd) => {
                        if (zd.sm) {
                            //说明配置错误打印对应字段
                            try{
                            zd.sm = JSON.parse(zd.sm);
                            }catch(e){
                            console.log(zd)
                            }
                       
                        //如果items=[],则引入缓存里的数据字典
                        if (zd.sm.items && zd.sm.items.length == 0) {
                        //给所有字典下拉添加一个请选择的空选项
                            try{
                            if(zd.sm.zd=='pianqu'){
                                zd.sm.items = this.pianqu
                            }else if(zd.sm.zd=='zipianqu'){
                                let zipq = this.data.pq.split('/')[0] 
                                this.pianqu.forEach(item=>{
                                if(item.key == zipq){
                                    zd.sm.items = item.children
                                }
                                })
                            }else if(zd.sm.zd=='jiedao'){
                                this.jiedaoArr.forEach(item=>{
                                    if(item.value==this.data.jd_f.qx){
                                        zd.sm.items = item.children
                                    }
                                })
                            }
                            else{
                                let items = JSON.parse(localStorage.getItem("tempSelectList"))[zd.sm.zd]
                                if(zd.sm.zd=='boolean'||zd.zdzwmc=='土地用途'||zd.zdzwmc=='楼幢类型'||zd.zdzwmc=='建筑结构'||zd.zdzwmc=='规划用途'){
                                zd.sm.items = items
                                }else{
                                items.unshift({dickey: "无",dicvalue:'无'})
                                zd.sm.items = items
                                }
                            }
                            }catch(e){}
                        }else if(zd.sm.items && zd.sm.items.length > 0){
                            if(zd.zdzwmc!='土地使用权取得方式'&&zd.zdzwmc!='所属项目期数'&&zd.zdzwmc!='项目总期数'&&zd.zdzwmc!='是否为首次申报价格会商'){
                            zd.sm.items.unshift({text: "无",value:'无'})
                            }
                        }
                        }
                        //是否可编辑
                        try{
                            if(yq.sm.yqcanedit=='否'){
                                zd.sm.disabled = true;
                            }else{
                            if(zd.sm.disabled == "!canEdit"){
                                zd.sm.disabled = !this.canEdit;
                                if(zd.zdzwmc=='申请勘察时间'&&this.ywdy.hddy.hdwzh == "首活动"){
                                    zd.sm.disabled = false
                                }
                            }else{
                                zd.sm.disabled = true;
                            }
                            }

                            if(this.ywdy.hddy.sjywmc=='项目管理|宗地新建'){
                                if(yq.yqbt=='开发企业'||yq.yqbt=='项目'){
                                    zd.sm.disabled = true;
                                }
                            }
                            if(this.ywdy.hddy.sjywmc=='项目管理|幢新建'){
                                if(yq.yqbt=='开发企业'||yq.yqbt=='项目'||yq.yqbt=='宗地'){
                                    zd.sm.disabled = true;
                                }
                            }

                            if(this.ywdy.hddy.sjywmc=='价格会商'||this.ywdy.hddy.sjywmc=='价格再会商'){
                                if((yq.yqbt=='幢'||yq.yqbt=='项目')&&(this.ywxh=='21417'||this.ywxh=='80038')){
                                    zd.sm.disabled = true;
                                }
                            }
                        }catch(e){
                            console.log(zd)
                        }
                    });
                    }

                  
                
                });
                });
                
                this.tabArr.forEach((yq) => {
                    if (yq.yqbt == "业务") {
                        yq.fzxxList.forEach((fenzu) => {
                            fenzu.ziduanList.forEach((zd) => {
                                if (zd.zdywmc == "ywmc") {
                                    zd.sm.disabled = true;
                                zd.modelVal = nameExit(this.ywdy.ywdy.hdmc);
                                } else {
                                if (zd.zdywmc == "ywbh") {
                                    if (this.$route.query.ywbh) {
                                        zd.sm.disabled = true;
                                    zd.modelVal = this.$route.query.ywbh;
                                    } else {
                                    zd.modelVal = "保存业务后自动回显";
                                    }
                                } else {
                                    zd.modelVal = this[zd.zdywmc];
                                }
                                }
                            });
                        });
                    }
                    if(yq.yqbt != "开发企业"&&yq.yqbt != "业务"){
                        yq.fzxxList.forEach((fenzu) => {
                            fenzu.ziduanList.forEach((zd) => {
                                if(this.grInfo.dwinfo.dwlb=='住建/房管'&&this.change_ys){
                                    zd.sm.disabled = false
                                    this.ssqcanEdit = true
                                }
                            });
                        });
                    }
                });
                
            
                //复制一个动态页签值，保存之后刷新页面使用
                this.tabArrCopy = JSON.parse(JSON.stringify(this.tabArr))
                queryInfo(this.data, this.tabArr);
              
               
                this.$loading.hide();
                if (callback) {
                callback();
                }
            });
        },
        //按钮判断
        btnTypeFn() {
            if(this.ywdy.hddy.hdwzh == "首活动"&&this.data.hd.hdmc=='申请'&&this.grInfo.dwinfo.dwlb=='开发企业'){
                if(this.ymms=='项目管理'||this.ymms=='单位管理'||this.ywdy.hddy.sjywmc=='价格会商变更'){
                this.btnType = {
                tip: "请确认以上信息,如实无误!",
                backFn:'否',
                btns:[
                    {
                        str: `保存`,
                        color: "#FF9652",
                        fn: async () => {
                            let zongdi = this.testNumberZongdi()
                            if(zongdi=='错误'){
                                return false
                            }
                            this.saveFnTwo()
                        },
                    },
                    {
                        str: `提交管理部门`,
                        color: "#FF9652",
                        fn: async () => {
                            let zongdi = this.testNumberZongdi()
                            if(zongdi=='错误'){
                                return false
                            }
                            saveInfo(this.data, this.tabArr);
                            this.submitFnNoSign();
                        },
                    },
                ]
                }
            }else{
                if(this.qianZhangObj.status=='0'){
                this.btnType = {
                    tip: "请确认以上信息,如实无误!",
                    backFn:'否',
                    btns:[
                    {
                        str: `保存`,
                        color: "#FF9652",
                        fn: async () => {
                            let zongdi = this.testNumberZongdi()
                            if(zongdi=='错误'){
                                return false
                            }
                            this.saveFnTwo()
                        },
                    },
                    {
                        str: `提交业务给签章人员`,
                        color: "#FF9652",
                        fn: async () => {
                            let zongdi = this.testNumberZongdi()
                            if(zongdi=='错误'){
                                return false
                            }
                            if(!this.$refs.form_dtyq.validate()){
                                this.dtyqziduan()
                                return false
                            }

                            let jiagehuishang = true
                            if(this.ywdy.hddy.sjywmc=='价格会商'||this.ywdy.hddy.sjywmc=='价格再会商'){
                                jiagehuishang = await this.priceLAW()
                            }
                            if(!jiagehuishang){
                                this.$message.error('价格误差过大，请核实价格填写是否正确：开盘均价-楼栋均价（各申报栋楼总价之和除以可销售面积之和）≤±1')
                                return false
                            }

                            let fujianBoolean = await this.validatefile()
                            if(!fujianBoolean){
                                this.$message.error('附件未上传完成')
                                return false
                            }
                            if(this.ywdy.hddy.sjywmc=='进度勘察'){
                                    let kancha = ''
                                    this.tabArr.forEach(yq=>{
                                        if(yq.yqbt=='进度'){
                                            yq.fzxxList.forEach(fz=>{
                                                fz.ziduanList.forEach(ziduan=>{
                                                    if(ziduan.zdzwmc=='申请勘察时间'){
                                                        kancha = ziduan.modelVal
                                                    }
                                                })
                                            })
                                        }
                                    })
                                if(!dataVa(kancha)){
                                    this.$message.error('申请勘察时间与今日至少间隔1个工作日')
                                    return false
                                }
                            }
                           
                            saveInfo(this.data, this.tabArr);
                                this.saveFn(async ()=>{
                                    this.$loading.show()
                                    await this.submitFn();
                                })
                            },
                    },
                    ]
          }
                }else if(this.qianZhangObj.status=='1'){
                    this.btnType = {
                          backFn:'否',
                        tip: "请确认以上信息,如实无误!",
                        btns:[
                        {
                            str: `请等待文件签署完成`,
                            color: "#FF9652",
                            fn: async () => {
                                 
                            },
                        },
                        ]
                    }
                }else if(this.qianZhangObj.status=='2'){
                    this.btnType = {
                          backFn:'否',
                        tip: "请确认以上信息,如实无误!",
                        btns:[
                        {
                            str: `提交管理部门`,
                            color: "#FF9652",
                            fn: async () => {
                                let zongdi = this.testNumberZongdi()
                                if(zongdi=='错误'){
                                    return false
                                }
                                if(this.ywdy.hddy.sjywmc=='进度勘察'){
                                    let kancha = ''
                                    this.tabArr.forEach(yq=>{
                                        if(yq.yqbt=='进度'){
                                            yq.fzxxList.forEach(fz=>{
                                                fz.ziduanList.forEach(ziduan=>{
                                                    if(ziduan.zdzwmc=='申请勘察时间'){
                                                        kancha = ziduan.modelVal
                                                    }
                                                })
                                            })
                                        }
                                    })
                                  
                                    if(dataVa(kancha)){
                                        this.data.jd_f.zhlist.forEach(zh=>{
                                            zh.kcsj	 = kancha
                                        })
                                        this.$loading.show()
                                        this.saveFn(async ()=>{
                                            this.$loading.hide()
                                            await this.submitFn();
                                        })
                                    }else{
                                        this.$message.error('申请勘察时间与今日至少间隔1个工作日')
                                    }
                                }else{
                                    await this.submitFn();
                                }
                            
                            },
                        },
                        ]
                    }
                }
            }
            }else{
                if((this.ywxh=='21417'||this.ywxh=='80038')&&(this.grInfo.dwinfo.dwlb=='住建/房管'||this.grInfo.dwinfo.dwlb=='房地产协会')&&this.$route.query.change){
                    this.btnType = {
                        tip: "请确认以上信息,如实无误!",
                        backFn:'否',
                            btns:[
                            {
                                str: `保存`,
                                color: "#FF9652",
                                fn: async () => {
                                    let zongdi = this.testNumberZongdi()
                                    if(zongdi=='错误'){
                                        return false
                                    }
                                    
                                   
                                    saveInfo(this.data, this.tabArr);
                                    this.saveFn(async ()=>{
                                        this.$loading.show()
                                        await this.$http.get('/validate/add/redis?ywbh='+this.ywbh)
                                        this.$router.replace('/yewuliucheng?ywxh='+this.ywxh)
                                    })
                            
                                   
                                },
                            },
                        
                        ]
                    }
                }
            }
            

            if(this.grInfo.dwinfo.dwlb=='住建/房管'&&this.change_ys){
                this.btnType = {
                tip: "请确认以上信息,如实无误!",
                backFn:'否',
                btns:[
                    {
                        str: `保存`,
                        color: "#FF9652",
                        fn: async () => {
                            let zongdi = this.testNumberZongdi()
                            if(zongdi=='错误'){
                                return false
                            }
                            this.$loading.show()
                            saveInfo(this.data, this.tabArr);
                            //添加修改
                            await this.$http.post('/v2/business/saveData', this.data, { headers:{change_data:this.ywbh}})
                            this.$loading.show()
                            this.ifShow = true
                            this.data = {}
                            this.tabArr  = JSON.parse(JSON.stringify(this.tabArrCopy ))
                            await this.getYwData()
                            queryInfo(this.data,this.tabArr);
                            this.$loading.hide()
                            this.btnTypeFn()
                        },
                    },
                ]
                }
            }
            
            this.ifShow = false;
            this.$loading.hide()
            if( this.$store.state.appBar.routechange=='/pdf-view'){
                this.$store.commit("appBar/setRouteChange", '已使用');
                this.tab = '附件tab'
            }
            
        },
        //价格会商的校验
        priceLAW(){
            return new Promise((resolve)=>{
                let zongjia = 0
                let zongmianji = 0
                let kaipan = 0
                this.tabArr.forEach(yq=>{
                    if(yq.yqbt=='价格申报'){
                        yq.fzxxList.forEach(fz=>{
                            let junjia = 0
                            let mianji = 0
                            fz.ziduanList.forEach(ziduan=>{
                                if(ziduan.zdzwmc=='住宅建面均价'){
                                    junjia = ziduan.modelVal
                                }
                                if(ziduan.zdzwmc=='可销售住宅建筑面积'){
                                    mianji = ziduan.modelVal
                                    zongmianji = zongmianji + parseFloat(ziduan.modelVal)
                                }
                                if(ziduan.zdzwmc=='开盘均价'){
                                    kaipan = zongmianji + ziduan.modelVal
                                }
                            })
                            zongjia = junjia*mianji + zongjia
                        })
                    }
                })
                if(Math.round(zongjia/zongmianji) - kaipan<=1&&Math.round(zongjia/zongmianji) - kaipan>=-1){
                    resolve(true)
                }else{
                    resolve(false)
                }
            
            })
        },
        //页签排序
        arrSort(key) {
            return function (value1, value2) {
                var val1 = value1[key];
                var val2 = value2[key];
                return val1 - val2;
            };
        },
        //查询数据
        query(string,fenzu_index){
            if(string=='jzgcsgxkzh'){
                let jzgcsgxkzh = ''
                this.tabArr.forEach(yq=>{
                    if(yq.yqbt=='幢'){
                    yq.fzxxList[fenzu_index].ziduanList.forEach(zd=>{
                        if(zd.sm.appendstring == 'jzgcsgxkzh'){
                                    jzgcsgxkzh = zd.modelVal
                                }
                    })
                    }
                    
                })
                if(jzgcsgxkzh!=''&&jzgcsgxkzh!=null){
                        this.$http.post('/adiAllPost/dsj-zj-jzgcsgxkz',{certificatenumber:jzgcsgxkzh}).then(res=>{
                                if(res.jsdw){
                                this.tabArr.forEach(yq=>{
                                    if(yq.yqbt=='幢'){
                                    yq.fzxxList[fenzu_index].ziduanList.forEach(zd=>{
                                        if(zd.zdzwmc=='设计单位名称'){
                                            zd.modelVal = res.sjdw
                                        }
                                        if(zd.zdzwmc=='施工单位名称'){
                                            zd.modelVal = res.sgdw
                                        }
                                        if(zd.zdzwmc=='监理单位名称'){
                                            zd.modelVal = res.jldw
                                        }
                                        this.$forceUpdate();
                                    })
                                    }
                                })
                    
                                }else{
                                    this.$message.error('该建设工程施工许可证号未查询到数据')
                                }
                                this.$forceUpdate();
                        })
                    }else{
                        this.$message.error('请先输入建设工程施工许可证号')
                    }
            }
            if(string=='zzzjhm'){
                let zzzjhm = ''
                this.tabArr.forEach(yq=>{
                    yq.fzxxList.forEach(fenzu=>{
                        if(fenzu.ziduanList.length>0){
                            fenzu.ziduanList.forEach(zd=>{
                                if(zd.sm.appendstring == 'zzzjhm'){
                                
                                    zzzjhm = zd.modelVal
                                }
                            })
                        }
                    })
                })
            
                if(zzzjhm!=''&&zzzjhm!=null){
                        this.$http.post('/adiAllPost/dsj-zj-qyzzdjzs',{zsbh:zzzjhm}).then(res=>{
                            if(res.JCXX){
                                this.tabArr.forEach(yq=>{
                                    yq.fzxxList.forEach(fenzu=>{
                                        if(fenzu.ziduanList.length>0){
                                            
                                            fenzu.ziduanList.forEach(zd=>{
                                                if(zd.zdzwmc=='开发资质等级'){
                                                    zd.modelVal = res.YWXX.ZZDJ
                                                }
                                                if(zd.zdzwmc=='资质有效开始日期'){
                                                    zd.modelVal = res.JCXX.FZRQ
                                                }
                                                if(zd.zdzwmc=='资质有效结束日期'){
                                                    zd.modelVal = res.JCXX.YXJZRQ
                                                }
                                                this.$forceUpdate();
                                            })
                                        }
                                    })
                                })
                            }else{
                                    this.$message.error('该资质登记证书编号未查询到数据')
                            }
                        })
                }else{
                    this.$message.error('请先输入开发企业资质登记证书编号')
                }
            }
        },
        //监听输入框数据
        watchMoneyInput($event, fenzu_index,zd){
            
            
            //监听装配率
            if(zd.zdzwmc=='装配率'&&(this.ywdy.hddy.sjywmc=='进度勘察'||this.ywdy.hddy.sjywmc=='价格会商'||this.ywdy.hddy.sjywmc=='价格再会商')){
                if($event>0){
                    this.addfujianFile('装配式建筑商品房项目证明材料')
                    this.addfujianFile('装配式建筑投资额证明材料（由开发企业、监理公司、装配材料供货商三方盖章）')
                }else{
                    let splice = true
                    this.tabArr.forEach(yq=>{
                        if(yq.yqbt=='幢'){
                            yq.fzxxList.forEach(fz=>{
                               fz.ziduanList.forEach(zd=>{
                                   if(zd.zdzwmc=='装配率'&&zd.modelVal>0){
                                      splice = false 
                                   }
                               })
                            })
                        }
                    })
                    if(splice){
                        this.zjlbData = this.zjlbData.filter(file=>{
                            return file.wjmc!='装配式建筑投资额证明材料（由开发企业、监理公司、装配材料供货商三方盖章）'
                            &&file.wjmc!='装配式建筑商品房项目证明材料'
                        })
                    }
                }
            }else if(zd.zdzwmc=='土地出让金'||zd.zdzwmc=='总计容建筑面积'){
                let churangjin = ''
                let jirong = ''
                this.tabArr.forEach(yq=>{
                   
                    if(yq.yqbt=='项目'){
                        yq.fzxxList[fenzu_index].ziduanList.forEach(zd=>{
                            if(zd.zdzwmc=='土地出让金'){
                                churangjin = zd.modelVal
                                console.log(churangjin)
                            }
                            if(zd.zdzwmc=='总计容建筑面积'){
                                jirong = zd.modelVal
                            }
                        })
                    }
                   
                })
                if( (!isNaN(churangjin))&&(!isNaN(jirong)) ){
                    this.tabArr.forEach(yq=>{
                        if(yq.yqbt=='项目'){
                            yq.fzxxList[fenzu_index].ziduanList.forEach(zd=>{
                                if(zd.zdzwmc=='楼面地价'){
                                    zd.modelVal = ((churangjin*10000)/(jirong*10000))*10000/10000
                                    if(zd.modelVal==Infinity|| zd.modelVal==undefined||zd.modelVal==null){
                                        zd.modelVal  = 0
                                    }else{
                                       zd.modelVal = parseInt(zd.modelVal) 
                                    }
                                    this.$forceUpdate();
                                }
                            })
                        }
                       
                    })
                }else{
                     this.tabArr.forEach(yq=>{
                        if(yq.yqbt=='项目'){
                            yq.fzxxList[fenzu_index].ziduanList.forEach(zd=>{
                                if(zd.zdzwmc=='楼面地价'){
                                    zd.modelVal =0
                                    this.$forceUpdate();
                                }
                            })
                        }
                        
                    })
                }
            }
            else{
                this.tabArr.forEach(yq=>{
                    if(yq.yqbt=='价格申报'){
                        let jiage = 0
                            yq.fzxxList[fenzu_index].ziduanList.forEach(zd=>{
                            if(zd.zdzwmc!='开盘均价'){
                                if(isNaN(parseFloat(zd.modelVal))){}else{
                                    jiage = parseFloat(zd.modelVal) + parseFloat(jiage)
                                }
                            }
                            })
                        yq.fzxxList[fenzu_index].ziduanList.forEach(zd=>{
                            if(zd.zdzwmc=='开盘均价'){
                                this.$nextTick(()=>{
                                if(jiage==Infinity||jiage==undefined||jiage==null){
                                    zd.modelVal  = 0
                                }else{
                                    zd.modelVal = parseInt(jiage) 
                                }
                                this.$forceUpdate();
                                })
                            }
                        })
                    }
                })
       
            }    
         },
        //监听片区点击事件
        selectchange(zd,fenzu_index){
            
            if(zd.zdzwmc=='片区'){
                this.pianqu.forEach(item=>{
                if(item.key==zd.modelVal){
                    this.zipianqu = item.children
                }
                })
                this.tabArr.forEach(yq=>{
                if(yq.yqbt=='项目'){
                    yq.fzxxList[fenzu_index].ziduanList.forEach(item=>{
                    if(item.zdzwmc=='子片区'){
                        item.sm.items = this.zipianqu
                    }
                    })
                }
                })
            }
            if(zd.zdzwmc=='是否数字化建造试点'&&this.ywdy.hddy.sjywmc=='进度勘察'){
                if(zd.modelVal=='1'){
                    this.addfujianFile('数字化建造试点项目证明材料及试点楼栋清单')
                }else{
                    let splice = true
                    this.tabArr.forEach(yq=>{
                        if(yq.yqbt=='幢'){
                            yq.fzxxList.forEach(fz=>{
                               fz.ziduanList.forEach(zd=>{
                                   if(zd.zdzwmc=='是否数字化建造试点'&&zd.modelVal=='1'){
                                      splice = false 
                                   }
                               })
                            })
                        }
                    })
                    if(splice){
                        this.zjlbData = this.zjlbData.filter(file=>{
                            return file.wjmc!='数字化建造试点项目证明材料及试点楼栋清单'
                        })
                    }
                }
            }
            if(zd.zdzwmc=='智慧工地星级'&&this.ywdy.hddy.sjywmc=='进度勘察'){
                
                if(zd.modelVal=='三星'){
                    this.addfujianFile('三星级智慧工地证明材料及楼栋清单')
                }else{
                    let splice = true
                    this.tabArr.forEach(yq=>{
                        if(yq.yqbt=='幢'){
                            yq.fzxxList.forEach(fz=>{
                               fz.ziduanList.forEach(zd=>{
                                   if(zd.zdzwmc=='智慧工地星级'&&zd.modelVal=='三星'){
                                      splice = false 
                                   }
                               })
                            })
                        }
                    })
                    if(splice){
                        this.zjlbData = this.zjlbData.filter(file=>{
                            return file.wjmc!='三星级智慧工地证明材料及楼栋清单'
                        })
                    }
                   
                    
                }
            }
            if(zd.zdzwmc=='海绵城市规划条件'&&(this.ywdy.hddy.sjywmc=='价格会商'||this.ywdy.hddy.sjywmc=='价格再会商')){
                if(zd.modelVal=='1'){
                    this.addfujianFile('海绵城市、智慧小区、绿色生态小区等证明材料')
                }else{
                    let splice = true
                    this.tabArr.forEach(yq=>{
                        if(yq.yqbt=='项目'){
                            yq.fzxxList[fenzu_index].ziduanList.forEach(zd=>{
                                if(zd.zdzwmc=='智慧小区等级'&&zd.modelVal!='无'&&zd.modelVal!=''&&zd.modelVal!=null){
                                    splice = false 
                                }
                                if(zd.zdzwmc=='是否为绿色生态小区'){
                                    console.log(zd.modelVal)
                                }
                                if(zd.zdzwmc=='是否为绿色生态小区'&&zd.modelVal=='1'){
                                    splice = false 
                                }
                            })
                        }
                    })
                    if(splice){
                        this.zjlbData = this.zjlbData.filter(file=>{
                            return file.wjmc!='海绵城市、智慧小区、绿色生态小区等证明材料'
                        })
                    }
                }
            }
            if(zd.zdzwmc=='智慧小区等级'&&(this.ywdy.hddy.sjywmc=='价格会商'||this.ywdy.hddy.sjywmc=='价格再会商')){
                if(zd.modelVal!='无'){
                    this.addfujianFile('海绵城市、智慧小区、绿色生态小区等证明材料')
                }else{
                    let splice = true
                    this.tabArr.forEach(yq=>{
                        if(yq.yqbt=='项目'){
                            yq.fzxxList[fenzu_index].ziduanList.forEach(zd=>{
                              
                                if(zd.zdzwmc=='是否为绿色生态小区'&&zd.modelVal=='1'){
                                    splice = false 
                                }
                                if(zd.zdzwmc=='海绵城市规划条件'&&zd.modelVal=='1'){
                                    splice = false 
                                }
                            })
                        }
                    })
                    if(splice){
                        this.zjlbData = this.zjlbData.filter(file=>{
                            return file.wjmc!='海绵城市、智慧小区、绿色生态小区等证明材料'
                        })
                    }
                }
            }
            if(zd.zdzwmc=='是否为绿色生态小区'&&(this.ywdy.hddy.sjywmc=='价格会商'||this.ywdy.hddy.sjywmc=='价格再会商')){
                if(zd.modelVal=='1'){
                    this.addfujianFile('海绵城市、智慧小区、绿色生态小区等证明材料')
                }else{
                    let splice = true
                    this.tabArr.forEach(yq=>{
                        if(yq.yqbt=='项目'){
                            yq.fzxxList[fenzu_index].ziduanList.forEach(zd=>{
                                if(zd.zdzwmc=='智慧小区等级'&&zd.modelVal!='无'&&zd.modelVal!=''&&zd.modelVal!=null){
                                    splice = false 
                                }
                                if(zd.zdzwmc=='海绵城市规划条件'&&zd.modelVal=='1'){
                                    splice = false 
                                }
                            })
                        }
                    })
                    if(splice){
                        this.zjlbData = this.zjlbData.filter(file=>{
                            return file.wjmc!='海绵城市、智慧小区、绿色生态小区等证明材料'
                        })
                    }
                }
            }
        },
        //更新签字状态
        async newQianZi(callback){
            this.$loading.show()
            if( this.qianzhangyi.isExist&& this.qianzhanger.type=='fail'){
                if( this.qianzhangyi.signData.isFinish){
                this.$loading.show()
                await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
                this.$loading.show()
                await this.$http.post('/jgdzqz/update/data',{ywbh:this.$route.query.ywbh})
                }
            }
            this.$loading.show()
            this.qianZhangObj = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
            this.$loading.show()
            if(callback){
            callback()
            }
        },
        //获取附件列表
        async getfujian(callback) {
          
            if(this.ywdy.hddy.hdwzh == "首活动"||this.ywdy.hddy.sjywmc=='单位管理'){
                //如果是进度勘察或者价格会商需要先调用接口查询是否在其他业务上传过相同数据
                let fujian = []
                if(this.ywdy.hddy.sjywmc=='价格会商'||this.ywdy.hddy.sjywmc=='价格再会商'||this.ywdy.hddy.sjywmc=='进度勘察'){
                    let Zxharr = []
                    await this.data.jd_f.zhlist.forEach(item=>{
                        Zxharr.push(item.zxh+'')
                    })
                    let fielarr = await this.$http.post('/file/get/picture/list',{projectNum: this.data.jd_f.zhlist[0].jsxmxh,zxhList:[...Zxharr],ywbh:this.$route.query.ywbh})
                    fielarr.total.forEach(item=>{
                        let tianjia = true
                        if(fujian.length>0){
                            fujian.forEach(img=>{
                                if(img.wjmc==item.wjmc){
                                    img.uploadList = [...img.uploadList,...item.uploadList]
                                    tianjia = false
                                }
                            })
                            if(tianjia){
                                fujian.push(JSON.parse(JSON.stringify(item)))
                            }
                        }else{
                            fujian.push(JSON.parse(JSON.stringify(item)))
                        }
                    })
                    
                }
                this.$loading.show()
                await this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(async (res) => {
                    //添加一个附件筛选数组
                    let shaixuan = []
                    fujian.forEach(file=>{
                       if(file.wjmc=='装配式建筑商品房项目证明材料'||
                          file.wjmc=='数字化建造试点项目证明材料及试点楼栋清单'||
                          file.wjmc=='三星级智慧工地证明材料及楼栋清单'){
                            if(file.uploadList.length>0){
                                shaixuan.push(file.wjmc)
                            }
                        }
                    })
                    this.zjlbData = res.total;
                    //将其他业务上传过的附件进行一次筛选
                    this.zjlbData =  this.zjlbData.filter(filelist=>{
                        return shaixuan.indexOf(filelist.wjmc)<0
                    })
                    //将筛选过后的附件文件缓存住   
                    this.fujianlist = JSON.parse(JSON.stringify(this.zjlbData))
                    let ywshFilename = ['装配式建筑商品房项目证明材料',
                                        '装配式建筑投资额证明材料（由开发企业、监理公司、装配材料供货商三方盖章）',
                                        '数字化建造试点项目证明材料及试点楼栋清单',
                                        '三星级智慧工地证明材料及楼栋清单',
                                        '海绵城市、智慧小区、绿色生态小区等证明材料',
                                        '楼栋图片（工作人员上传）',
                                        '价格自律会商申请表'
                                       ]
                    if(this.ywdy.hddy.sjywmc=='价格会商'||this.ywdy.hddy.sjywmc=='价格再会商'||this.ywdy.hddy.sjywmc=='进度勘察'){
                        //再根据业务数据来进行一次筛选
                        if(this.data.jd_f.zhxqdj>0||this.data.jd_f.hmcsghtj=='是'||this.data.jd_f.xmsflsstxq=='是'){
                            ywshFilename.splice( ywshFilename.indexOf( '海绵城市、智慧小区、绿色生态小区等证明材料' ), 1 )
                        }

                        this.data.jd_f.zhlist.forEach(zh=>{
                            //任何一幢的装配式建筑比例大于0就要上传
                            if(zh.zpsjzbl>0){
                                let indexone = ywshFilename.indexOf( '装配式建筑商品房项目证明材料' )
                                if(indexone>=0){
                                    ywshFilename.splice( indexone, 1 );
                                }
                                let indextwo =  ywshFilename.indexOf( '装配式建筑投资额证明材料（由开发企业、监理公司、装配材料供货商三方盖章）' )
                                if(indextwo>=0){
                                    ywshFilename.splice(indextwo , 1 );
                                }
                            } 
                            if(zh.sfszhjzsd==1){
                                let indexone =  ywshFilename.indexOf( '数字化建造试点项目证明材料及试点楼栋清单' )
                                
                                if(indexone>=0){
                                    ywshFilename.splice( indexone, 1 );
                                }
                            }
                            if(zh.zhgdxj=='三星'){
                                let indexone =  ywshFilename.indexOf( '三星级智慧工地证明材料及楼栋清单' )
                                if(indexone>=0){
                                    ywshFilename.splice( indexone, 1 );
                                }
                            
                                
                            }
                        })
                      
                        this.zjlbData =  this.zjlbData.filter(filelist=>{
                            return ywshFilename.indexOf(filelist.wjmc)<0
                        })
                    }
                    console.log(this.zjlbData)
                    this.$loading.show()
                    if (callback) {
                        callback();
                    }
                });
            }else{
                let fujiancesh= []
                this.$loading.show()
                fujiancesh = await this.$api.getZjList({ ywbh: this.$route.query.ywbh })
                this.zjlbData = fujiancesh.total
                this.zjlbData = this.zjlbData.filter(file=>{
                    return  file.uploadList.length && file.uploadList.length>0
                })

                let Zxharr = []
                this.data.jd_f.zhlist.forEach(item=>{
                    Zxharr.push(item.zxh+'')
                })
                this.$loading.show()
                let uintName = ''
                this.data.jd_gr.forEach(item=>{
                    if(item.dwlb=='开发企业'){
                        uintName = item.dwqch
                    }
                })
                this.$http.post('/file/file/relate/adjuncts',{jsxmxh:this.data.jd_f.zhlist[0].jsxmxh,uintName:uintName,ywbh:this.$route.query.ywbh,zxh:[...Zxharr],excludeYwbh:this.$route.query.ywbh}).then(res=>{
                    try{
                        this.xiangguanfujian = []
                        let wjmc = []
                        res.data.forEach(item=>{
                            if(wjmc.indexOf(item.wjmc)<0){
                                wjmc.push(item.wjmc)
                                this.xiangguanfujian.push(item)
                            }else{
                                this.xiangguanfujian.forEach(wj=>{
                                    if(wj.wjmc==item.wjmc){
                                        wj.uploadList = [...item.uploadList,...wj.uploadList]
                                    }
                                })
                            }
                            
                        })
                    }catch(e){
                        this.xiangguanfujian = []
                    }
                    
                    if (callback) {
                        callback();
                    }
                })
            }
        },
        //保存与回显数据
        async saveFnTwo(callback){
            this.$loading.show()
            
            saveInfo(this.data, this.tabArr);
        
            if(this.ywdy.hddy.sjywmc.indexOf('项目管理')>=0){

                if(this.data.jd_f.xmzl==''||this.data.jd_f.jsydghxkzh==''
                   ||this.data.jd_f.xmzl==null||this.data.jd_f.jsydghxkzh==null
                 ){
                    this.$loading.hide()
                    this.$confirm('项目页签下,用地规划项目坐落,用地规划许可证号码，不能为空',[
                        {
                        text:'知道了',
                        onPress:async ()=>{}
                        }
				    ])
                    return false
                }
                let queryNum = 0
                this.data.jd_f.zhlist.forEach(zh=>{
                    if(zh.zhdjdydm==''||zh.zhdjdydm==null){
                        queryNum = queryNum + 1
                    }
                })
                if(queryNum>0){
                    let zhuanghaodata =  await this.$http.post('/generate/getIds',{groundId: this.data.jd_f.zddjdydm.substring(0,19)+'F',num:queryNum})
                    let zhuanghao =  zhuanghaodata.data
                    let saveNum = 0
                    this.data.jd_f.zhlist.forEach(zh=>{
                        if(zh.zhdjdydm==''||zh.zhdjdydm==null){
                            zh.zhdjdydm = zhuanghao[saveNum].dongId
                            zh.hlist[0].hdjdydm = zhuanghao[saveNum].householdId
                            saveNum = saveNum + 1
                        }
                    })
                }
                
                // if(this.data.jd_f.zddjdydm==''||this.data.jd_f.zdmj==''||this.data.jd_f.tdyt==''||this.data.jd_f.jdb==''
                //    ||this.data.jd_f.zddjdydm==null||this.data.jd_f.zdmj==null||this.data.jd_f.tdyt==null||this.data.jd_f.jdb==null
                // ){
                //     this.$confirm('宗地页签下,宗地不动产单元号码,街道办,土地用途,宗地面积不能为空',[
                //         {
                //         text:'知道了',
                //         onPress:async ()=>{}
                //         }
				//     ])
                //     return false
                // }

                
            }
            await this.saveFn(async ()=>{
                this.$loading.show()
                this.ifShow = true
                this.data = {}
                this.tabArr  = JSON.parse(JSON.stringify(this.tabArrCopy ))
                await this.getYwData()
                queryInfo(this.data,this.tabArr);
                this.$loading.hide()
                this.btnTypeFn()
            });
        },
        //保存数据
        async saveFn(callback) {
            //清除缓存数据
            localStorage.removeItem("noSaveInfo");
             this.showSaveInfoButton = false
            //清除定时器
            if(this.saveTime){
                window.clearTimeout(this.saveTime) 
                this.saveTime= null
            }
            
            this.$loading.show()
            await this.$api.saveData(this.data).then((res) => {
                this.$message.success('保存成功')
                if (callback) {
                    callback();
                }
            });
        },
        //要签字的提交管理部门
        async submitFn() {
            
            if(!this.$refs.form_dtyq.validate()){
                this.dtyqziduan()
                return false
            }
            let fujianBoolean = await this.validatefile()
            if(!fujianBoolean){
                this.$message.error('附件未上传完成')
                return false
            }
            //将要签字的业务显示在印章管理员的页面
            this.$loading.show()
            await this.$api.queryhtpage({ ywbh:this.$route.query.ywbh})
            await this.$http.post('/jgdzqz/bcywsfxyqz',{ywbh:this.ywbh,ywsfxyqz:'是'})
            let qianzhangdata = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
            await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh}).then(async qianzhang=>{
                this.$loading.show()
                if(qianzhang.isExist&&qianzhangdata.type=='fail'){
                    if(qianzhang.signData.isFinish){
                        await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
                        await this.$http.post('/jgdzqz/update/data',{ywbh:this.$route.query.ywbh})
                    }
                }
                await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh}).then(res=>{
                    this.$loading.show()
                    if(res.type=='fail'){
                        this.$loading.hide()
                                    this.$confirm(res.message, [{ text: '知道了' ,onPress:()=>{this.$router.replace('/index');}},]);
                    }else{
                        this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                        await this.$loading.hide();
                        await this.$message.success("提交成功!");
                        this.$bit.router.replace("/index");
                        })
                    }
                })
            })
        },
        //不需要签字的提交管理部门
        async submitFnNoSign(){
            
            if(!this.$refs.form_dtyq.validate()){
                this.dtyqziduan()
                return false
            }
             //验证附件是否上传完毕
            let fujianBoolean = await this.validatefile()
            if(!fujianBoolean){
                this.$message.error('附件未上传完成')
                return false
            }
            let tdcrht = ''
            this.tabArr.forEach(yq=>{
                if(yq.yqbt=='项目'){
                    yq.fzxxList.forEach(fz=>{
                        fz.ziduanList.forEach(zd=>{
                            if(zd.zdzwmc=='土地出让合同编号'){
                                tdcrht = zd.modelVal
                            }
                        })
                    })
                }
            })
            let validateTd = await this.$http.post('/validate/validate/land/contract',{landId:tdcrht})
            if(validateTd&&validateTd.length>0){
                validateTd = validateTd.filter(item=>{
                    return item!=this.ywbh
                })
            }
            if(validateTd&&validateTd.length>0&&this.ywdy.hddy.sjywmc=='项目管理'){
                this.$message.error('当前土地出让合同编号存在已申请的项目管理业务')
                return false
            }
             //给幢上添加唯一的代码值
            if(this.ymms=='项目管理'){
                let queryNum = 0
                this.data.jd_f.zhlist.forEach(zh=>{
                    if(zh.zhdjdydm==''||zh.zhdjdydm==null){
                        queryNum = queryNum + 1
                    }
                })
                if(queryNum>0){
                   let zhuanghaodata =  await this.$http.post('/generate/getIds',{groundId: this.data.jd_f.zddjdydm.substring(0,19)+'F',num:queryNum})
                    let zhuanghao =  zhuanghaodata.data
                    let saveNum = 0
                    this.data.jd_f.zhlist.forEach(zh=>{
                        if(zh.zhdjdydm==''||zh.zhdjdydm==null){
                            zh.zhdjdydm = zhuanghao[saveNum].dongId
                            zh.hlist[0].hdjdydm = zhuanghao[saveNum].householdId
                            saveNum = saveNum + 1
                        }
                    })
                }
                //按照填的字段给幢上添加户
                // let huhaoArrQuery = []
                // this.data.jd_f.zhlist.forEach((zh)=>{
                //     if(zh.hlist.length<10){
                //             let addnumBer = 10 - zh.hlist.length
                //             huhaoArrQuery.push({
                //             dongId:zh.zhdjdydm.substring(0,23),
                //             num:addnumBer
                //         })
                //     }else{

                //     }
                    
                // })
                // if(huhaoArrQuery.length>0){
                //     let huhaoArr =   await this.$http.post('/generate/getHouseholdIds',huhaoArrQuery)
                //     huhaoArr.forEach(hhao=>{
                //         this.data.jd_f.zhlist.forEach(zh=>{
                //             if(hhao.dongId==(zh.zhdjdydm.substring(0,23))){
                //                 hhao.houseIds.forEach(huid=>{
                //                     zh.hlist.push({
                //                         zl:'房屋虚拟坐落',hdjdydm:huid
                //                     })
                //                 })
                //             }
                //         })
                //     })
                // }
            }
            
           
            this.saveFn(()=>{
                this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                    await this.$loading.hide();
                    await this.$message.success("提交成功!");
                    this.$bit.router.replace("/index");
                })
            })
        },
        //添加分组
        addFenzu(fenzu, fzxx) {
            let arr = JSON.parse(JSON.stringify(fenzu));
            arr.zhdjdydm = ''
            fzxx.push(arr);
            this.$forceUpdate();
        },
        //减少分组
        deleteFenzu(index, fzxx) {
            let len=0
            fzxx.forEach(v=>{
                if(v.sm.delete){
                len++
                }
            })
            if (len > 1) {
                fzxx.splice(index, 1);
                this.$forceUpdate();
            } else {
                this.$confirm("不能再少了!", [
                {
                    text: "知道了",
                },
                ]);
            }
        },
        //进度勘察价格会商减少幢先给弹窗提醒
        deletezhuangInfo(index, fzxx){
            this.data.jd_f.zhlist.forEach((zh,Zhindex)=>{
                if(fzxx[index].zhdjdydm==zh.zhdjdydm){
                    this.data.jd_f.zhlist.splice(Zhindex, 1)
                }
            })
            this.tabArr.forEach(yq=>{
                if(yq.yqbt=='进度'){
                    yq.fzxxList.forEach((fz,fzindex)=>{
                        if(fz.zhdjdydm==fzxx[index].zhdjdydm){
                            yq.fzxxList.splice(fzindex, 1)
                        }
                    })
                }
                if(yq.yqbt=='价格申报'){
                    yq.fzxxList.forEach((fz,fzindex)=>{
                        if(fz.zhdjdydm==fzxx[index].zhdjdydm){
                            yq.fzxxList.splice(fzindex, 1)
                        }
                    })
                }
                
            })
            fzxx.splice(index, 1);
            this.$forceUpdate();
            
        },
        //进度勘察减少幢
        deleteZhuang(index, fzxx){
            let len=0
            fzxx.forEach(v=>{
                if(v.sm.delete){
                    len++
                }
            })
            if(len>1){
                let lh = ''
                let indexcopy = index
                let fzxxcopy = fzxx
                fzxx[index].ziduanList.forEach(ziduan=>{
                    if(ziduan.zdzwmc=='规划幢号'){
                        lh = ziduan.modelVal
                    }
                })
                this.$confirm(`是否将楼幢[${lh}]从本业务中删除？`,[
                    {
                        text:'取消',
                        onPress:async ()=>{
                        }
                    },
                    {
                        text:'确定',
                        onPress:async ()=>{
                            this.deletezhuangInfo(indexcopy,fzxxcopy)
                        }
                    }
                ])
            }else{
                this.$confirm("不能再少了!", [
                {
                    text: "知道了",
                },
                ]);
            }
            
           
        },
        //省市区回调
        areaChangeFn(data) {
            if(this.isChongQing){
                this.data.jd_f.sheng = 500000
                this.data.jd_f.shi = 500000
                this.data.jd_f.qx = data.qx;
                this.jiedaoArr.forEach(item=>{
                    if(item.value==data.qx){
                        this.tabArr.forEach((yq)=>{
                        yq.fzxxList.forEach(fz=>{
                            fz.ziduanList.forEach(zd=>{
                            if(zd.sm.zd=='jiedao'){
                                console.log(zd)
                                zd.sm.items = item.children
                            }
                            })
                        })
                        })
                    }
                })
            }else{
                this.data.jd_f.sheng = data.sheng;
                this.data.jd_f.shi = data.shi;
                this.data.jd_f.qx = data.qx;
            }
        },
        //按钮点击事件
        btnClick(index){
            this.btnType.btns[index].fn();
        },
        //附件验证
        async validatefile(){
            return new Promise((resolve,reject)=>{
                let  fujianvalidate = true
                     this.zjlbData.forEach(item=>{
                        if(item.uploadList.length<1&&item.wjmc!='电子签名'&&item.wjmc!='其他资料（非必传资料）'){
                            fujianvalidate = false
                        }
                    })
                resolve(fujianvalidate)
            })
        },
        //监听值时添加附件
        addfujianFile(filename){
            this.fujianlist.forEach(file=>{
                if(file.wjmc==filename){
                    let addfile = true
                    this.zjlbData.forEach(itemfile=>{
                        if(itemfile.wjmc==filename){
                            addfile = false
                        }
                    })
                    if(addfile){
                        this.zjlbData.unshift(file)
                    }
                }
            })
        },
      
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
                this.zjlbData.push(qitafile)
            }
            

        },

        //恢复缓存数据
        saveinfoData(){
            this.$confirm('将使用缓存数据替换当前页面展示的数据,是否替换',[
                 {
                    text:'取消',
                    onPress:async ()=>{
                       
                    }
                },
                {
                    text:'确定',
                    onPress:async ()=>{
                        this.$loading.show()
                        this.ifShow = true
                        this.data =  JSON.parse(localStorage.getItem('noSaveInfo'))
                        this.tabArr  = JSON.parse(JSON.stringify(this.tabArrCopy ))
                        queryInfo(this.data,this.tabArr);
                        this.$loading.hide()
                        this.showSaveInfoButton = false
                        this.btnTypeFn()
                    }
                }
            ])
        },

        dtyqziduan(){
            let weitianxie = ''
            this.tabArr.forEach(yq=>{
                yq.fzxxList.forEach(fz=>{
                    if(fz.fzmc!='宗地规划方案'){
                        fz.ziduanList.forEach(zd=>{
                            if(zd.sm.rules){
                                console.log(zd.sm.rules)
                                if((zd.modelVal==''||zd.modelVal==null||zd.modelVal==undefined)&&zd.modelVal+''!='0'){
                                    weitianxie = weitianxie + ' ' + zd.zdzwmc
                                }else if(zd.sm.rules == 'NUMRules'){
                                    if(isNaN(zd.modelVal)){
                                        weitianxie = weitianxie + ' ' + zd.zdzwmc
                                    }
                                }
                                
                            }
                        })
                    }
                })
            })
            this.$message.error(`请将${weitianxie} 信息填写完整,或填写正确`)
        },
        //测试环境自动填充数据
        testInfoFull(){
            this.tabArr.forEach(yq=>{

            })
        },
        //获取流程意见 获取历史争议价格
        getport(){
            let bms = ''
            this.data.jd_f.zhlist.forEach((item,index)=>{
                if(index==this.data.jd_f.zhlist.length-1){
                    bms = bms + item.zhdjdydm 
                }else{
                    bms = bms + item.zhdjdydm +','
                }
            })
            this.$http.get('/v2/business/get/historyPrice?bms='+bms).then(res=>{
                try{
                    let shuzu = res[0][0]
                    for (let key in  shuzu){
                     this.pricHistory = shuzu[key]
                    }
                }catch(e){
                        this.pricHistory = []
                }
            })
            this.$http.get('/workflow/status/v2?ywbh='+this.ywbh).then(res=>{
                let yishen = res.ywrz.filter(item=>{
                    return item.hdmc == '一审'
                })
                let ershen =  res.ywrz.filter(item=>{
                    return item.hdmc == '二审'
                })
                if(yishen.length>0){
                    this.yishenyijian = yishen[0].yjnr
                    console.log(this.yishenyijian)
                }
                if(ershen.length>0){
                    this.ershenyijian =ershen[0].yjnr
                }
               
                
            })
        },
        testNumberZongdi(){
              //发现宗地登记单元代码不是标准19位
                if(this.ywdy.hddy.sjywmc.indexOf('单位管理')>=0){
                    return '正确'
                }else{
                    let msg =  /^[0-9]{12}[A-Z]{2}[0-9]{5}[F]{1}[0]{8}$/
                    if(!msg.test(this.data.jd_f.zddjdydm)){
                        this.$loading.hide()
                        this.$confirm('您的宗地登记单元代码格式需核实。', [{ text: '知道了' ,onPress:()=>{}},]);
                        return '错误'
                    }else{
                        return '正确'
                    }
                }
        }
       
        
	}
};
</script>
<style lang="scss" scoped>
::v-deep .v-window__container{
	overflow-y: auto;
}
.page-zjjg {
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
    height:  calc(100% - 140px)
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
.add-btn-two {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
    position: absolute;
    top:0px;
   right:0px    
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
::v-deep .v-messages__message{
    color: #ff5252 !important;
}
.titlestring{
    color: #ff5252 !important;
}
.jghs-zt{
    font-size: 16px;
    height: 20px;
    line-height: 20px;
    padding-top: 10px;
    color: #f6844a;
}
</style>
