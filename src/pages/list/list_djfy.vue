<template>
    <div class='info-box'>
      <div class='info-box-item'>
      <div class='info-title'><span></span>抵押登记费统计</div>
        <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-date 
						    auto-grow 
						      date 
						        
                               label="起始日期"
                               v-model='start'
					        ></bit-date> 
						</v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-date 
						      auto-grow 
						      date 
						       
                               label="终止日期"
                               v-model='end'
					        ></bit-date> 
						</v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							
            
    							<v-btn class="mb-1 ml-2 mt-1" color="primary" @click='exportExcel'>
								<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
								导出
							</v-btn>
    	
						</v-col>
                    </v-row>
      </div>
    </div>
</template>

<script>
export default {
    name:'list_djfy',
    data(){
        return{
            start:null,
            end:null,
        }
    },
    methods:{
        exportExcel(){
           if(this.start <= this.end){
               if(window.location.href.indexOf('localhost')>-1){
                    let hreft = window.baseConfig.baseUrl+'/export/downloadTableFile?parameter=51480&_qssj='+this.start+'&_zzsj='+this.end
                    console.log(hreft)
                    let aLink =  document.createElement('a')
                    aLink.download = '登记费用查询导出表格.xlsx';//新添加的  尝试
                    aLink.href=hreft;
                    document.body.appendChild(aLink)
                    aLink.click() 
                    document.body.removeChild(aLink)
               }else{
                   let hreft = window.location.href.split('#')[0] +'/li/ui'+'/export/downloadTableFile?parameter=51480&_qssj='+this.start+'&_zzsj='+this.end
                   let aLink =  document.createElement('a')
                    aLink.download = '登记费用查询导出表格.xlsx';//新添加的  尝试
                    aLink.href=hreft;
                    document.body.appendChild(aLink)
                    aLink.click() 
                    document.body.removeChild(aLink)
               }
           
           }else{
               this.$message.error('起始日期不能大于终止日期')
           }
          
        }
    }
}
</script>

<style lang="scss" scoped>
  .info-box{
       
        width: 100%;
        
        .info-box-item{
           padding-top:10px;
            width: 100%;
            padding-left: 20px;
            box-sizing: border-box;
            
           .info-title{
                width: 100%;
                height: 24px;
                padding-left:8px;
                span{
                      display: inline-block;
                      width: 6px;
                      
                      height: 13px;
                      background-color: #FFB25A;
                      margin-right: 8px;
                }
            }
        }
       
    }
</style>