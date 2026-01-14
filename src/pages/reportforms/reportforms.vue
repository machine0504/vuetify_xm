<!-- [Element-UI] 使用了 el-pagination 组件 -->
<template>
    <div class="page">
        <div class="report-title">
            <div class="report-title-icon">
                <img src='../../assets/reportform.png' />
            </div>
            <div class="report-title-text">
                多维分析
            </div>
            <div @click="back" class="report-back">返回 <v-icon >mdi-chevron-right</v-icon></div>
        </div>
        <div v-if="$bit.deviceType == 'PC'" class="page-content">
            <div class="report-left">
               <div class="report-left-tab">
                   <div v-for="item in tablist" :key="item.text" class="report-left-tab-item" :class="{'active':active==item.text}" @click="change(item)">
                        <div v-if="active==item.text" class="active-box"></div>
                        <div class="report-left-tab-item-icon">
                            <v-icon >{{item.icon}}</v-icon>
                        </div>
                        <div  class="report-left-tab-item-text">{{item.text}}</div>
                   </div>
                
               </div>
               <div class="report-left-select">
                    <div class="report-left-select-title" v-if="active == '维度'">
                        查询字段
                    </div>
                    <div  class="report-left-select-title" v-if="active == '测度'">
                        显示字段
                    </div>
                    <div class="report-left-select-content" v-if="active == '维度'">
                        <div class="report-left-select-item" v-for="(item,index) in searchInfo " :key='item+index'>
                            <div class="checkbox" @click="selectWeiDu">
                                <v-checkbox  :disabled="item.text == '开始时间'||item.text == '结束时间'" :value="item.text" v-model="searchClick" >
                                    <template v-slot:label>
                                        <div >{{item.text}}</div>
                                    </template>
                                </v-checkbox>
                            </div>
                        </div>
                    </div>
                    <div class="report-left-select-content" v-if="active == '测度'">
                        <div class="report-left-select-item" v-for="(item,index) in tableInfo " :key='item+index'>
                            <div class="checkbox" @click="selectceidu">
                                <v-checkbox  :value="item.text" v-model="dataClick" >
                                    <template v-slot:label>
                                        <div >{{item.text}}</div>
                                    </template>
                                </v-checkbox>
                            </div>
                        </div>
                    </div>
               </div>
            </div>
            <div class="report-right">
                <div class="report-right-search">
                    <v-card>
                        <v-card-text >
                            <v-row class="pa-0 ma-0">
                                <v-col v-for="(item,index) in SearchChecked" :key="item+index" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <v-text-field v-if="item.tpye == 'input'" v-model="xhrSearch[item.value]" dense :label="item.text"></v-text-field>
                                    <v-select v-if="item.tpye == 'select'" clearable v-model="xhrSearch[item.value]" :items="selectInfo[item.selectText]"  item-text="zdz" item-value="zdz" dense :label="item.text"></v-select>
                                    <div @click="dia.text = !dia.text"> <v-text-field v-if="item.tpye == 'xzqh'"  readonly  v-model="xzqh"   dense :label="item.text"></v-text-field></div>
                                    <v-menu
                                        v-if="item.tpye == 'date'"
                                        :ref="item.text"
                                        v-model="item.menu"
                                        :close-on-content-click="false"
                                        transition="scale-transition"
                                        offset-y
                                        max-width="290px"
                                        min-width="auto"
                                    >
                                        <template v-slot:activator="{ on, attrs }">
                                            <v-text-field dense  @click:append="item.menu = true" v-model="xhrSearch[item.value]" :label="item.text"  v-bind="attrs" v-on="on"  ></v-text-field>
                                        </template>
                                        <v-date-picker @change="item.menu = false" v-model="xhrSearch[item.value]"   no-title scrollable locale="ch"></v-date-picker>
                                    </v-menu>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <v-btn depressed outlined style="margin-right:5px" @click="reset" >重置</v-btn>
                                    <v-btn depressed style="margin-right:5px" @click="search" color="primary">查询</v-btn>
                                    <v-btn depressed @click="exportExcel" color="primary">导出</v-btn>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                    
                </div>
                <div class="report-right-result">
                    <v-card  class="pa-1 pb-3 pt-1">
                        <v-data-table
                        :headers="datachecked"
                        :items="datainfo"
                        disable-pagination
                        hide-default-footer
                        no-data-text="暂无数据"
                        ></v-data-table>
                    </v-card>
                </div>
                <div class="text-center pt-2" v-if="$bit.deviceType == 'PC'">
                    <bit-pagenation
                        :current-page="pageInfo.currPageNo"
                        :page-size="pageInfo.pageSize"
                        :total="total"
                        :page-sizes="[10, 20, 50, 100]"
                        :hide-on-single-page="true"
                        @size-change="handleSizeChange"
                        @current-change="changepage"
                    ></bit-pagenation>
                </div>
                
            </div>
        </div>
        <div class="page-content-mobile" v-else>
            <div class="page-content-mobile-tab">
                <div class="page-content-mobile-tab-item" @click="drawer_weidu = true">维度 <v-icon >mdi-database-check-outline</v-icon></div>
                <div class="page-content-mobile-tab-item" @click="drawer_cedu = true">测度 <v-icon >mdi-file-search-outline</v-icon></div>
                <div class="page-content-mobile-tab-item" @click="drawer_search = true">搜索 <v-icon >mdi-magnify</v-icon></div>
                <div class="page-content-mobile-tab-item" @click="phoneExportExcel">导出 <v-icon >mdi-magnify</v-icon></div>
            </div>
            <div class="page-content-mobile-table" v-pullLoading:[listLoad]="pullLoadingFn">
                <v-card  class="pa-1 pb-3 pt-1">
                        <v-data-table
                        :headers="datachecked"
                        :items="datainfo"
                        disable-pagination
                        hide-default-footer
                        no-data-text="暂无数据"
                        dense
                        ></v-data-table>
                    </v-card>
            </div>
        </div>
        <!-- 手机端抽屉 -->
        <v-navigation-drawer
            v-model="drawer_weidu"
            absolute
            temporary
            >
            <div class="report-left-select-mobile">
                <div class="report-left-select-title" v-if="active == '维度'">
                    查询字段
                </div>
                <div class="report-left-select-content" >
                    <div class="report-left-select-item" v-for="(item,index) in searchInfo " :key='item+index'>
                        <div class="checkbox" @click="selectWeiDu">
                            <v-checkbox :disabled="item.text == '开始时间'||item.text == '结束时间'"  :value="item.text" v-model="searchClick" >
                                <template v-slot:label>
                                    <div >{{item.text}}</div>
                                </template>
                            </v-checkbox>
                        </div>
                    </div>
                </div>
            </div>
        </v-navigation-drawer>
        <v-navigation-drawer
            v-model="drawer_cedu"
            absolute
            temporary
            >
            <div class="report-left-select-mobile">
                <div class="report-left-select-title" >
                    显示字段
                </div>
                <div class="report-left-select-content">
                    <div class="report-left-select-item" v-for="(item,index) in tableInfo " :key='item+index'>
                        <div class="checkbox" @click="selectceidu">
                            <v-checkbox  :value="item.text" v-model="dataClick" >
                                <template v-slot:label>
                                    <div >{{item.text}}</div>
                                </template>
                            </v-checkbox>
                        </div>
                    </div>
                </div>
            </div>
        </v-navigation-drawer>
        <v-navigation-drawer
            v-model="drawer_search"
            absolute
            temporary
            >
            <div v-if="drawer_search" class="report-right-search-mobile">
                    <div class="report-left-select-title" >
                        搜索条件
                    </div>
                    <v-card>
                        <v-card-text >
                            <v-row class="pa-0 ma-0">
                                <v-col v-for="(item,index) in SearchChecked" :key="item+index" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <v-text-field v-if="item.tpye == 'input'" v-model="xhrSearch[item.value]" dense :label="item.text"></v-text-field>
                                    <v-select v-if="item.tpye == 'select'" v-model="xhrSearch[item.value]" :items="selectInfo[item.selectText]"  item-text="zdz" item-value="zdz" dense :label="item.text"></v-select>
                                    <div @click="dia.text = !dia.text,drawer_search=false"> <v-text-field v-if="item.tpye == 'xzqh'"  readonly  v-model="xzqh"   dense :label="item.text"></v-text-field></div>
                                    <v-menu
                                        v-if="item.tpye == 'date'"
                                        :ref="item.text"
                                        v-model="item.menu"
                                        :close-on-content-click="false"
                                        transition="scale-transition"
                                        offset-y
                                        max-width="290px"
                                        min-width="auto"
                                    >
                                        <template v-slot:activator="{ on, attrs }">
                                            <v-text-field dense  @click:append="item.menu = true" v-model="xhrSearch[item.value]" :label="item.text"  v-bind="attrs" v-on="on"  ></v-text-field>
                                        </template>
                                        <v-date-picker @change="item.menu = false" v-model="xhrSearch[item.value]"   no-title scrollable locale="ch"></v-date-picker>
                                    </v-menu>
                                </v-col>
                            </v-row>
                        </v-card-text>
                        <v-card-actions>
                            <v-btn outlined rounded @click="reset" text>重置</v-btn>
                            <v-btn outlined rounded @click="search" text>确定</v-btn>
                        </v-card-actions>
                    </v-card>
                    
                </div>
        </v-navigation-drawer>
        <!-- //行政区划选择 -->
        <bit-res-xzqh :ifEdit="dia.show" @getXzqh="getXzqhdw" :dialog="dia" ></bit-res-xzqh>

        <v-dialog  v-model="exprotExcle" max-width="290">
			<v-card>
				<v-card-title class="headline" style="font-size: 30px;color:#929191;">请复制链接使用浏览器打开签章</v-card-title>
				<v-card-text>
				<!-- {{allurl}} -->
				<v-textarea
					solo
					name="input-7-4"
					label="Solo textarea"
					:value="exprotExcleUrl"
					id="form_tone"
				></v-textarea>
					<!-- <input style="display: none;" type="text" value="form_tone" id="form_tone"> -->
				</v-card-text>
				<v-card-actions>
				<v-spacer></v-spacer>
				<v-btn color="green darken-1" text @click="copy">
					复制
				</v-btn>
				<v-btn color="green darken-1" text @click="exprotExcle = false">
					取消
				</v-btn>
				</v-card-actions>
			</v-card>
		</v-dialog>
    </div>
