<template>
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
		    <!-- 所有业务 -->
			<template v-for='(yq,yq_index) in tabArr'>
				<v-tab :href="'#'+yq_index +'1'"  :key="yq_index+'1'" :title="yq_index">
					<span>{{yq.yqbt}}</span>
					<span class="bit-hidden">{{ initTabFn(yq_index + '1') }}</span>
				</v-tab>
				<v-tab-item :value="yq_index + '1'" :key="yq_index+'1'">
					<div class="modules-div">
                        <div class="modules-content" v-for='(fenzu,fenzu_index) in yq.fzxxList' :key="fenzu.fzmc+'1'">
                            <div class="modules-content">
                                <div class="bit-title"><bit-title :title="fenzu.fzmc"></bit-title></div>
                            </div>
                             <v-card outlined>
                                <v-card-text class="pa-2 pb-3 pt-1">
                                    <v-row class="pa-0 ma-0">
                                        <v-col
                                            v-for="(zd, zd_index) in fenzu.ziduanList"
                                            :key="'zd' + zd_index"
                                            class="pa-0 px-2"
                                            cols="12"
                                            sm="12"
                                            md="6"
                                            lg="4"
                                        >
                                            <template v-if="zd.xslx == 'input'">
                                            <bit-input
                                                :disabled="zd.sm.disabled"
                                                :auto-grow="zd.sm.autoGrow"
                                                :append-icon="zd.sm.appendIcon"
                                                @click:append="query(zd.sm.appendstring,fenzu_index)"
                                                @input="watchMoneyInput($event,fenzu_index)"
                                                :rules="zd.sm.rules"
                                                :clearable="zd.sm.clearable"
                                                :required='zd.sm.required'
                                                :suffix="zd.sm.suffix"
                                                :maxlength="zd.sm.maxlength"
                                                :label="zd.zdzwmc"
                                                v-model="zd.modelVal"
                                            ></bit-input>
                                            </template>
                                            <template v-if="zd.xslx == 'date'">
                                            <bit-date
                                                :label="zd.zdzwmc"
                                                :auto-grow="zd.sm.autoGrow"
                                                v-model="zd.modelVal"
                                                :rules="zd.sm.rules"
                                                :clearable="zd.sm.clearable"
                                                :today="zd.sm.today"
                                                :disabled="zd.sm.disabled"
                                                :required='zd.sm.required'
                                            ></bit-date>
                                            </template>
                                            <template v-if="zd.xslx == 'select'">
                                            <bit-select
                                                :label="zd.zdzwmc"
                                                :auto-grow="zd.sm.autoGrow"
                                                v-model="zd.modelVal"
                                                :rules="zd.sm.rules"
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
                                        </v-col>
                                    </v-row>
                                </v-card-text>
                             </v-card>
                        </div>
					</div>
				</v-tab-item>
			</template>
            <!-- <div class="modules-content" v-if='zjlbData.length>0'>
				<up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
			</div> -->
			
		</v-tabs>

	
		<!-- 按钮 -->
		<btn v-if='canEdit' ref="btn" :btnType="btnType"></btn>
	</div>
</template>

