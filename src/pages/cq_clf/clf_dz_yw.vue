<template>
	<div ref='content' class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search'  ref='search'>
                <div class="r">
                    <bit-input   class="search-input"  auto-grow  ></bit-input>
                    <v-btn class="mb-1 ml-2 mt-1" color="primary">
                        <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                        搜索
                    </v-btn>
                    <v-btn style='margin-left:5px'  color="primary" @click="searchFndata"><v-icon size="18">mdi-refresh</v-icon>
                        <span style="line-height: 20px;">刷新</span>
				    </v-btn>
                </div>    
            </div>
        </div>
      
        <div ref='scroll'  class='table-div' v-pullLoading:[listLoad]="pullLoadingFn">
            <v-card   class="mb-6 orange lighten-5" v-for="(item,index) in listData" :key="index">
                <v-card-text class="py-0">
                    <v-row  v-if="zt==0">
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="监管主账户" v-model="item.xdzh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="监管银行" v-model="item.dwqc" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="到账金额" v-model="item.xzhbqfs" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="来账卡号" v-model="item.fkfyhkh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="交易流水号" v-model="item.jylsh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="到账时间" v-model="item.jyfqsj" disabled></bit-input>
						</v-col>
                    </v-row>
                    <v-row  v-if="zt==1||zt==2">
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
                        <v-col v-if='zt==1' cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="合同编号" v-model="item.glywbh" disabled></bit-input>
						</v-col>
                        <v-col v-if='zt==1' cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="监管银行" v-model="item.jgyhqc" disabled></bit-input>
						</v-col>
                         <v-col v-if='zt==1' cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="监管金额" v-model="item.jgzjzje" disabled></bit-input>
						</v-col>
                         <v-col v-if='zt==1' cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="入金金额" v-model="item.zzhye" disabled></bit-input>
						</v-col>

                        <v-col v-if='zt==1||zt==2' cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="房屋坐落" v-model="item.zl" disabled></bit-input>
						</v-col>
                         <v-col v-if='zt==2' cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="退款金额" v-model="item.tkje" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="当前步骤" v-model="item.hdmc" disabled></bit-input>
						</v-col>
                    </v-row>
                       
                </v-card-text>
                <v-card-actions class="d-flex justify-space-around">
                    <v-btn @click='xiangqing(item)' v-if='zt==1||zt==2'  style='margin-top:10px;margin-left:10px;'  color="primary" >详情</v-btn>
                    <v-btn v-if="zt==1"   style='margin-top:10px;'   @click="liushui(item)"    color="primary" >银行流水</v-btn>
                    <v-btn v-if="grInfo.dwinfo.dwlb=='有房家庭'&&zt==1"  style='margin-top:10px'  @click='jiesuanshenqing(item)' :disabled="item.hdmc!='签字完成'"  color="primary" >我要结算</v-btn>
                    <v-btn  v-if="zt==0&&grInfo.dwinfo.dwlb=='有房家庭'" @click="applydz(item)" :disabled="item.hdmc=='申请'"  color="primary" >调账</v-btn>
				</v-card-actions>
            </v-card>
        </div>
        <v-bottom-navigation  v-model="zt" @change="searchFndata()" fixed color="blue lighten-1">
            <v-btn>
                <span>待调账</span>
                <v-icon>mdi-clipboard-arrow-right</v-icon>
            </v-btn>
            <v-btn>
                <span>资金监管</span>
                <v-icon>mdi-home-lock</v-icon>
            </v-btn>
            <v-btn >
                <span>退款业务</span>
                <v-icon>mdi-cash-multiple</v-icon>
            </v-btn>
		</v-bottom-navigation>



        <v-dialog v-model="lsShow" persistent max-width="800px" ref="lsDialog">
            <v-card>
            <v-card-title></v-card-title>
            <v-card-text style="padding: 0 10px;">
                <div v-for="(ls,index) in jyzjls" :key="index" style="background-color: #e5f3fe !important;color: #2196f3 !important;font-size: 16px;padding: 10px;margin-bottom: 16px;border-radius: 4px;">
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">交易金额：</v-col>
                    <v-col cols="7" class="text-right">{{ls.jyje}}元</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">交易时间：</v-col>
                    <v-col cols="7" class="text-right">{{ls.jysj}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">交易类型：</v-col>
                    <v-col cols="7" class="text-right">{{ls.jylx}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">银行流水号：</v-col>
                    <v-col cols="7" class="text-right">{{ls.yhlsh}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">实际交易金额：</v-col>
                    <v-col cols="7" class="text-right">{{ls.sjjyje}}</v-col>
                </v-row>
                </div>
            </v-card-text>
            <v-divider></v-divider>
            <v-card-actions style="display: flex;justify-content: center;">
                <v-btn color="red darken-1" large dark @click="lsShow = false" style="min-width: 40%;"> 关 闭 </v-btn>
            </v-card-actions>
            </v-card>
        </v-dialog>

        <v-dialog v-model="jiesuan" max-width="99%">
			<v-card v-if="jiesuan">
				<v-card-title class="headline">
					权证号校验
				</v-card-title>
				<v-card-text >
					<div>
                       <qzhSearch ref='qzhSearch' :showNew='false'  @qzhSearchClicj='searchClick' :date="'2022'" :showbtn='false'  :anniu="'发起结算'"  ></qzhSearch>
                    </div>
				</v-card-text>
				<v-card-actions>
					<!-- v-if="ywxh!=21418&&ywxh!=80039" -->
					<v-spacer></v-spacer>
					<v-btn  class='huituianniu'  color="#f54743" rounded
					@click="jiesuan=false;qzh=''">
						取消
					</v-btn>
                    <v-btn  class='tijiaoanniu'  color="#f54743" rounded
					@click="jiesuanclick">
						确定
					</v-btn>
				</v-card-actions>
			</v-card>
		</v-dialog>
	</div>
</template>

<script>
     import qzhSearch from '@/components/qzhSearch/qzhSearch'
     import {http_no_response} from '@/common/http'
	export default {
        name:'clf_dz_yw',
		components: {
		    qzhSearch
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
			ywbh: "",
			listData: [],
            zt:0,
            pageinfo:{},
            showLIstMore:false,
            listLoadt:false,
            listLoad:false,
            grFlag:'0',
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            jyzjls:[],
            lsShow:false,

            jiaoyaoywbh:'',
            jiesuan:false,
            qzh:'',
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
            }
		},
		async created() {
            if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                this.grFlag = '1'
            }
            this.searchFndata()
		},
        mounted(){
            let height = this.$refs.content.offsetHeight
            this.$refs.scroll.style.height = `${height - 120}px`
        },
	
		methods: {
            searchFndata(){
                this.$loading.show()
                this.listData = 0
                if(this.zt==0){
                    this.pageinfo = {currPageNo : 1,pageSize : 20,}
                    this.wtlistinfo()
                }else{
                    this.pageInfo={
                        currPageNo : 1,
                        pageSize : 20,
                    }
                    this.listInfo()
                }
            },
            listInfo(){
                if(this.zt==1){
                    this.$http.post('/bms/search/pageQueryCQzjjgList',{... this.pageInfo,query:this.query}).then(res=>{
                        this.listData = res.rows
                        this.$loading.hide()
                    })
                }else if(this.zt==2){
                    this.$http.post('/bms/search/pageQueryCQzjjgTKList',{... this.pageInfo,query:this.query}).then(res=>{
                        this.listData = res.rows
                        this.$loading.hide()
                    })
                }
            },
            wtlistinfo(){
                this.$http.post('/clfzjjg/queryDtzList',{...this.pageinfo,tzFlag:'0',grFlag:this.grFlag}).then(res=>{
                    this.listData = res
                    this.$loading.hide()
                })
            },
            async applydz(item){
              this.$router.push({path:"/clf_dz_yw_xq",query:{fkfyhhm:item.fkfyhkh,jylsh:item.jylsh}})
            },
      
            //滚动时列表查询
            pullLoadingFn(){
                if(this.zt==0){
                    return false
                }
                if(this.showLIstMore){
                    this.$message.error('已无更多数据')
					return false
				}
               
                this.$loading.show()
                if(!this.listLoad){
                    this.listLoad= true
                    this.pageInfo.currPageNo =  this.pageInfo.currPageNo + 1
					let url = ''
                    if(this.zt==1){
                        url='/bms/search/pageQueryCQzjjgList'
                    }else{
                        url='/bms/search/pageQueryCQzjjgTKList'
                    }
					this.$http.post(url,{...this.pageInfo}).then(res=>{
						this.$loading.hide()
						this.listLoad= false
						if(res.rows.length<20){
							this.$message.error('已无更多数据')
							this.listData = [...this.listData,...res.rows]
							this.showLIstMore = true
						}
						if(this.pageInfo.currPageNo==1){
							this.listData = res.rows
						}else{
							this.listData = [...this.listData,...res.rows]
						}
					})
                }
            },
            //查看详情
            xiangqing(item){
                this.$router.push({path:'detail_clf_zijin',query:{ywbh:item.ywbh,ywxh:item.hddyxh}})
            },
            //查看流水
            async liushui(item){
                this.$loading.show();
                this.$http.post('/clfzjjg/queryZjjyJymx', { ywbh:item.ywbh}).then(async res => {
                    if (res && res.jymx && res.jymx.length > 0) {
                        this.jyzjls = res.jymx;
                        this.$loading.hide();
                        this.lsShow = true;
                    } else {
                            this.$loading.hide();
                            this.$message.warning('未查到进出账流水信息!')
                    }
                })
            },

            //发起结算
            async jiesuanshenqing(item){
                if(item.jgzjzje != item.zzhye){
                    this.$message.error('入账金额需等于监管金额')
                    return false
                }
                this.jiaoyaoywbh = {}
                if(this.isChongQing){
                    this.jiesuan = true
                    this.jiaoyaoywbh = item
                }else{
                    this.$api.submitData({ hdxh: item.hddyxh, ywbh: item.ywbh, yijian: "同意" }).then(rest=>{
                        this.$loading.hide()
                        this.$message.success("发起结算成功!");
                        this.$bit.router.replace("/index");
                    })
                }
            },
            jiesuanclick(){
                this.$refs.qzhSearch.serach()
            },
            searchClick(string){
                this.qzh = string
                this.jiesuanpost()
            },
             //确认结算
             jiesuanpost(){
                this.$loading.show()
                //校验是否完成过户
                http_no_response.get(`/validate/${this.jiaoyaoywbh.ywbh}/${this.qzh}`).then(res=>{
                    if(res.data.data){
                        this.$api.submitData({ hdxh: this.jiaoyaoywbh.hddyxh, ywbh: this.jiaoyaoywbh.ywbh, yijian: "同意" }).then(rest=>{
                            this.$loading.hide()
                            this.$message.success("发起结算成功!");
                            this.$bit.router.replace("/index");
                        })
                    }else{  
                        this.$loading.hide()
                        this.jiesuan = false
                        this.$confirm(res.data.msg,[{text:'确定',onPress:()=>{}}])
                        this.qzh = ''
                        
                    }
                })
            },
        }
}
</script>

<style lang="scss" scoped>
.yewu-box{
    height: 100%;
    width: 100%;
    overflow: hidden !important;
}
.table-div{
    width: 100%;
	overflow-y: scroll;
    padding-bottom:40px ;
    //height: calc(100% - 120px) !important;
    height :0px;
    padding-left: 10px;
    padding-right: 10px;
    padding-top: 10px;
}
.table-div::-webkit-scrollbar {
  display: none;
}
.search {
    background: white;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
     box-shadow: 0 1px 10px 0px rgb(0 0 0 / 12%), 0 4px 5px 0 rgb(0 0 0 / 14%), 0 1px 10px 0 rgb(0 0 0 / 12%);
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
.button-area{
    height: 60px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 1px 10px 0px rgb(0 0 0 / 12%), 0 4px 5px 0 rgb(0 0 0 / 14%), 0 1px 10px 0 rgb(0 0 0 / 12%);

}
.tijiaoanniu{
	background:#1d87d1 !important;
	border-color: #1d87d1 !important;
	color:#fff;
	border-radius: 3px;
}
.huituianniu{
	background:#f54743 !important;
	border-color: #f54743 !important;
	color:#fff;
	border-radius: 3px;
}
</style>
