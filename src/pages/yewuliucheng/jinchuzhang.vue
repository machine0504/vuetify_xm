<template>
    <div>
       
        <v-dialog v-model="showdio" persistent max-width="800px" ref="lsDialog">
        <v-card>
          <v-card-title></v-card-title>
          <v-card-text style="padding: 0 10px;">
            <div v-for="(ls,index) in jyzjls" :key="index" style="background-color: #e5f3fe !important;color: #2196f3 !important;font-size: 16px;padding: 10px;margin-bottom: 16px;border-radius: 4px;">
              <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                <v-col cols="5" class="text-left">交易金额：</v-col>
                <v-col cols="7" class="text-right">{{ls.xzhbqfs}}元</v-col>
              </v-row>
              <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                <v-col cols="5" class="text-left">交易时间：</v-col>
                <v-col cols="7" class="text-right">{{ls.jyfqsj}}</v-col>
              </v-row>
              <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                <v-col cols="5" class="text-left">交易类型：</v-col>
                <v-col cols="7" class="text-right">{{ls.jylx}}</v-col>
              </v-row>
              <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                <v-col cols="5" class="text-left">交易状态：</v-col>
                <v-col cols="7" class="text-right">{{ls.jyzt}}</v-col>
              </v-row>
              <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                <v-col cols="5" class="text-left">银行流水号：</v-col>
                <v-col cols="7" class="text-right">{{ls.jylsh}}</v-col>
              </v-row>
              <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                <v-col cols="5" class="text-left">资金性质：</v-col>
                <v-col cols="7" class="text-right">{{ls.sfzjlb}}</v-col>
              </v-row>
              <v-row cols="12" align="start" justify="end" no-gutters>
                <v-col cols="5" class="text-left">交易渠道：</v-col>
                <v-col cols="7" class="text-right">{{ls.zjly}}</v-col>
              </v-row>
            </div>
          </v-card-text>
          <v-divider></v-divider>
          <v-card-actions style="display: flex;justify-content: center;">
            <v-btn color="red darken-1" large dark @click="cancelclick" style="min-width: 40%;"> 关 闭 </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </div>
</template>

<script>


export default {
    name:'jinchuzhang',
    props:{
        dialog:{
			type:Boolean,
			default:()=>{
				return false
			}
		},
        ywbh:{
            type:String,
            default:()=>{
				return ''
			}
        },
        jyzjls:{
            type:Array,
            default:()=>{
				return []
			}
        },
    },
    watch:{
        dialog(nval){
            if(this.dialog==true){
                this.showdio = true
            }else{
                 this.showdio = false
            }
           
        },
        showdio(){
            if(this.showdio == false){
                 this.$emit("cancel");
            }
        },

    },
    data(){
        return {
          showdio:false, 
           

        }
    },
    
    methods:{
        cancelclick(){
               this.$emit("cancel");
           }
    }
}
</script>

<style lang="scss" scoped>
  .info-file{
                padding: 12px;
                min-height: 126px;
                box-sizing: border-box;
                position: relative;
                display: flex;
                flex-wrap: wrap;
                .img-show{
                    width: 102px;
                    height: 102px;
                    margin-right: 10px;
                    margin-top: 10px;
                    position: relative;
                    .show-img-item{
                        width: 100%;
                        height: 100%;
                    }
                  
                }
                .input{
            
                    width: 102px;
                    height: 102px;
                    background: none;
                    cursor: pointer;
                    background: url('../../assets/add.png');
                    background-size:100% 100% ;
                    border: 1px dashed #8a8a8a;
                    box-sizing: border-box;
                    border-radius: 10px;
                     margin-top: 10px;
                    input{
                        display: none;
                    }
                    label{
                        display: inline-block;
                        width: 100%;
                        height: 100%;
                        cursor: pointer;
                    }
                }
              
            }
.delete-img{
    position: absolute;
    top:0px;
    right: 0px;
    width: 30px;
    height: 30px;
    cursor: pointer;
}
.loudong-title{
    margin-left: 30px;
    font-size: 18px;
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