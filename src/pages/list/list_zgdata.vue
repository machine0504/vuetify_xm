<template>
	<div class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search'  ref='search'>
                <div class="r">
                    <bit-input  class="search-input"  auto-grow  ></bit-input>
                    <v-btn class="mb-1 ml-2 mt-1" color="primary">
                        <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                        搜索
                    </v-btn>
                    <v-btn @click="add(item)"    class="ml-1 l0" color="primary" >
					    新增
					    <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn>
                </div>    
            </div>
        </div>
        <div  class="result-area" ref="resultRef">
        <v-data-table
            class="bit-table-2"
            :headers="headers"
            :items="listData"
            hide-default-footer
            fixed-header
            disable-pagination
            :height="resultRefH-1"
   
            disable-filtering
            disable-sort
            >
            <template v-slot:item.btns="{item}">
                <span style="width: 0 !important;"></span>
                    <v-btn @click="deletefile(item)"    class="ml-1 l0" color="error" >
					    删除
					</v-btn>
                    <v-btn @click="change(item)"     class="ml-1 l0" color="primary"  >
					    修改
					</v-btn>
				
                <!-- 按业务发起调账 -->
             
            </template>
            <!-- 未获取到或匹配到数据 -->
            <template v-slot:no-data>
                <bit-empty tip=""></bit-empty>
            </template>
            <template v-slot:no-results>
                <bit-empty tip=""></bit-empty>
            </template>
        </v-data-table>
        <v-dialog v-model="addshowdio" max-width="500">
            <v-card>
            <v-card-text style='padding-top:20px'>
                <v-form ref="submit_form" >
                    <bit-input
                            auto-grow
                            label="请输入单位名称"
                            v-model="zgobj.zgmc"
                        ></bit-input>
                        <bit-input
                            auto-grow
                            label="请输入证件号码"
                            v-model="zgobj.zgbm"
                        ></bit-input>
                </v-form>
            </v-card-text>
            <v-card-actions>
					<v-spacer></v-spacer>
					<v-btn   class='huituianniu' rounded
					 @click='showdio=false'>
						取消
					</v-btn>
					<v-btn v-if="isAddOrChange == 'add'" style='margin-left:30px' @click ='addzg'     class='tijiaoanniu' rounded >
						确定
					</v-btn>
                    <v-btn v-if="isAddOrChange == 'change'" style='margin-left:30px' @click ='changezg'     class='tijiaoanniu' rounded >
						修改
					</v-btn>
			</v-card-actions>
            </v-card>
        </v-dialog>
       
        </div>
	
	</div>
</template>

<script>
import { formRules } from '@/common/validate-rules.js';
	export default {
        name:'list_spf_cz',
		components: {
		    
		},
		data(){
            return {
                
			versionType:window.baseConfig.versionType,
            formRules,
			ywbh: "",
			zt: 0,
			listData: [],
	        resultRefH:0,
			headers:[
              
                { text: '单位名称', align: 'center', value: 'zgmc' },
                { text: '证件号码 ', align: 'center', value: 'zgbm' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
            
        
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pageInfo:{
                pageNo : 1,
				pageSize : 20,
            },
            listLoad:false,
            
            addshowdio:false,
            zgobj:{zgmc:'',zgbm:''},
            isAddOrChange:'add'
   
            }
		},
  
		async created() {
		    this.searchFndata()
		},
        async mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${60}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		
		methods: {
            searchFndata(){
                this.searchFn()
            },
            //搜索时点击的方法
            searchDataFn(){
                this.$loading.show()
                this.searchFn()
            },
         
            //初始化
			async searchFn(){
                this.listData = []
                this.$http.post('/zg/getZgList',{}).then(res=>{
                    this.listData =res
                })
			},
            apply(item){
                this.$router.push({path:'/detail_update_ywdy',query:{ywbh :item.dh}})
                
            },
            deletefile(item){
                this.$confirm('是否删除该单位记录!',[
                    {text:'取消',onPress: ()=>{
                        this.$loading.hide()
                    }},
                    {text:'确定',onPress: ()=>{
                        this.$http.post('/zg/deleteZgById',{zgxh:item.zgxh}).then(res=>{
                            this.$message.success('新增成功')
                            this.searchFn()
                        })
                    }}
                ])
            },
            add(){
                this.isAddOrChange = 'add'
                this.addshowdio = true
                this.zgobj = {zgmc:'',zgbm:''}
            },

            addzg(){
                this.$loading.show()
                
                if(this.zgobj.zgmc == ''||this.zgobj.zgmc == null||this.zgobj.zgmc == undefined){
                    this.$message.error('请先填写单位名称')
                    return false
                }
                if(this.zgobj.zgbm == ''||this.zgobj.zgbm == null||this.zgobj.zgbm == undefined){
                    this.$message.error('请先填写证件号码')
                    return false
                }
                this.$http.post('/zg/saveZg',{...this.zgobj}).then(res=>{
                    this.addshowdio = false
                    this.$message.success('新增成功')
                    this.searchFn()
                })
            },
            changezg(){
                if(this.zgobj.zgmc == ''||this.zgobj.zgmc == null||this.zgobj.zgmc == undefined){
                    this.$message.error('请先填写单位名称')
                    return false
                }
                if(this.zgobj.zgbm == ''||this.zgobj.zgbm == null||this.zgobj.zgbm == undefined){
                    this.$message.error('请先填写证件号码')
                    return false
                }
                this.$http.post('/zg/updateZg',{...this.zgobj}).then(res=>{
                    this.addshowdio = false
                    this.$message.success('修改成功')
                    this.searchFn()
                })
            },
            change(item){
                this.zgobj =  JSON.parse( JSON.stringify(item))
                this.isAddOrChange = 'change'
                this.addshowdio = true
                
            },

        
        
		   
		
		
      
		

   
      
    }
}
</script>

<style lang="scss" scoped>
.yewu-box{
    display: flex;
  
    flex-direction:column;
    height: 100%;
    box-sizing: border-box;
}
.table-div{
    width: 100%;
	overflow: hidden;
	overflow-y: scroll;
    padding-bottom:60px ;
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
