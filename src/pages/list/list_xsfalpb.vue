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
    name:'list_xsfalpb',
    data(){
        return {
            showSelect: true,
            selected: [],
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            headers : [
				{ text: '项目名称', align: 'center', value: 'jsydghxmmc' },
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
             
            jghs:['tdcb','jacb','yycb','yjsf','zxfy','qtfy','zzmj','pzzzjj','sqbajmdj','sqwqjmdj','sqdjsj','ypysmj','kgjgwyqk','twyxtpqzgj','twyxtpqzgjxmmc','twyxtpqzgjdjsj',],

            jdck:['ssxmqs','yjcs','xcqksm','dqgcxxjd','kcsj','sgxkzh','ghxkzh','sjdw','sgdw','jldw','zzmj','zzts','symj','bgmj','cwmj','qtmj'],

            jsxm:['kgrq','xmzqs','mqzjqs','jgrq','crhtydkgrq','crhtydjgrq']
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
                this.$http.post('/adiAllPost/ysfa-lpxx-get',{dwqch:this.grInfo.dwinfo.dwqch}).then(res=>{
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
                let queryywbh = ''
                let zlist = [];
                   
                    this.listData.forEach(item=>{
                       if(item.zd.length>0){
                            if(item.zd[0].checkselect ==true){
                                queryywbh = item.ywbh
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

                    

                   let queryobj = await this.$api.queryDetailData({ywbh:queryywbh})
                    data.jd_gr  =  queryobj.jd_gr
                    data.jd_f  =  queryobj.jd_f
                    data.jd_ql  =  queryobj.jd_ql
                    for(let i=0;i<zlist.length;i++){
                        let obj1 = await this.$http.post('/adiAllPost/ysfa-jghsjdkc-get',{zxh:zlist[i].jgshzxh,ywmcxh:21419})
                        let obj2 = await this.$http.post('/adiAllPost/ysfa-jghsjdkc-get',{zxh:zlist[i].jdkczxh,ywmcxh:21519})
                        this.jghs.forEach(item=>{
                            zlist[i][item] = obj1.jsxm[0].zd[0].zh1[0][item]
                        })
                        this.jdck.forEach(item=>{
                             zlist[i][item] = obj2.jsxm[0].zd[0].zh1[0][item]
                        })
                        this.jsxm.forEach(item=>{
                          
                            data.jd_f[item] = obj2.jsxm[0][item]
                        })

                    }
                   
                    
                    data.jd_f.zhlist = []
                    data.jd_f.zhlist = zlist;
                    delete data.jd_f.zh1
                    data.zjr = [];
                    
                   
                    this.$loading.show();
                    this.$api.saveData(data).then(async res => {
                            this.ywbh = res;
                            this.$loading.show();
                            this.$bit.router.push('/detailXiaoShou', { ywbh: res, ywxh: this.ywxh });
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

