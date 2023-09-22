<template>
    <div class='page_list'>
        <div class='flex-box'>
            <div class='top-box' v-if='!showtable'></div>
            <div class='search' v-if='!showtable' ref='search'>
                <div class="r">
                    <bit-input v-model='testzidian'  class="search-input"  auto-grow  ></bit-input>
                    <v-btn class="mb-1 ml-2 mt-1" color="primary"  @click='showprogress'>
                        <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                        搜索
                    </v-btn>
                </div> 
            </div>
            <div class='scroll-xiangmu' v-if='!showtable' ref='scroll'>
                <div class='xiangmu-box'>
                    <div class='card-box'  v-for='(item,index) in listData' :key="'index_zongdi' + index">
                        <div class='title-ttt'>建设项目名称: <span style="font-size:16px">{{item.jsydghxmmc}}({{item.jsydghxkzh}})</span></div>
                        <div class='content-text'>
                            现有宗地数:<span>{{item.zd.length}}</span>
                        </div>
                        <div class='content-button'>
                            <v-btn class=" mt-1" color="primary" @click.stop='showzongdi(item)'>
                                <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px" > mdi-plus</v-icon>
                                    新增宗地
                             </v-btn>
                             <v-btn @click.stop='addZhuang(index)' class=" mt-1" style="margin-left:10px" color="primary">
                                <v-icon  size="20" style="width: 10px; margin-top: 4px; margin-right: 6px"> mdi-plus</v-icon>
                                    新增幢
                             </v-btn>
                        </div>
                        <!-- <div class='zhuang-box'  :class="{activezhuang:(active.indexOf(index)>-1)}">
                            <div class='title-twp'>请点击要新增幢的宗地 
                                <div class='right'  @click.stop='shoujianshe(index)'>返回  <v-icon  size="14" style="  color:hsla(0,0%,100%,.7);width: 10px">mdi-arrow-right</v-icon>  </div>
                            </div>
                            <div class='button-box'>
                                <v-btn @click='newzhuang(zd)'  color="primary" v-for="(zd,index) in item.zd" :key="'index_zongdicc' + index">
                                    {{zd.zl}}
                                </v-btn>
                            </div>
                        </div> -->
                    </div>
                    <div class='card-box-ding' v-for='(item,index) in 5' :key="'index' + index"></div>
                </div>
            </div>
            <div class='table-box' v-if='showtable'>
                <v-data-table
					class="bit-table"
					:headers="headers"
					:items="datalist"
					item-key="uuid"
					:mobile-breakpoint="959"
					hide-default-footer
					fixed-header
					disable-pagination
					disable-filtering
					disable-sort
					:expanded.sync="expanded"
					:single-select="false"
					
				>
                <template v-slot:item.zddjdydm="{ item }">
                   <span>{{item.zddjdydm.substring(0,19)}}</span>
                </template>
                <template v-slot:item.select="{item  }">
                    <template >
                        <v-btn @click='newzhuang(item)'  class="mb-1 ml-2 mt-1 " color="primary" >
                            幢新增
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
            <div class='bottom-button' v-if='!showtable'>
                <v-btn @click='showinput' class="mb-1 ml-2 mt-1" color="primary">
                    新增建设项目
                </v-btn>
            </div>
            <div class='bottom-button' v-if='showtable'>
                <v-btn @click='showtable = false' class="mb-1 ml-2 mt-1" color="primary">
                    返回建设项目
                </v-btn>
            </div>
        </div>

        <!-- 宗地登记单元代码 -->
        <v-dialog class='city-box-form' v-model="zongdidaimabox" width="280" >
            <div>
                <v-card light class="mx-auto pa-4 py-2" width="280">
                    <div :class="{'city-search-box-show':false}" class='city-search-box'>
				        <input v-model="zongdidaima" placeholder='请输入宗地不动产单元号' class='city-search' type="text" />
                        <input style="margin-top:37px" v-model="yongdiguihuaxuke" v-if='false' placeholder='请输入用地规划许可号' class='city-search' type="text" />
                    </div>
                    <div class='button-box-two'>
                        
                        <button @click="zongdidaimabox=false;zongdidaima=''" style='margin-right:5px;background:#f54743'>
							取消新增
						</button>
                        <button v-if='shownew' @click='addnew'>
							新增项目
						</button>
                        <button v-if='!shownew' @click='addzongdi'>
							新增宗地
						</button>
                    </div>
                </v-card>
            </div>
        </v-dialog>

    </div>
