<template>
    <div class='page_list' ref="resultRef">
        <div class='flex-box' ref="searchRefH">
            <div class='top-box' v-if='!showtable'></div>
            <!-- 搜索区域 - 新增业务类型下拉框 -->
            <div class='search' v-if='!showtable' ref='search'>
                <div class="r">
                    <!-- <v-select
                        v-model="selectedBusinessType"
                        :items="businessTypes"
                        item-text="sjywmc"
                        item-value="ywdyxh"
                        placeholder="选择业务类型"
                        class="business-select"
                    ></v-select> -->
                    <bit-input  
                        class="search-input"  
                        auto-grow  
                        required
                        v-model="searchKeyword"
                        placeholder="请输入坐落"
                    ></bit-input>
                    <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="handleSearch">
                        <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                        搜索
                    </v-btn>
                </div>    
            </div>
            
            
            <!-- 表格区域 -->
            <div class='table-box' >
                <v-data-table
					class="bit-table"
					:headers="headers"
					:items="listData"
					item-key="uuid"
					:mobile-breakpoint="959"
                    :height="tableheight-1"
					hide-default-footer
					fixed-header
					disable-pagination
					disable-filtering
					disable-sort
					:expanded.sync="expanded"
					:single-select="false"
					v-model="selected"
                    v-tablePullLoading:[listLoad]="pullLoadingFn"
				>
                <template v-slot:item.zddjdydm="{ item }">
                   <span>{{item.zddjdydm.substring(0,19)}}</span>
                </template>
                <template v-slot:item.select="{item}">
                    <template >
                        <v-btn  class="mb-1 ml-2 mt-1 " color="primary" @click='apply(item)'>
                            发起补录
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
            
            <!-- 底部按钮区域 -->
            <div class='bottom-button' v-if='showtable'>
                 <v-btn @click='showtable=false' class="mb-1 ml-2 mt-1" color="primary">
                    <v-icon  size="14" style="margin-right:5px;margin-top:2px;width:10px">mdi-arrow-left</v-icon>返回建设项目列表
                </v-btn>
                <v-btn @click='addnewJghs' class="mb-1 ml-2 mt-1" color="primary">
                    申请进度勘察
                </v-btn>
            </div>
        </div>
        <v-dialog v-model="showdialog" max-width="99%">
            <v-form ref="form_zjjg" lazy-validation>
			<v-card >
				<v-card-title class="headline">
					请选择补录业务类型
				</v-card-title>
				<v-card-text >
					<v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select
                                label="选择业务类型" 
                                :noDefault='true'
                                v-model="selectedBusinessType"
                                :items="businessTypes"
                                itemText="sjywmc"
                                itemValue="ywdyxh"
                                class="business-select"
                                @change="changeywdy"
                            ></bit-select>
                      
                        </v-col> 
                         <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select
                                label="选择业务类型" 
                                :noDefault='true'
                                v-model="ywdyxl"
                                :items="ywxlitem"
                                itemText="hdmc"
                                itemValue="ywdyxh"
                                class="business-select"
                               
                            ></bit-select>
                        </v-col>
                     
                    </v-row>
				</v-card-text>
				<v-card-actions>
					<!-- v-if="ywxh!=21418&&ywxh!=80039" -->
					<v-spacer></v-spacer>
					<v-btn  class='huituianniu'  color="#f54743" rounded
					@click="showdialog=false">
						取消
					</v-btn>
                    <v-btn    rounded
					@click="createbl"  class='tijiaoanniu'>
						确定
					</v-btn>
				</v-card-actions>
			</v-card>
            </v-form >
		</v-dialog>
    </div>
</template>

<script>
import Vue from 'vue'
export default {
    name:"list_jghs_with_business_type",
    data(){
        return{
            // 表头数据
            headers : [
				{ text: '业务编号', align: 'center', value: 'ywbh' },
                { text: '坐落', align: 'center', value: 'zl' },
			
				{ text: '幢操作', align: 'center nowrap', value: 'select', width: '25%', }
			],
            expanded:[],
         
            showtable:false,
            active:[],
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            tablePageData: {
				pageNum: 1, //当前页
				pageSize: 30, //每页显示多少
				
			},
            listData:[],
            singleExpand:true,
            selected:[],

            ywdy:null,
            xmmc:'',
            
            // 新增业务类型相关数据
            businessTypes: [
            
            ],
            selectedBusinessType:null, // 默认选中全部业务
            searchKeyword: '', // 搜索关键词
            showdialog:false,
            selectItem:null,
            listLoad:false,
            tableheight:0,
            ywxlitem:[],
            ywdyxl:null,
        }
    },
    async mounted(){
        let searchRefH = this.$refs.searchRef?this.$refs.searchRef.offsetHeight:0
        let resultRefH = this.$refs.resultRef.offsetHeight;
        this.tableheight = resultRefH - searchRefH -100
        this.getywdy()
    },
    methods:{
        // 搜索处理方法
        handleSearch() {
            // 重置页码
            this.tablePageData.pageNum = 1;
            // 重新获取数据
            this.getListDataFn();
        },
        getListDataFn(){
            if(this.searchKeyword == ''){
                this.$message.error('请先输入坐落!')
                return false
            }
            this.$http.post('/v2/business/queryBlywHouseList',{zl:this.searchKeyword,...this.tablePageData}).then(res=>{
                this.listData = res
            })
        },
        apply(item){
            this.selectItem = item
            this.showdialog = true
        },
        async pullLoadingFn(){
			if(!this.listLoad){
				this.listLoad = true
                this.tablePageData.pageNum = this.tablePageData.pageNum + 1
                this.$http.post('/v2/business/queryBlywHouseList',{zl:this.searchKeyword,...this.tablePageData}).then(res=>{
                    this.listLoad =  false
                    this.listData = [...this.listData,...res]
                })
			}	
		},
        createbl(){
            if(this.selectedBusinessType == null){
                this.$message.error('请先选择补录业务类型!')
                return false
            }
            if(this.ywdyxl == null){
                this.$message.error('请先选择补录业务细类!')
                return false
            }
            this.$bit.router.replace('/detail_bl',{hxh:this.selectItem.hxh,ywxh:this.selectedBusinessType,ywxl:this.ywdyxl})
        },
    
        // 获取列表数据 - 新增搜索参数
        getywdy(){
            this.$http.post('/adiAllPost/yth-blyw-ywlb',{ywdyxh:'83310'}).then(res=>{
                this.businessTypes = res.list
            })
        },
        changeywdy(){
            this.$api.getYwdy({ ywmcxh:this.selectedBusinessType }).then(res=>{
                this.ywxlitem = res.ywxl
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
.huituianniu{
	background:#f54743 !important;
	border-color: #f54743 !important;
	color:#fff;
	border-radius: 3px;
}
.tijiaoanniu{
	background:#1d87d1 !important;
	border-color: #1d87d1 !important;
	color:#fff;
	border-radius: 3px;
}
</style>