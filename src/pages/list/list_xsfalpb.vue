<template>
    <div class='page_list'>
        <div class='flex-box'>
            <div class='top-box' v-if='!showtable'></div>
            <div class='search' v-if='!showtable' ref='search'>
                <div class="r">
                    <bit-input  class="search-input"  auto-grow  ></bit-input>
                    <v-btn class="mb-1 ml-2 mt-1" color="primary">
                        <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                        搜索
                    </v-btn>
                </div>    
            </div>
            <div class='scroll-xiangmu' v-if='!showtable' ref='scroll'>
                <div class='xiangmu-box'>
                    <div class='card-box'  v-for='(item,index) in listData' :key="'index_zongdi' + index">
                        <div class='title-ttt'>建设项目名称: <span style="font-size:16px">{{item.jsydghxmmc}}({{item.jsydghxkzh}})</span></div>
                        <div class='content-text'>现有宗地数:<span style='margin-right:5px'></span>{{item.zd.length}}</div>
                        <div class='content-button'>
                            <v-btn class=" mt-1" color="primary" @click.stop='jiagehuishang(item)'>
                                <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px" > mdi-plus</v-icon>
                                    宗地列表
                             </v-btn>
                             
                        </div>
                       
                    </div>
                    <div class='card-box-ding' v-for='(item,index) in 5' :key="'index' + index"></div>
                </div>
            </div>
            <div class='table-box' v-if='showtable'>
                <v-data-table
					class="bit-table"
					:headers="headers"
					:items="listDatatwo"
					item-key="uuid"
					:mobile-breakpoint="959"
					hide-default-footer
					fixed-header
					disable-pagination
					disable-filtering
					disable-sort
					:expanded.sync="expanded"
					:single-select="false"
					v-model="selected"
				>
                <template v-slot:item.zddjdydm="{ item }">
                   <span>{{item.zddjdydm.substring(0,19)}}</span>
                </template>
                <template v-slot:item.select="{item}">
                    <template >
                        <v-btn  class="mb-1 ml-2 mt-1 " color="primary" @click='showzhuang(item)'>
                            幢列表
                            <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
                        </v-btn>
                    </template>
                </template>
                
                <template v-slot:expanded-item="{ headers,item }">
                    <td :colspan="headers.length">
                        <div class='zhuang-box'>
                            <v-btn v-for="(i,index) in item.zh1" :key="index+'ceshi'" class="mb-1 ml-2 mt-1 bit-table-2-btn" @click='checkitem(item,index)' color="primary">
                                {{i.lh}}<v-icon v-if='i.check==2' style="width: 10px; margin-left:5px">mdi-check</v-icon>
                        </v-btn>
                        </div>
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
            <div class='bottom-button' v-if='showtable'>
                 <v-btn @click='showtable=false' class="mb-1 ml-2 mt-1" color="primary">
                    <v-icon  size="14" style="margin-right:5px;margin-top:2px;width:10px">mdi-arrow-left</v-icon>返回建设项目列表
                </v-btn>
                <v-btn @click='addnewJghs' class="mb-1 ml-2 mt-1" color="primary">
                    申请预售方案
                </v-btn>
            </div>
        </div>
    </div>
</template>