</template>

<script>
import {dwgl} from "../dtyq/savedata.js"
export default {
    name:"list_zongdi",
    data(){
        return{
              headers : [
				{ text: '项目名称', align: 'center', value: 'xmmc' },
                { text: '宗地不动产单元号码', align: 'center', value: 'zddjdydm' },
				{ text: '宗地坐落', align: 'center', value: 'zl' },
				{ text: '幢操作', align: 'center nowrap', value: 'select', width: '25%', }
			],
            expanded:[],
            listData:[],
            showtable:false,
            active:[],
             grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
               tablePageData: {
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
            zongdiobj:['xmbh','jsydghxkzh','jsydghxmmc','xmtgm','xmzl','xmzl1','tdhtgphtbh','crhtydkgrq','xmtdcrj',
            'crhtydjgrq','xmzqs','jzmj','lmdj','pq','sq','jj','gdjt','gy','cbd','lsjndj','zhxqdj','zpsjzbl','sheng','shi','qx'],
            zhuangobjg:['zdxh','xmbh','jsydghxkzh','jsydghxmmc','xmtgm','xmzl','xmzl1','tdhtgphtbh','crhtydkgrq','xmtdcrj',
            'crhtydjgrq','xmzqs','jzmj','lmdj','pq','sq','jj','gdjt','gy','cbd','sfszhjzsd','lsjndj','zhxqdj','zpsjzbl',
            'tdsyzh','zddjdydm','zl','jdb','ljx','sq1','dz','xz','nz','bz','tdsyqqdfs','qdfs','zdmj','tdyt','qsrq','zzrq',
            'zzs','dkmc','jzzmj','zzmj','zzts','tcwmj','tcwts','jdctcwdmgs','jdctcwdxgs','sm','rjl','sheng','shi','qx'],

            datalist:[],
            xmmc:'',
            testzidian:'',
            zongdidaimabox:false,
            zongdidaima:'',
            yongdiguihuaxuke:'',
            shownew:true,

            zongdiitem:{},

            
        }
    },
    mounted(){
        this.getListDataFn()
        console.log('这是重庆版本10/8 发版')
    },
    methods:{
        addZhuang(index){
            //this.active.push(index)  
            this.datalist = this.listData[index].zd
            this.xmmc = this.listData[index].jsydghxmmc
            this.datalist = this.datalist.filter(val=>{val.uuid = this.$bit.uuid();val.checkselect=false;val.xmmc=this.xmmc; return val});
            this.showtable = true
        },
        shoujianshe(index){
              this.active.splice(this.active.indexOf(index),1)
        },
        //新增宗地
        async addzongdi(){
            let msg =  /^[0-9]{12}[A-Z]{2}[0-9]{5}$/
            if(!msg.test(this.zongdidaima)){
                this.$message.error('请输入正确的宗地单元号码')
                return false
            }
            this.$loading.show()
            //检测系统是否存在相同的宗地和用地规划许可证号码
            let newIsFalse =  await this.$http.get('/v2/business/validate/permitNumAndZddjdydm?zddjdydm='+this.zongdidaima+'F00000000')
            if(!newIsFalse){
                this.$message.error('系统中存在相同的宗地号码')
                this.$loading.hide()()
                return false
            }
            this.$loading.show()
            let data = {
                jd_f:{}
            }
            let datajd_f = {}
            await this.$api.queryDetailData({ywbh: this.zongdiitem.ywbh}).then(res=>{
                datajd_f = res.jd_f
                data.jd_ql = res.jd_ql
                data.jd_gr = res.jd_gr
			})
            let kfqyInfo = await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false })

            data.jd_f.zhlist = []
            data.jd_f.zhlist.push({
                zl:'幢虚拟坐落',
                zhdjdydm:'',
                hlist:[{zl:'房屋虚拟坐落',hdjdydm:''}]
            })
            
            let chuanshuzongdi = this.zongdidaima + 'F'
            let zhuanghaodata = await this.$http.post('/generate/getIds',{groundId:chuanshuzongdi,num:1})
            let zhuanghao = zhuanghaodata.data
            this.$loading.show()
            //data.jd_f.zddjdydm = this.zongdidaima
            data.jd_f.zhlist[0].zhdjdydm = zhuanghao[0].dongId
            data.jd_f.zhlist[0].hlist[0].hdjdydm = zhuanghao[0].householdId
            this.zongdiobj.forEach(item=>{
                 data.jd_f[item] = datajd_f[item]
            })
           
            data.hd = {}
            data.hd.ywxlxh = 31150
            data.ywxh = 31157;
            try{
                data.jd_ql.syq.forEach(syq=>{
                    syq.djdydm = null
                    syq.hdjdydm = null
                })
                //20230825修改逻辑为 业务发起人为业务法定代理人
                data.jd_gr.forEach(item=>{
                    if(item.dwlb == '开发企业'){
                        item.grxx = item.grxx.filter(gr=>{return gr.grlb!='法定代理人'})
                        item.grxx = item.grxx.filter(gr=>{return gr.grlb!='法定代表人'})
                        let dlr = {
                            zjhm : this.grInfo.zjhm,
                            grlb : "法定代理人",
                            js : '法定代理人',
                            zjlb : "居民身份证",
                            grqch : this.grInfo.grqch,
                            lxdh : this.grInfo.lxdh
                        }
                        let dbr = {
                            zjhm : kfqyInfo.fddbr.zjhm,
                            grlb : "法定代表人",
                            js : '法定代表人',
                            zjlb : "居民身份证",
                            grqch : kfqyInfo.fddbr.grqch,
                            lxdh : kfqyInfo.fddbr.lxdh
                        }
                        item.grxx.push(dlr)
                        item.grxx.push(dbr)
                    }
                })
            }catch{

            }
            this.$api.saveData(data).then(async res => {
                this.$loading.show();
                this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: res,ywxh:31157});
            }).catch(async err => {
                this.$loading.hide();
            });
        },

        //新增幢
        async newzhuang(zd){
            
            this.$loading.show()
            let data = {
                jd_f:{}
            }
            let datajd_f = {}
            await this.$api.queryDetailData({ywbh:zd.zdywbh}).then(res=>{
                datajd_f = res.jd_f
                data.jd_ql = res.jd_ql
                data.jd_gr = res.jd_gr
			})
            
            this.zhuangobjg.forEach(item=>{
                data.jd_f[item] = datajd_f[item]
            })
            
            let msg =  /^[0-9]{12}[A-Z]{2}[0-9]{5}[F]{1}[0]{8}$/
            if(!msg.test(data.jd_f.zddjdydm)){
                this.$loading.hide()
                this.$confirm('您的宗地登记单元代码格式需核实。', [{ text: '知道了' ,onPress:()=>{}},]);
				return false
            }
            data.jd_f.zhlist = []
            data.jd_f.zhlist.push({
                zl:'幢虚拟坐落',
                zhdjdydm:''
            })
            data.jd_f.zhlist[0].hlist = [{zl:'房屋虚拟坐落',hdjdydm:''}]

            let zhuanghaodata = await this.$http.post('/generate/getIds',{groundId:data.jd_f.zddjdydm.substring(0,19)+'F',num:1})
            let kfqyInfo = await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false })
            let zhuanghao = zhuanghaodata.data
            this.$loading.show()
            data.jd_f.zhlist[0].zhdjdydm = zhuanghao[0].dongId
            data.jd_f.zhlist[0].hlist[0].hdjdydm = zhuanghao[0].householdId

            data.hd = {}
            data.hd.ywxlxh =  41135
            data.ywxh =  41136;
            try{
                data.jd_ql.syq.forEach(syq=>{
                    syq.djdydm = null
                    syq.hdjdydm = null
                })
                //20230825修改逻辑为 业务发起人为业务法定代理人
                data.jd_gr.forEach(item=>{
                    if(item.dwlb == '开发企业'){
                        item.grxx = item.grxx.filter(gr=>{return gr.grlb!='法定代理人'})
                        item.grxx = item.grxx.filter(gr=>{return gr.grlb!='法定代表人'})
                        let dlr = {
                            zjhm : this.grInfo.zjhm,
                            grlb : "法定代理人",
                            js : '法定代理人',
                            zjlb : "居民身份证",
                            grqch : this.grInfo.grqch,
                            lxdh : this.grInfo.lxdh
                        }
                        let dbr = {
                            zjhm : kfqyInfo.fddbr.zjhm,
                            grlb : "法定代表人",
                            js : '法定代表人',
                            zjlb : "居民身份证",
                            grqch : kfqyInfo.fddbr.grqch,
                            lxdh : kfqyInfo.fddbr.lxdh
                        }
                        item.grxx.push(dlr)
                        item.grxx.push(dbr)
                    }
                })
            }catch{}
            this.$api.saveData(data).then(async res => {
                this.$loading.show();
                this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: res,ywxh: 41136});
            }).catch(async err => {
                this.$loading.hide();
            });
        },

        //显示弹出框
        showinput(){
            this.shownew = true
            this.zongdidaimabox = true
        },
        //显示宗地新增弹出框
        showzongdi(item){
            this.zongdiitem = JSON.parse(JSON.stringify(item))
             this.shownew = false
            this.zongdidaimabox = true
        },
        //新增建设项目
        async addnew(){
            let msg =  /^[0-9]{12}[A-Z]{2}[0-9]{5}$/
            if(!msg.test(this.zongdidaima)){
                this.$message.error('请输入正确的宗地单元号码')
                return false
            }
            //检测系统是否存在相同的宗地和用地规划许可证号码
            // if(this.yongdiguihuaxuke==''||this.yongdiguihuaxuke==null){
            //     this.$message.error('请输入正确的用地规划许可证号码')
            //     return false
            // }
            this.$loading.show()
            
            let newIsFalse =  await this.$http.get('/v2/business/validate/permitNumAndZddjdydm?zddjdydm='+this.zongdidaima+'F00000000')
            if(!newIsFalse){
                this.$message.error('系统中存在相同的宗地号码')
                this.$loading.hide()()
                return false
            }

            let chuanshuzongdi = this.zongdidaima + 'F'
            let zhuanghaodata = await this.$http.post('/generate/getIds',{groundId:chuanshuzongdi,num:1})
            let zhuanghao = zhuanghaodata.data
            this.$loading.show()
            let data = {}
            data = await dwgl();
            data.hd = {ywxlxh:21311}
            //data.jd_f.zddjdydm = this.zongdidaima
            data.jd_f.jsydghxkzh = this.yongdiguihuaxuke
            data.jd_f.zhlist[0].zhdjdydm = zhuanghao[0].dongId
            data.jd_f.zhlist[0].hlist[0].hdjdydm = zhuanghao[0].householdId
            data.ywxh = 21315
            this.$loading.show();
            try{
                data.jd_ql.syq.forEach(syq=>{
                    syq.djdydm = null
                    syq.hdjdydm = null
                })

                //20230825修改逻辑为 业务发起人为业务法定代理人
                data.jd_gr.forEach(item=>{
                    if(item.dwlb == '开发企业'){
                        item.grxx = item.grxx.filter(gr=>{return gr.grlb!='法定代理人'})
                        let dlr = {
                            zjhm : this.grInfo.zjhm,
                            grlb : "法定代理人",
                            js : '法定代理人',
                            zjlb : "居民身份证",
                            grqch : this.grInfo.grqch,
                            lxdh : this.grInfo.lxdh
                        }
                        item.grxx.push(dlr)
                    }
                })
            }catch{}
            this.$api.saveData(data).then(async res => {
                this.$loading.show();
                this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: res,ywxh: 21315});
            }).catch(async err => {
                this.$loading.hide();
            });
        },
        addzhuang(){

        },
        getListDataFn(){
                this.$http.post('/adiAllPost/jghs-ldxx-get',{dwqch:this.grInfo.dwinfo.dwqch}).then(res=>{
                    if(this.tablePageData.currPageNo==1){
                        this.listData = res.jsxm.filter(val=>{val.uuid = this.$bit.uuid();val.select=false; return val});
                      
                    }else{
                        this.listData = [...this.listData,...res.jsxm.filter(val=>{val.uuid = this.$bit.uuid();val.select=false; return val})];
                    }
                    this.listLoad = false;
                    this.isLoad = false
                    this.$loading.hide()
        
                   
                })
		    },
        showprogress(){
            if(this.testzidian=='清除缓存'){
                localStorage.removeItem('tempSelectList') 
                this.$message.success('清除缓存成功')
            }
        }    
    }
}
</script>