<script>
//import upLoad from '@/components/uploads/zjdata';
import { nameExit } from '@/pages/apply/name';
import { formRules } from "@/common/validate-rules.js";
import btn from '@/components/modules/btn';
import { peizhi} from "./route.js";
import { dwgl, saveInfo, queryInfo } from "./savedata.js";
export default {
	inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
	components: { btn},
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

            shifoushouci:[],
        };
	},
	async mounted() {
		this.ywbh = this.$route.query.ywbh
		this.ywxh = this.$route.query.ywxh
		 //获取片区
        await this.$http.get('/v2/business/redis/getAreaInfo').then(res=>{
            this.pianqu = res.data
            this.pianqu.unshift({key: "无",value:'无'})
        })
        //获取街道
        await this.$http.get('/v2/business/redis/getStreetInfo').then(res=>{
            this.jiedaoArr = res
        })
        await this.getYwData()
        await this.getYwdy(async ()=>{
            await this.getdayq(async ()=>{
                this.btnTypeFn()
            })
        })
		
		
	},
	watch: {},
	methods: {
       
        //获取已经保存的页面数据
        getYwData(){
			return new Promise((reslove,reject)=>{
				this.$loading.show()
				this.$api.queryDetailData({ywbh:this.ywbh}).then(res=>{
					this.data  =  res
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
                
                    this.ssqcanEdit = !(this.ywdy.hddy.sjywmc=='价格会商'||this.ywdy.hddy.sjywmc=='进度勘察')
                } else {
                    this.canEdit = false;
                    this.ssqcanEdit = false
                }
                this.dtyqRt=await peizhi(res.ywdy.sjywmc)
                if (callback) {
                    callback();
                }
            });
        },
        //获取动态页签
        getdayq(callback) {
            this.ifShow = true;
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
                                this.jiedaoArr(item=>{
                                if(item.value==this.data.jd_f.qx){
                                    zd.sm.items = item.children
                                }
                                })
                            }
                            else{
                                let items = JSON.parse(localStorage.getItem("tempSelectList"))[zd.sm.zd]
                                if(zd.sm.zd=='boolean'||zd.zdzwmc=='土地用途'||zd.zdzwmc=='楼幢类型'||zd.zdzwmc=='建筑结构'){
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
                        }catch(e){
                        console.log(zd)
                        }
                    });
                    }

                    //将整个分组进行保存
                    if(fenzu.fzmc=='同业态信息-企业填写'){
                    this.shifoushouci = JSON.parse(JSON.stringify(fenzu))
                    if(this.data.hd.sjly==1){

                    }else{
                    fenzu.ziduanList =  fenzu.ziduanList.filter((element)=>{
                            return element.zdzwmc == '是否为首次申报价格会商'
                        })
                    }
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
                });
                
            
                //复制一个动态页签值，保存之后刷新页面使用
                this.tabArrCopy = JSON.parse(JSON.stringify(this.tabArr))
                queryInfo(this.data, this.tabArr);
                //赋值之后再添加rules
                this.rulesInit()
                this.$loading.hide();
                if (callback) {
                callback();
                }
            });
        },
		
        
        //初始化tab
        initTabFn(refTab) {
            if (this.tabArr.indexOf(refTab) == -1) {
                this.tabArr.push(refTab);
            }
            return '';
        },
            
        //按钮判断
        btnTypeFn() {
            this.ifShow = false;
            setTimeout(() => {
                let btnHeight = 0
                if(this.$refs.btn){
                        btnHeight = this.$refs.btn.$el.offsetHeight ? this.$refs.btn.$el.offsetHeight : 0;
                }
                this.$refs.pageZjjg.style.height = `calc(100% - ${btnHeight + 60}px)`;
                this.loadOnceFn();
            }, 0);
            
        },
        //初始化将tab标签展示一遍防止元素未渲染
        async loadOnceFn() {
            if (this.tabArr.length > 0) {
                let count = 1;
                let timer = setInterval(async () => {
                    await this.$loading.show();
                    count++;
                    this.tab = `${this.tabArr[count - 1]}`;
                    if (count == this.tabArr.length) {
                        this.tab = `${this.tabArr[0]}`;
                    }
                    if (count > this.tabArr.length + 2) {
                        clearInterval(timer);
                        await this.$loading.hide();
                    }
                    this.$nextTick(() => {});
                }, 150);
            } else {
            }
        },

        //页签排序
        arrSort(key) {
            return function (value1, value2) {
                var val1 = value1[key];
                var val2 = value2[key];
                return val1 - val2;
            };
        },
         //给所有字段添加验证
        rulesInit(){
            this.tabArr.forEach((yq) => {
                yq.fzxxList.forEach((fenzu) => {
                    if (fenzu.ziduanList.length > 0) {
                    fenzu.ziduanList.forEach((zd) => {
                        if (zd.sm) {
                        if(zd.sm.rules){
                            zd.sm.rules = formRules[zd.sm.rules]
                        }
                        }
                    });
                    }
                });
            });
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
                                        if(zd.zdzwmc=='设计单位'){
                                            zd.modelVal = res.sjdw
                                        }
                                        if(zd.zdzwmc=='施工单位'){
                                            zd.modelVal = res.sgdw
                                        }
                                        if(zd.zdzwmc=='监理单位'){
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
                            console.log(zd)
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
        watchMoneyInput($event, fenzu_index){
        this.tabArr.forEach(yq=>{
            if(yq.yqbt=='价格申报'){
                let jiage = 0
                    yq.fzxxList[fenzu_index].ziduanList.forEach(zd=>{
                    if(zd.zdzwmc!='开盘均价'){
                    
                        if(isNaN(parseFloat(zd.modelVal))){
                        
                        }else{
                            jiage = parseFloat(zd.modelVal) + parseFloat(jiage)
                        }
                    }
                    })
                yq.fzxxList[fenzu_index].ziduanList.forEach(zd=>{
                    if(zd.zdzwmc=='开盘均价'){
                        this.$nextTick(()=>{
                        zd.modelVal = jiage
                        this.$forceUpdate();
                        })
                    }
                })
            }
        })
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

            if(zd.zdzwmc=='是否为首次申报价格会商'){
                if(zd.modelVal=='1'){
                    this.tabArr.forEach((yq,index)=>{
                    if(yq.yqbt=='价格申报'){
                        if(yq.fzxxList[fenzu_index].ziduanList.length==1){
                        this.shifoushouci.ziduanList.forEach(item=>{
                            if(item.zdzwmc!='是否为首次申报价格会商'){
                                let zd =  JSON.parse(JSON.stringify(item))
                                if(zd.sm.rules){
                                zd.sm.rules = formRules[zd.sm.rules]
                                }
                                yq.fzxxList[fenzu_index].ziduanList.push(zd)
                                this.tabArrCopy[index].fzxxList[fenzu_index].ziduanList.push(zd)
                            }
                        })
                        }
                    }
                    })
                }else{
                this.tabArr.forEach((yq,index)=>{
                    if(yq.yqbt=='价格申报'){
                    this.data.jd_f.zhlist.forEach(item=>{
                        item.sqbajmdj =''
                        item.sqwqjmdj	 =''
                        item.sqdjsj	 =''
                        item.ypysmj	 =''
                    })
                    yq.fzxxList[fenzu_index].ziduanList =  yq.fzxxList[fenzu_index].ziduanList.filter((element)=>{
                        return element.zdzwmc == '是否为首次申报价格会商'
                    })
                    this.tabArrCopy[index].fzxxList[fenzu_index].ziduanList = this.tabArrCopy[index].fzxxList[fenzu_index].ziduanList.filter((element)=>{
                        return element.zdzwmc == '是否为首次申报价格会商'
                    })
                    }
                })
                }
            }
        },
		

	

		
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
}
.modules-content {
	width: 100%;
	margin-top: 4px;
	margin-bottom: 8px;
	position: relative;
	overflow-y: auto;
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
</style>
