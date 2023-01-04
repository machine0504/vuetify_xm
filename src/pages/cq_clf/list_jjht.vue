<template>
	<div ref='content' class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search'  ref='search'>
                <div class="r">
                    <bit-input  placeholder="请输入业务编号/坐落/卖方姓名/买方姓名查询"  class="search-input"  auto-grow  ></bit-input>
                    <v-btn class="mb-1 ml-2 mt-1" color="primary">
                        <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                        搜索
                    </v-btn>
                    <v-btn style='margin-left:5px'  color="primary" @click="listInfo"><v-icon size="18">mdi-refresh</v-icon>
                        <span style="line-height: 20px;">刷新</span>
				    </v-btn>
                </div>    
            </div>
        </div>
      
        <div ref='scroll'  class='table-div' v-pullLoading:[listLoad]="pullLoadingFn">
            <v-card   class="mb-6 orange lighten-5" v-for="(item,index) in listData" :key="index">
                <v-card-text class="py-0">
                    <v-row v-if="zt==1">
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="经纪机构全称" v-model="item.dwqch" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="房屋坐落" v-model="item.zl" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="权证号" v-model="item.tdsyzh" disabled></bit-input>
						</v-col>
                    </v-row>  

                    <v-row v-if="zt==0">
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="房屋坐落" v-model="item.zl" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="成交价格" v-model="item.cjjg" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="卖方姓名" v-model="item.grqch" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="卖方联系电话" v-model="item.lxdh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="委托机构" v-model="item.wtjg" disabled></bit-input>
						</v-col>
                    </v-row>
                       
                </v-card-text>
                <v-card-actions class="d-flex justify-space-around">
                    <v-btn  v-if="zt==0" @click="applyjjht(item)" :disabled="item.hdmc=='申请'"  color="primary" >经纪合同新建</v-btn>
                    <v-btn  @click='detail(item)'   color="primary" >详情</v-btn>
                    <v-btn v-if="zt==1" @click='deleteyw(item)'   color="primary" >删除</v-btn>
				</v-card-actions>
            </v-card>
        </div>
        <v-bottom-navigation  v-model="zt" @change="searchFndata()" fixed color="blue lighten-1">
            <v-btn>
                <span>房源委托</span>
                <v-icon>mdi-clipboard-arrow-right</v-icon>
            </v-btn>
            <v-btn>
                <span>经纪合同</span>
                <v-icon>mdi-clipboard-check</v-icon>
            </v-btn>
		</v-bottom-navigation>
	</div>
</template>

<script>

	export default {
        name:'list_clf_zjwt',
		components: {
		    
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
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            }
		},
		async created() {
          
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
                    this.pageinfo = {pageNum:0,size:20}
                    this.listInfo()
                }
            },
            listInfo(){
                this.$http.post('/v2/business/query/contract/info/list',{...this.pageinfo}).then(res=>{
                    this.listData = res
                    this.$loading.hide()
                })
            },
            wtlistinfo(){
                this.$http.post('/bms/search/pageQueryCQWeituoList',{...this.pageinfo}).then(res=>{
                    this.listData = res.rows
                    this.$loading.hide()
                })
            },
            detail(item){
                this.$router.push({path:'clf_jjht',query:{ywbh:item.ywbh}})
            },
            async applyjjht(item){
                let ywbh =  await this.$http.post('/v2/business/getYwbh/direct',{ywxh:800190,ywxlxh:800180,optId:this.grInfo.grxh})
                this.$router.push({path:'/clf_jjht_apply',query:{zjhtywbh:ywbh,fywtywbh:item.ywbh}})
            },
            deleteyw(item){
                this.$confirm(`业务编号:${item.ywbh},确认取消此业务?`, [
                    { text: '暂不取消' },
                    {
                        text: '确认取消',
                        onPress: async () => {
                            this.$loading.show();
                            this.$http.get('/v2/business/delete/ywbhs?ywbhs='+item.ywbh).then(async res => {
                                this.$loading.show()
                                this.listInfo()
                            });
                        }
                    }
                ]);
            },
            //滚动时列表查询
            pullLoadingFn(){
				if(this.showLIstMore){
                    this.$message.error('已无更多数据')
					return false
				}
            
                
                    this.$loading.show()
                    if(this.listLoadt){
                        return false
                    }
                    this.listLoadt = true
                    if(this.zt==0){
                        this.pageinfo.currPageNo =  this.pageinfo.currPageNo + 1
                        this.$http.post('/bms/search/pageQueryCQWeituoList',{...this.pageinfo}).then(res=>{
                            this.$loading.hide()
                            this.listLoadt = false
                            if(res.rows.length<20){
                                this.$message.error('已无更多数据')
                                this.listData = [...this.listData,...res.rows]
                                this.showLIstMore = true
                            }
                            if(this.pageinfo.currPageNo==1){
                                this.listData = res.rows
                            }else{
                                this.listData = [...this.listData,...res.rows]
                            }
                        })
                    }else{
                        this.pageinfo.pageNum =  this.pageinfo.pageNum + 1
                        this.$http.post('/v2/business/query/contract/info/list',{...this.pageinfo}).then(res=>{
                            this.$loading.hide()
                            this.listLoadt = false
                            if(res.rows.length<20){
                                this.$message.error('已无更多数据')
                                this.listData = [...this.listData,...res]
                                this.showLIstMore = true
                            }
                            if(this.pageinfo.pageNum==1){
                                this.listData = res
                            }else{
                                this.listData = [...this.listData,...res]
                            }
                        })
                    }
                   
                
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