</template>

<script>
    export default {
        name: 'reportforms',
        data() {
            return {
                searchInfo:[
                    {text:'开始时间',tpye:'date',menu:false,value:'cjsj'},
                    {text:'结束时间',tpye:'date',menu:false,value:'wcsj'},
                    {text:'行政区划',tpye:'xzqh',menu:false,selectText:'城市代码',value:'qxmc'},
                    // {text:'乡镇/街道办',tpye:'input',value:'qxmc'},
                    {text:'路街巷',tpye:'input',value:'ljx'},
                    {text:'小区',tpye:'input',value:'xmmc'},
                    {text:'楼号',tpye:'input',value:'lh'},
                    {text:'所在起始层',tpye:'input',value:'qsc'},
                    {text:'所在终止层',tpye:'input',value:'zhzhc'},
                    // {text:'名义层',tpye:'input'},
                    // {text:'单元',tpye:'input'},
                    {text:'楼栋坐落',tpye:'input',value:'zzl'},
                    {text:'户型居室',tpye:'select',selectText:'户型居室',value:'hx'},
                    {text:'户型结构',tpye:'select',selectText:'户型结构',value:'hxjg'},
                    // {text:'房屋朝向',tpye:'select',selectText:'房屋朝向'},
                    {text:'规划用途',tpye:'select',selectText:'规划用途',value:'ghyt'},
                    {text:'建筑结构',tpye:'select',selectText:'建筑结构',value:'jzjg'},
                    // {text:'房屋用途',tpye:'select',selectText:'房屋用途'},
                    {text:'房屋性质',tpye:'select',selectText:'房屋性质',value:'fwxz'},
                    {text:'房屋类型',tpye:'select',selectText:'房屋类型',value:'fwlx'},
                    {text:'房屋状态',tpye:'select',selectText:'房屋状态',value:'jzhwzht'},
                    {text:'竣工验收备案日期',tpye:'date'},
                    {text:'交易者性质',tpye:'select',selectText:'交易者性质',value:'jyzxz'},
                    {text:'交易者户籍',tpye:'input',value:'jyzhj'},
                    // {text:'合同生效日期',tpye:'date',menu:false},
                    // {text:'业务办结时间',tpye:'date',menu:false},
                    {text:'共有方式',tpye:'select',selectText:'共有方式',value:'gyqk'},
                    {text:'所占份额',tpye:'input',value:'gyfe'},
                    {text:'付款类型',tpye:'select',selectText:'付款类型',value:'fkfs'},
                    {text:'贷款方式',tpye:'select',selectText:'贷款方式',value:'dklb'},

                ],
                SearchChecked:[
                    {text:'开始时间',tpye:'date',menu:false,value:'cjsj'},
                    {text:'结束时间',tpye:'date',menu:false,value:'wcsj'},
                ],
                searchClick:['开始时间','结束时间'],
                

                tableInfo:[
                    // {text:'案例数',value:"als"},
                    {text:'建筑面积',value:"jzmj"},
                    {text:'套内建筑面积',value:"tnjzmj"},
                    {text:'公摊建筑面积',value:"ftjzmj"},
                    {text:'毛坯单价',value:"mpjj"},
                    {text:'成交金额',value:"cjjg"},
                    // {text:'套数',value:"ts"},
                    {text:'项目名称',value:"xmmc"},
                    {text:'业务名称',value:"sjywmc"},
                ],
                datachecked:[],
                dataClick:['建筑面积','套内建筑面积','公摊建筑面积'],
                datainfo:[],
                AllListInfo:[],

                xhrSearch:{},
                xzqh:'',
                pageInfo:{
                    currPageNo : 1,
                    pageSize : 10,
                },
                total:0,
                huancun:{},
 
                active:'维度',
                tablist:[{text:'维度',icon:'mdi-database-check-outline'},{text:'测度',icon:'mdi-file-search-outline'}],
                // ,{text:'展示方式',icon:'mdi-database-check-outline'},
               
                
                // 手机端数据
                drawer_weidu:false,
                drawer_cedu:false,
                drawer_search:false,

                selectInfo:{},
                dia:{
					text:false,
                    show:true
				},
                listLoad:false,
                exprotExcle:false,
                exprotExcleUrl:'',
                
            };
        },
        watch: {},
        async created() {
           this.selectceidu()
           this.$loading.show()
           this.$http.get('/dictionary/bzzdzAll', { bitload: false ,errorHandle:false}).then(res=>{
            	this.selectInfo = {};
                res.forEach(val=>{
                    if(this.selectInfo[val.zdmc]){
                        this.selectInfo[val.zdmc].push(val);
                    }else{
                        this.selectInfo[val.zdmc] = [];
                        this.selectInfo[val.zdmc].push(val);
                    }
                })
               this.$loading.hide()
           })
        },
        methods: {
            back(){
                this.$router.push('/index')
            },
            getXzqhdw(xzqh,qxmc) {
				this.xhrSearch.qxmc = qxmc.qx
                this.xzqh = qxmc.sheng+qxmc.shi+qxmc.qx
                if(this.$bit.deviceType != 'PC'){
                    this.drawer_search = true
                }
              
			},
            change(item){
                this.active = item.text
            },
            selectWeiDu(){
                let selected = []
                this.searchClick.forEach(item=>{
                    this.searchInfo.forEach(search=>{
                        if(item == search.text){
                            selected.push(search)
                        }
                    })
                })
                this.SearchChecked = [...selected]
            },
            selectceidu(){
                let selected = []
                this.dataClick.forEach(item=>{
                    this.tableInfo.forEach(data=>{
                        if(item == data.text){
                            selected.push(data)
                        }
                    })
                })
                this.datachecked = [...selected]
            },
            search(){
                let cedu = []
                this.pageInfo.currPageNo = 1
                this.datachecked.forEach(item=>{
                    cedu.push(item.value)
                })
                let validate = false
                for(let i in this.xhrSearch){
                    if(this.xhrSearch[i]!=''&&this.xhrSearch[i]!=null&&this.xhrSearch[i]!=undefined){
                        validate = true
                    }
                }
                if(!validate){
                    this.$message.error('请至少填写一个查询条件!')
                    return false
                }
                if(cedu.length<=0){
                    this.$message.error('请至少选择一个测度!')
                    return false
                }
                let cxzda = {}
                for(let i in this.xhrSearch){
                    if(i!='wcsj'&&i!='cjsj')
                    cxzda[i] =  this.xhrSearch[i]
                }
                this.huancun = {cedus:[...cedu], cxzd:{...cxzda},wcsj:this.xhrSearch.wcsj,cjsj:this.xhrSearch.cjsj}   
                this.$http.post('/bms/tjreport/simpleOlap',{...this.huancun,currPageNo:this.pageInfo.currPageNo,pageSize:10}).then(res=>{
                    this.datainfo = res.rows
                    this.total = res.total
                    this.listLoad = false
                    this.drawer_search = false
                    
                })
            },
            changepage(newPage){
                this.pageInfo.currPageNo = newPage
                this.$http.post('/bms/tjreport/simpleOlap',{...this.huancun,currPageNo:this.pageInfo.currPageNo,pageSize:this.pageInfo.pageSize}).then(res=>{
                    this.datainfo = res.rows
                    this.total = res.total
                    this.listLoad = false
                    
                })
            },
            // 处理每页条数变化
            handleSizeChange(val) {
                this.pageInfo.pageSize = val
                this.pageInfo.currPageNo = 1 // 切换每页条数时重置到第一页
                this.search() // 重新搜索
            },
            reset(){
                this.xhrSearch = {}
                this.dataClick = ['建筑面积','套内建筑面积','公摊建筑面积']
                this.SearchChecked = [
                    {text:'开始时间',tpye:'date',menu:false,value:'cjsj'},
                    {text:'结束时间',tpye:'date',menu:false,value:'wcsj'},
                ]
                this.searchClick=['开始时间','结束时间'],
                this.xzqh = ''
                this.pageInfo = {
                    currPageNo : 1,
                    pageSize : 10,
                }
                this.total = 0
                this.huancun = {}
                this.datainfo = []
                this.drawer_search = false
                this.selectceidu()
                this.$forceUpdate()
            },
            //手机下拉页面
            pullLoadingFn(){
                if(!this.listLoad){
                    this.listLoad = true;
                    this.pageInfo.currPageNo++;
                    this.$http.post('/bms/tjreport/simpleOlap',{...this.huancun,currPageNo:this.pageInfo.currPageNo,pageSize:10}).then(res=>{
                        this.datainfo = [...this.datainfo,...res.rows]
                        this.listLoad = false
                        this.drawer_search = false
                        
                    })
                }
            },
            exportExcel(){
                let cedu = []
                let ceduTitles = []
                this.datachecked.forEach(item=>{
                    cedu.push(item.value)
                    ceduTitles.push(item.text)
                })
                let validate = false
                for(let i in this.xhrSearch){
                    if(this.xhrSearch[i]!=''&&this.xhrSearch[i]!=null&&this.xhrSearch[i]!=undefined){
                        validate = true
                    }
                }
                if(!validate){
                    this.$message.error('请至少填写一个查询条件!')
                    return false
                }
                if(cedu.length<=0){
                    this.$message.error('请至少选择一个测度!')
                    return false
                }
                let cxzda = {}
                for(let i in this.xhrSearch){
                    if(i!='wcsj'&&i!='cjsj')
                    cxzda[i] =  this.xhrSearch[i]
                }
                this.$http.post('/bms/tjreport/simpleOlapExcel',{wcsj:this.xhrSearch.wcsj,cjsj:this.xhrSearch.cjsj,ceduTitles:[...ceduTitles],cedus:[...cedu], cxzd:{...this.cxzda}}).then(res=>{
                    let blob = this.dataURLtoBlob(res.file, 'xlsx')
                    let downloadElement = document.createElement('a');
                    let href = blob;
                    if (typeof blob == 'string') {
                    downloadElement.target = '_blank';
                    } else {
                    href = window.URL.createObjectURL(blob); //创建下载的链接
                    }
                    downloadElement.href = href;
                    downloadElement.download = res.fileuuid; //下载后文件名
                    document.body.appendChild(downloadElement);
                    downloadElement.click(); //触发点击下载
                    document.body.removeChild(downloadElement); //下载完成移除元素
                    if (typeof blob != 'string') {
                    window.URL.revokeObjectURL(href); //释放掉blob对象
                    }
                })
            },
            phoneExportExcel(){
                let cedu = []
                let ceduTitles = []
                this.datachecked.forEach(item=>{
                    cedu.push(item.value)
                    ceduTitles.push(item.text)
                })
                let validate = false
                for(let i in this.xhrSearch){
                    if(this.xhrSearch[i]!=''&&this.xhrSearch[i]!=null&&this.xhrSearch[i]!=undefined){
                        validate = true
                    }
                }
                if(!validate){
                    this.$message.error('请至少填写一个查询条件!')
                    return false
                }
                if(cedu.length<=0){
                    this.$message.error('请至少选择一个测度!')
                    return false
                }
                let cxzda = {}
                for(let i in this.xhrSearch){
                    if(i!='wcsj'&&i!='cjsj')
                    cxzda[i] =  this.xhrSearch[i]
                }
                this.$http.post('/bms/tjreport/simpleOlapExcel',{wcsj:this.xhrSearch.wcsj,cjsj:this.xhrSearch.cjsj,ceduTitles:[...ceduTitles],cedus:[...cedu], cxzd:{...this.cxzda}}).then(res=>{
                    let url = window.baseConfig.baseUrl.split('/ii-ui')[0] + res.downloadUrl
                    this.exprotExcleUrl = url
                    this.exprotExcle = true
                })
            },
            dataURLtoBlob(dataurl, name) {
                var mime = name.substring(name.lastIndexOf('.') + 1)
                var bstr = atob(dataurl), n = bstr.length, u8arr = new Uint8Array(n);
                while (n--) {
                    u8arr[n] = bstr.charCodeAt(n);
                }
            return new Blob([u8arr], { type: mime });
            },

            copy() {
                var copycode = document.getElementById("form_tone");
                copycode.select(); // 选择对象
                document.execCommand("Copy"); // 执行浏览器复制命令
                this.$message.success("链接复制成功!");
            },
        }
    };
