<template>
     <v-dialog v-model="lsShow" persistent max-width="800px" ref="lsDialog">
            <v-card>
            <v-card-title></v-card-title>
            
            <v-card-text style="padding: 0 10px;">
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">不动产单元号</v-col>
                    <v-col cols="7" class="text-right">{{data.hdjdydm}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">坐落 ：</v-col>
                    <v-col cols="7" class="text-right">{{data.zl}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">建筑结构：</v-col>
                    <v-col cols="7" class="text-right">{{data.jzjg}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">规划用途 ：</v-col>
                    <v-col cols="7" class="text-right">{{data.ghyt}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">房屋类型：</v-col>
                    <v-col cols="7" class="text-right">{{data.fwlx}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">建筑面积 ：</v-col>
                    <v-col cols="7" class="text-right">{{data.jzmj}}</v-col>
                </v-row>
                <v-row cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">套内建筑面积 ：</v-col>
                    <v-col cols="7" class="text-right">{{data.tnjzmj}}</v-col>
                </v-row>
            </v-card-text>
            <v-divider></v-divider>
            <v-card-actions style="display: flex;justify-content: center;">
                <v-btn color="red darken-1" large dark @click="lsShow = false" style="min-width: 40%;"> 关 闭 </v-btn>
            </v-card-actions>
            </v-card>
        </v-dialog>
</template>

<script>
export default {
    name:'',
    data(){
        return {
            lsShow:false,
        }
    },
     props:{
        dialog:{
			type:Boolean,
			default:()=>{
				return false
			}
		},
        data:{
            type:Object,
            default:()=>{
				return {}
			}
        },
    },
    watch:{
        async dialog(nval){
            if(this.dialog==true){
                this.lsShow = this.dialog
            }
           
        },
        lsShow(){
            if(this.showdio == true){
                 
            }else{
                this.$emit("cancel");
            }
        },
    },
    
}
</script>