<script>
import Vue from 'vue'
export default {
    name:"list_xsfalpb",
    data(){
        return{
              headers : [
				{ text: '项目名称', align: 'center', value: 'xmmc' },
                { text: '宗地不动产单元号码', align: 'center', value: 'zddjdydm' },
				{ text: '宗地坐落', align: 'center', value: 'xmzl' },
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
            listDatatwo:[],
            singleExpand:true,
            selected:[],

            ywdy:null,
            xmmc:'',

            jghs:['tdcb','jacb','yycb','yjsf','zxfy','qtfy','pzzzjj','sqbajmdj','sqwqjmdj',
            'sqdjsj','ypysmj','twyxtpqzgj', 'twyxtpqzgjxmmc','twyxtpqzgjdjsj','kgjgwyqk', 
            'zzjgzkyhqk','syjgzkyhqk','bgjgzkyhqk','cwjgzkyhqk','gyjgzkyhqk','ccjgzkyhqk','qtjgzkyhqk'],

            jdck:['sgxkzh','ghxkzh','yjcs','sjdw','sfcpzfjf','zpsjzbl','sgdw','jldw','zl','ssxmqs','yjcs','xcqksm','dqgcxxjd',
            'jzwjbjg','kgrq','kprq','jgrq','jfsj','kcsj'],
            
            jghsjsxm:['hmcsghtj','sfszhjzsd','zhxqdj','zpsjzbl','sjly','xmsflsstxq'],

            jsxm:['kgrq','mqzjqs','jgrq'],
           
        }
    },
    async mounted(){
        await this.getYwdy()
        this.getListDataFn()
    },
    methods:{
        getYwdy(){
            this.$loading.show()
			return new Promise((reslove,reject)=>{
                this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
                    this.$loading.hide()
						this.ywdy = res;
						if (this.ywdy.ywxl.length == 0) {
							this.ywdy.ywxl.push(this.ywdy.ywdy);
						}
						reslove()
				})
			})
		},
        jiagehuishang(item){
            if(item.zd.length>0){
                this.listDatatwo = item.zd
                this.showtable = true
                this.xmmc = item.jsydghxmmc
                this.listDatatwo = this.listDatatwo.filter(val=>{val.uuid = this.$bit.uuid();val.checkselect=false;val.xmmc=this.xmmc; return val});
            }else{
                this.$message.error('该项目下无宗地')
            }
           
        },
        async addnewJghs(){
           
            let data = {}
            data.hd={}
            data.ywbh = '';
            data.ywxh = this.$route.query.ywxh;
            data.hd.ywxlxh =  41141;

         
            let zxharr = []

            //用来关联其他业务的对象
            let jsonpostobj = [{type:"市场监督管理局买卖合同附件",pendingList:[],allZh1List:[],ywbh:''},
				                               {type:"前期物业服务合同附件",ywbh:'',zdxh:""}]
            if(this.expanded.length>0){
                jsonpostobj[1].zdxh =  this.expanded[0].zdxh+''
                this.expanded[0].zh1.forEach(item=>{
                    jsonpostobj[0].allZh1List.push(item.zxh+'')
                        if(item.check==2){
                            jsonpostobj[0].pendingList.push(item.zxh+'')
                            zxharr.push(item)
                        }
                })
                if(zxharr.length>0){
                    this.$loading.show()
                    //拿项目管理的宗地的ywbh
                    let zongdiobj = await this.$api.queryDetailData({ywbh:this.expanded[0].zdywbh})
                    data.jd_gr  =  zongdiobj.jd_gr
                    data.jd_f  =  zongdiobj.jd_f
                    //添加宗地代码验证
                    let msg =  /^[0-9]{12}[A-Z]{2}[0-9]{5}[F]{1}[0]{8}$/
                    if(!msg.test(data.jd_f.zddjdydm)){
                        this.$loading.hide()
                        this.$confirm('您的宗地登记单元代码格式需核实', [{ text: '知道了' ,onPress:()=>{}},]);
                        return false
                    }
                    data.jd_ql  =  zongdiobj.jd_ql
                    data.jd_f.zhlist = []
                    for(let i=0;i<zxharr.length;i++){
                        let zhuangdata =  await this.$api.queryDetailData({ywbh:zxharr[i].ywbh})
                        let zhuangobj = {}
                        zhuangdata.jd_f.zhlist.forEach(item=>{
                            if(item.zhdjdydm == zxharr[i].zhdjdydm){
                                zhuangobj = JSON.parse(JSON.stringify(item))
                            }
                        })
                        let obj1 = await this.$http.post('/adiAllPost/ysfa-jghsjdkc-get',{zxh:zxharr[i].jgshzxh,ywmcxh:21411})
                        let objzhuang1 = {}
                        if(obj1.jsxm.length>0){
                            obj1.jsxm[0].zd.forEach(zd=>{
                                zd.zh1.forEach(zh=>{
                                    if(zh.zhdjdydm==zxharr[i].zhdjdydm){
                                        objzhuang1 = zh
                                    }
                                })
                            })
                            this.jghs.forEach(item=>{
                                zhuangobj[item] = objzhuang1[item]
                            })
                            this.jghsjsxm.forEach(item=>{
                                if(item=='sjly'){
                                    data.hd.sjly = obj1.jsxm[0][item]
                                }else{
                                    data.jd_f[item] = obj1.jsxm[0][item]
                                }
                                
                            })
                        }
                        

                        let obj2 = await this.$http.post('/adiAllPost/ysfa-jghsjdkc-get',{zxh:zxharr[i].jdkczxh,ywmcxh:21511})
                        let objzhuang2 = {}
                        obj2.jsxm[0].zd.forEach(zd=>{
                            zd.zh1.forEach(zh=>{
                                if(zh.zhdjdydm==zxharr[i].zhdjdydm){
                                    objzhuang2 = zh
                                }
                            })
                        })
                        this.jdck.forEach(item=>{
                            zhuangobj[item] = objzhuang2[item]
                        })
                        this.jsxm.forEach(item=>{
                            data.jd_f[item] = obj2.jsxm[0][item]
                        })
                        data.jd_f.zhlist.push(zhuangobj)
                    }
                     this.$loading.show()
                     

                     
                     this.$api.saveData(data).then(async res => {
                            this.ywbh = res;
                         
                            jsonpostobj[0].ywbh = res
                            jsonpostobj[1].ywbh = res
                            //先关联其他业务的文件
                            this.$loading.show();
                            this.$http.post('/file/hand/type',jsonpostobj).then(file=>{
                                this.$bit.router.push('/detailXiaoShou',{ ywbh:  this.ywbh, ywxh: this.$route.query.ywxh });
                            })
                            
                        }).catch(async err => {
                            this.$loading.hide();
                        });
                }else{
                    console.log(this.expanded)
                    this.$message.error('请先选择对应宗地和幢')
                }
            }else{
                this.$message.error('请先选择对应宗地和幢')
            }
        },
        showzhuang(item){
            let index = this.expanded.findIndex(val=>val.uuid===item.uuid);
            let i = this.listDatatwo.indexOf(item)
            this.listDatatwo.forEach(item=>{
                    item.checkselect = false
            })
            this.listDatatwo[i].checkselect = true
            if(index!=-1){
					this.expanded.splice(index,index>-1?1:0);
            }else{
                if(this.singleExpand){
                    this.expanded = [];
                    this.expanded.push(item);
                
                }else{
                    this.expanded.push(item)
                }	
            }
        },
        checkitem(item,index){
            console.log(index)
            let i = this.listDatatwo.indexOf(item)
            if(this.listDatatwo[i].zh1[index].check==2){
                Vue.set(this.listDatatwo[i].zh1[index],"check",1);
            }else{
                Vue.set(this.listDatatwo[i].zh1[index],"check",2);
            }
        },
         getListDataFn(){
                this.$http.post('/adiAllPost/ysfa-lpxx-get',{dwqch:this.grInfo.dwinfo.dwqch}).then(res=>{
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
                        height: 168px;
                        top: 168px;
                        left: 0px;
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
                        top:0px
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

.zhuang-box{
    display: flex;
    padding: 10px;
    flex-wrap: wrap;

}
::v-deep .v-data-table tbody tr.v-data-table__expanded__content{
    box-shadow:none;
}
</style>