</script>


<style lang="scss" scoped>
.page{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 0px;
	left: 0;
   
    height: 100%;
}
.report-back{
        width: 100px;
        height: 40px;
        line-height: 40px;
        margin-left: 16px;
        color: rgba(9,30,64,0.9);
        font-size: 14px;
       display: flex;
       align-items: right;
       justify-content: center;
       text-align: right;
       cursor: pointer;
       
    }
    .report-back:hover{
        background-color: rgba(9,30,64,0.03);
    }
.report-title{
    height: 40px;
    width: 100%;
    box-shadow: 0 0 10px rgba(61, 77, 102, 0.1);
    font-size: 14px;
    font-weight: 500;
    display: flex;
    .report-title-icon{
        width: 70px;
        background-color: #2C60DB;
        height: 40px;
        display: flex;
       justify-content: center;
       align-items: center;
       img{
        height: 30px;
        width: 30px;
       }
    }
    .report-title-text{
        width: calc(100% - 170px);
        height: 40px;
        line-height: 40px;
        margin-left: 16px;
        color: #091E40;
        font-size: 14px;
        font-weight: bold;
    }
 
}
.page-content{
    box-sizing: border-box;
    height: 100%;
    width: 100%;
    overflow-y: hidden;
    overflow-x: hidden;
    display: flex;
    .report-left{
        height: 100%;
        width: 310px;
        box-sizing: border-box;
        border-right: 1px solid rgba(5, 5, 5, 0.06);
        display: flex;
       
        .report-left-tab{
            width: 70px;
            height: 100%;
            background-color: #15284C;
            padding-top: 20px;
            position: relative;
            .report-left-tab-item{
                width: 70px;
                height: 68px;
                margin-bottom: 20px;
                cursor: pointer;
                position: relative;
                .report-left-tab-item-icon{
                    height: 40px;
                    width: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    i{
                        color: rgba(255,255,255,0.7);
                    }
                }
                .report-left-tab-item-text{
                    height: 20px;
                    line-height: 20px;
                    text-align: center;
                    white-space: pre;
                    
                    color: rgba(255,255,255,0.7);
                    font-size: 12px;
                }
                .active-box{
                height: 68px;
                width: 2px;
                position: absolute;
                background-color: #FFFFFF;
                top:00px;
                left: 0px;
            }
            }
            .active{
                background-color: rgba(255,255,255,0.07);
                .report-left-tab-item-text{
                    color:#FFFFFF;
                }
                .report-left-tab-item-icon{
                    i{
                        color:#ffffff;
                    }
                }
            }
            .report-left-tab-item:hover{
                .report-left-tab-item-text{
                    color:#FFFFFF;
                }
                .report-left-tab-item-icon{
                    i{
                        color:#ffffff;
                    }
                }
            }
           
        }
        .report-left-select{
            padding-top: 20px;
            padding-left: 9px;
            padding-right: 9px;
            width: 240px;
            box-sizing: border-box;
            height: 100%;
            overflow-y: hidden;
            .report-left-select-content{
                height: 100%;
                overflow-y: auto;
                padding-bottom: 100px;
                box-sizing: border-box;
            }
            .report-left-select-title{
                height: 24px;
                line-height: 24px;
                padding-right: 4px;
                text-align: left;
                position: relative;
                font-size: 14px;
                font-weight: 700;
                color: #091e40;
                width: 100%;
                background-color: #e6e9ef;
                padding-left: 5px;
            }
            .report-left-select-item{
                height: 30px;
                width: 100%;
                display: flex;
            }
        }
    }
    .report-right{
        width:calc(100% - 310px) ;
        padding: 20px;
        box-sizing: border-box;
        height: 100%;
        overflow-y: auto;
        padding-bottom: 100px;
        .report-right-search{
            width: 100%;
        }
        .report-right-result{
            padding-top: 20px;
        }
    }
}