<style lang="scss" scoped>
.page_list{
    width: 100%;
	background: white;
	height: 100%;
	
    .flex-box{
        display: flex;
	    flex-direction:column;
        .scroll-xiangmu{
           padding-bottom:60px ;
            width: 100%;
            
            .xiangmu-box{
                display: flex;
                flex-wrap: wrap;
                justify-content:  space-evenly;
                .card-box{
                    cursor: pointer;
                    height: 168px;
                    width: 360px;
                    position: relative;
                    background: rgb(31, 112, 135);
                    margin-bottom: 10px;
                    border-radius: 5px !important;
                    overflow: hidden;
                    box-shadow: 0 3px 1px -2px rgb(0 0 0 / 20%), 0 2px 2px 0 rgb(0 0 0 / 14%), 0 1px 5px 0 rgb(0 0 0 / 12%);
                    .title-ttt{
                        height: 99px;
                        line-height: 26px;
                        width: 100%;
                        box-sizing: border-box;
                        padding: 16px;
                        color:#fff;
                        font-size: 18px;
                      
                    }
                   .content-text{
                        padding-left: 20px;
                        color:#fff;
                        height: 20px;
                        font-size: 14px;
                    }
                    .content-button{
                        padding-left: 16px;
                        height: 40px;
                    }     
                   
                    .zhuang-box{
                        position: absolute;
                        width: 360px;
                        height: 100%;
                        top: 0px;
                        left: -360px;
                        transition: all 0.5s;
                        
                        background-color: rgb(56, 95, 115);
                        .title-twp{
                            width: 360px;
                            height: 40px;
                            line-height: 40px;
                            color: #fff;
                            font-size: 16px;
                            text-align: center;
                            position: relative;
                            .right{
                                height: 40px;
                                position: absolute;
                                top: 0px;
                                right: 10px;
                                color:hsla(0,0%,100%,.7);
                                line-height: 40px;
                                font-size: 14px;
                                
                            }
                        }
                        .button-box{
                            height: 128px;
                            width: 360px;
                            display: flex;
                             flex-wrap: wrap;
                            justify-content:  space-evenly;
                        }
                    }
                     .activezhuang{
                        left:0px
                    }
                }
                .card-box-ding{
                    width: 360px;
                    height: 0px;
                    
                }
            }
           
        }
        .table-box{
            margin-top: 20px;
            padding-left: 20px;
            padding-right: 20px;
            width: 100%;
            padding-bottom: 60px;
        }
    }
}
.bottom-button{
    height: 60px;
    width: 100%;
    display: flex;
    position: fixed;
    bottom: 0px;
    left: 0px;
    justify-content: center;
    align-items: center;
    background: #fff;
}
.top-box{
    height: 61px;
    width: 100%;
   
}
.search {
    z-index: 50;
    padding-top: 6px;
    position: fixed;
    background: white;
    top: 60px;
    left: 0px;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
  
   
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

.city-search-box{
	min-height: 32px;
	width: 100%;
	position: relative;
	display: flex;
	align-items: center;
	i{
        z-index:1;
		color: #000;
		font-size: 14px;
	}
}

.city-search{
	outline: none;
	border:1px solid #f0f0f0;
	width: 100%;
	background: #ebedf0;
	height: 32px;
	padding-left: 5px;
	box-sizing: border-box;
	font-size: 14px;
    border: 1px solid ;
    border-color: rgba(122, 106, 14, 0.479);;
    border-radius: 4px;
}
.button-box-two{
    width: 100%;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding-top: 10px;
    button{
		padding: 0 10px;
		height: 30px;
		line-height: 30px;
		text-align: center;
		background: #1d87d1;
		border-radius: 2px;
		color: #fff;
		font-size: 14px;
		position: relative;
		cursor: pointer;
		border-radius: 5px;
	}
}
.city-search-box-show{
    height: 69px;
}




</style>