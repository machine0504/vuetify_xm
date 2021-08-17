<template>
    <div class='page-list' v-if='!isLoad'>
         <template>
			<div ref="resultDiv" class="result-div" v-pullLoading:[listLoad]="pullLoadingFn">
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
					:expanded.sync="expanded"
					:single-select="false"
					v-model="selected"
				>
                    <template v-slot:item.select="{ item }">
						<template >
							<v-btn v-if='item.zd.length>0' class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="switchExpandFn(item)">
                                幢表
                                <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
                            </v-btn>
						</template>
					</template>

                    <template v-slot:expanded-item="{ headers,item }">
                        <td :colspan="headers.length">
                           <div class='zhuang-box' v-if='item.zd.length>0'>
                               <v-btn v-for="(i,index) in item.zd[0].zh1" :key="index+'ceshi'" class="mb-1 ml-2 mt-1 bit-table-2-btn" @click='checkitem(item,index)' color="primary">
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
		</template>
        
           <div class='xmgl-btn'>
               <v-btn class="mb-1 mx-1 mt-1 font-size-16" large color="primary" @click='saveCreatYwFn'>
					申请
				</v-btn>
           </div>
       
    </div>
   
</template>

<script>
import Vue from 'vue'
export default {
    components:{},
    name:'detail_jghs',
    data(){
        return {
            showSelect: true,
            selected: [],
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            headers : [
				{ text: '项目名称', align: 'center', value: 'xmmc' },
				{ text: '项目坐落', align: 'center', value: 'xmzl' },
				{ text: '选择对应幢', align: 'center nowrap', value: 'select' }
			],
            listData:[],
            tablePageData: {
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
            isLoad:true,
            ywdy:null,
            ywxh:'',
            listLoad:false,

            btnType:{},

            jdrData:[],
            kaifaqiye:{},

            expanded:[],
            singleExpand:true,
        }
    },
    mounted(){
        this.ywxh = this.$route.query.ywxh
        this.getYwdyFn(()=>{
             this.init()
        })
       
    },
    methods:{
        	async init(){
                this.$loading.show();
                this.isLoad = true;
                let size = Math.ceil(window.innerHeight / 50) + 2;
                this.tablePageData.pageSize = size > 5 ? size : 5;
                this.getListDataFn();
		    },
            getYwdyFn(callback) {
			 this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
				this.ywdy = res;
				if (this.ywdy.ywxl.length == 0) {
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
				if (callback) {
					callback();
				}
			});
		    }, 
            checkitem(item,index){
            let i = this.listData.indexOf(item)
            if(this.listData[i].zd[0].zh1[index].check==2){
                Vue.set(this.listData[i].zd[0].zh1[index],"check",1);
            }else{
                Vue.set(this.listData[i].zd[0].zh1[index],"check",2);
            }
            },
            getListDataFn(btnFn){
                this.$http.post('/adiAllPost/jghs-ldxx-get',{dwqch:this.grInfo.dwinfo.dwqch,sjywmc:'项目管理',ywmcxh:'21315'}).then(res=>{
                    if(this.tablePageData.currPageNo==1){
                        this.listData = res.jsxm.filter(val=>{val.uuid = this.$bit.uuid();val.select=false; return val});
                    }else{
                        this.listData = [...this.listData,...res.jsxm.filter(val=>{val.uuid = this.$bit.uuid();val.select=false; return val})];
                    }
                    this.listLoad = false;
                    this.isLoad = false
                    this.$loading.hide()
                    if(btnFn){
                        btnFn()
                    }
                })
               // let getListData = getListData={grqch:this.grInfo.dwinfo.dwqch ,ywxh: this.ywxh,...this.tablePageData,...{dqdwlb:this.grInfo.dwinfo.dwlb,llywmc:this.ywdy.hddy.llywmc}}
                // this.$http.post('/getZhListByLoginUser', getListData,{bitload:false}).then(async res=>{
                //     if(this.tablePageData.currPageNo==1){
                //         this.listData = res.zhList.filter(val=>{val.uuid = this.$bit.uuid();val.select=false; return val});
                //     }else{
                //         this.listData = [...this.listData,...res.zhList.filter(val=>{val.uuid = this.$bit.uuid();val.select=false; return val})];
                //     }
                //     this.listLoad = false;
                //     this.isLoad = false
                //     this.$loading.hide()
                //     if(btnFn){
                //         btnFn()
                //     }
                // })
                
		    },

            async pullLoadingFn(){
                if(!this.listLoad){
                    this.$loading.show()
                    this.listLoad = true
                    this.tablePageData.currPageNo++;
                    this.getListDataFn();
                }
				
		    },

            async switchExpandFn(item){
			let index = this.expanded.findIndex(val=>val.uuid===item.uuid);
            let checkindex = this.listData.indexOf(item)
            this.listData.forEach(item=>{
                if(item.zd.length>0){
                    item.zd[0].checkselect = false
                }
                
            })
            this.listData[checkindex].zd[0].checkselect = true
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
				await this.$loading.hide();
			
			
		},

            async saveCreatYwFn() {
			
                this.$loading.show();
                
                //组装数据
                let data = {};
                data.ywbh = '';
                data.ywxh = this.ywxh;
                //活动
                data.hd = {};
                data.hd.ywxlxh = this.ywdy.ywdy.ywdyxh; //业务序号细类

                //将登人 
                data.jd_gr = [];
                    let kfqyInfo = {}
                    await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
                        kfqyInfo = {...res}
                        kfqyInfo.fddbr.grxh = null;
                        kfqyInfo.fddbr.dwxh = null;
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
                    data.jd_gr.push(kfqyInfo)
                    
                    //将登权利
                    this.jdrData = []
                    if(this.jdrData.length == 0){
                        await this.$http.get("/v1/user/getSession").then(res => {
                                console.log("res");
                                console.log(res);
                                let aaa = {};
                                if(res.dwinfo){
                                    aaa.grlb = "出让方";
                                    aaa.grqch = res.dwinfo.dwqch;
                                    aaa.zjhm = res.dwinfo.zjhm;
                                    aaa.zjlb = res.dwinfo.zjlb;
                                    aaa.lxdh = res.dwinfo.lxdh;
                                    aaa.wxno = res.userinfo.wxno;
                                }else{
                                    aaa.grlb = "出让方";
                                    aaa.grqch = res.userinfo.grqch;
                                    aaa.zjhm = res.userinfo.zjhm;
                                    aaa.zjlb = res.userinfo.zjlb;
                                    aaa.lxdh = res.userinfo.lxdh;
                                    aaa.wxno = res.userinfo.wxno;
                                }
                                this.jdrData.push(aaa);
                            })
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
                    let zlist = [];
                   
                    this.listData.forEach(item=>{
                        if(item.zd.length>0){
                            if(item.zd[0].checkselect ==true){
                                data.jd_f = {...item.zd[0]}
                                item.zd[0].zh1.forEach(itemt=>{
                                if(itemt.check==2){
                                    zlist.push(itemt)
                                }
                            })
                            }
                        }
                        
                        
                    })
                    zlist.forEach(item=>{
                        item.hlist = []
                        item.hlist.push({zl:'房屋虚拟坐落',hdjdydm:'999999'})
                    })
                    data.jd_f.zhlist = []
                    data.jd_f.zhlist = zlist;
                    delete data.jd_f.zh1
                    data.zjr = [];
                    
              
                    this.$loading.show();
                    this.$api.saveData(data).then(async res => {
                            this.ywbh = res;
                            this.$loading.show();
                            this.$bit.router.push('/detail_jghs', { ywbh: res, ywxh: this.ywxh });
                        }).catch(async err => {
                            this.$loading.hide();
                        });
			
		    },

            
    }
}
</script>

<style lang="scss" scoped>
::v-deep .v-data-table tbody tr.v-data-table__expanded__content{
    box-shadow:none;
}
.page-list{
	width: 100%;
	height: 100%;
	overflow: hidden;
}
.result-div{
	width: 100%;
	overflow: hidden;
	overflow-y: scroll;
    height: calc(100% - 60px);
}
.xmgl-btn{
    height: 60px;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}
.zhuang-box{
    display: flex;
    padding: 10px;
    flex-wrap: wrap;

}
</style>