::v-deep .v-input--selection-controls__input{
    height: 16px !important;
    margin-right: 2px;
}
::v-deep .v-label{
    font-size: 14px;
}

//以下为手机端样式
.page-content-mobile{
    height: 100%;
    width: 100%;
    display: flex;
    overflow-y: hidden;
    flex-direction: column;
    .page-content-mobile-title{
            height: 26px;
            width: 100%;
            font-size: 14px;
            color: #091E40;
            font-weight: bold;
            padding-left: 10px;
            padding-top: 10px;
            box-sizing: border-box;
        }
    .page-content-mobile-tab{
        height: 52px;
        width: 100%;
        display: flex;
        align-items: center;
        padding: 10px;
        .page-content-mobile-tab-item{
            height: 32px;
            width: 80px;
            background: #F5F5F5;
            border-radius: 4px;
            margin-right: 10px;
            color: #5E5E5E;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            i{
                color:#5E5E5E;
                font-size: 16px;
            }
        }
       
    }
    .page-content-mobile-table{
        width: 100%;
        padding-left: 10px;
        padding-right: 10px;
        height: calc(100% - 110px);
        overflow-y: scroll;
        padding-bottom: 20px;
    }
}
.report-left-select-mobile{
            padding-top: 20px;
            padding-left: 9px;
            padding-right: 9px;
            padding-bottom: 20px;
            width: 240px;
            box-sizing: border-box;
            height: 100%;
            overflow-y: scroll;
            .report-left-select-title{
                height: 24px;
                line-height: 24px;
                padding-right: 4px;
                text-align: left;
                position: relative;
                font-size: 14px;
                font-weight: 700;
                color: #091e40;
                width: 100%;
                background-color: #e6e9ef;
                padding-left: 5px;
            }
            .report-left-select-item{
                height: 30px;
                width: 100%;
                display: flex;
            }
}
.report-right-search-mobile{
    padding-left: 5px;
    padding-right: 5px;
    padding-top: 10px;
    padding-bottom: 20px;
    .report-left-select-title{
                height: 24px;
                line-height: 24px;
                padding-right: 4px;
                text-align: left;
                position: relative;
                font-size: 14px;
                font-weight: 700;
                color: #091e40;
                width: 100%;
                background-color: #e6e9ef;
                padding-left: 5px;
                margin-bottom: 10px;
            }
}

</style>