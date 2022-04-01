<template>
    <v-form ref="form_search"  >
        <v-row style='padding-left:10px'>
            <div class='rg'>
                <div v-if='showNew'  class='select-one box-shodow-t'>
                    <v-select solo v-model='fangshi'  :items="items" label='查询方式'   ></v-select>
                </div>
                <div v-if="fangshi=='新不动产权证号'" class='input-one box-shodow-t'>
                    <v-text-field disabled :rules="formRules.NOEmpty" v-model='qzStringOne'></v-text-field>
                </div>
                <div v-if="fangshi=='新不动产权证号'" class='text-one'>(</div>
                <div v-if="fangshi=='新不动产权证号'" class='select-two box-shodow-t'>
                     <v-text-field  :rules="formRules.NOEmpty"  v-model='date'></v-text-field>
                </div>
                <div v-if="fangshi=='新不动产权证号'" class='text-one'>)</div>
                <div v-if="fangshi=='新不动产权证号'" class='input-two box-shodow-t'>
                    <v-select label="区县" :rules="formRules.NOEmpty" v-model='diqu' solo :items="dataItem"  ></v-select>
                </div>
                <div v-if="fangshi=='新不动产权证号'" class='text-two'>不动产权第</div>
                <div v-if="fangshi=='新不动产权证号'" class='input-three box-shodow-t'>
                    <v-text-field :rules="formRules.NOEmpty" v-model='qzh'  label='请输入不动产权证号' ></v-text-field>
                </div>
                <div v-if="fangshi=='新不动产权证号'" class='text-three'>号</div>
                
                <div v-if="fangshi!='新不动产权证号'" class='input-four box-shodow-t'>
                    <v-text-field :rules="formRules.NOEmpty" v-model='jiuqzh'  label='请输入旧不动产权证号' ></v-text-field>
                </div>
                <div v-if='showbtn'  class='btn-box'>
                    <v-btn depressed color="primary" class='btn-sousuo' @click='serach'> {{anniu}}</v-btn>
                </div>
            </div>
        </v-row>
    </v-form>
</template>

<script>
import { formRules } from "@/common/validate-rules.js";
export default {
    name:'qzhSearch',
    mounted(){
        
    },
    props:{
        anniu:{
            type:String,
			default:()=>{
				return '选择房源'
			}
        },
        showbtn:{
            type:Boolean,
			default:()=>{
				return true
			}
        },
        date:{
            type:String,
			default:()=>{
				return ''
			}
        },
        showNew:{
            type:Boolean,
			default:()=>{
				return true
			}
        }
    },
    data(){
        return{
            items:['新不动产权证号','旧不动产权证号'],
            qzStringOne:'渝',
            dataItem:['渝中区','江北区','南岸区','九龙坡区','沙坪坝区','大渡口区','北碚区','渝北区','巴南区','两江新区','高新区'],
            diqu:null,
            qzh:null,
            formRules,

            qzhsearchString:'',

            fangshi:'新不动产权证号',

            jiuqzh:"",
        }
    },
    methods:{
        serach(){
            if(!this.$refs.form_search.validate()){
                this.$message.error('请将搜索信息填写完成')
                return false
            }
            if(this.fangshi=='新不动产权证号'){
                this.qzhsearchString = `渝(${this.data})${this.diqu}不动产权第${this.qzh}号`
            }else{
                this.qzhsearchString = this.jiuqzh
            }
           
            this.$emit('qzhSearchClicj',this.qzhsearchString)
        }
    }
}
</script>

<style lang="scss" scoped>
::v-deep .v-text-field{
    padding-top: 0px;
    margin-top: 0px;
}
::v-deep .v-text-field__details{
    display: none !important;
}
::v-deep .v-input__slot{
    margin-bottom: 0px;
    box-shadow:none !important;

}
::v-deep .v-input__slot:before{
    width: 0% !important;
    
}
::v-deep  .v-text-field--solo{
    border-radius:0px !important;
}
::v-deep .v-input{
    border: 1px solid #DCDFE6 ;
   
}
::v-deep .v-icon{
    color:#1592FE !important;
}
::v-deep .v-select__selections{
    margin-left: 0px !important;
}
::v-deep .v-input input {
    text-align: center !important;
 }
::v-deep .v-label--active{
    display: none !important;
}
::v-deep .v-input{
    padding-left: 5px;
    padding-right: 5px;
}
::v-deep .v-input__slot{
    padding: 0px !important;
}

@media screen and (min-width: 960px) {
    .rg {
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-wrap: nowrap;
        margin-bottom: 10px;
      
    }
}
@media screen and (max-width: 959px) {
    .rg {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        flex-wrap: wrap;
        margin-bottom: 10px;
        height: 105px;
    }
  
}
@media screen and (min-width: 601px) {
    .box-shodow-t{
        box-shadow: 0px 3px 1px -2px rgb(0 0 0 / 20%), 0px 2px 2px 0px rgb(0 0 0 / 14%), 0px 1px 5px 0px rgb(0 0 0 / 12%)
    }
    ::v-deep .v-input__control{
        min-height:40px !important;
    }
   .select-one{
        width: 162px;
        height: 42px;
        margin-left: 12px;
        margin-top: 10px;
    }
    .input-one{
        width: 62px;
        height: 42px;
        margin-left: 12px;
        margin-top: 10px;
    }
    .text-one{
        width: 26px;
        height: 42px;
        line-height: 42px;
        text-align: center;
        font-size: 18px;
        color:#333333 ;
        margin-top: 10px;
    }
    .select-two{
        width: 60px;
        height: 42px;
        margin-top: 10px;
        
    }
    .input-two{
        width: 108px;
        height: 42px;
        margin-top: 10px;
    }
    .text-two{
        width:140px;
        height: 42px;
        line-height: 42px;
        text-align: center;
        font-size: 18px;
        color:#333333 ;
        margin-top: 10px;
    }
    .input-three{
        width: 176px;
        height: 42px;
        margin-top: 10px;
    }
    .btn-box{
        width: 112px;
        height: 42px;
        margin-top: 10px;
    }
    .btn-sousuo{
        height: 42px !important;
        width: 112px !important;
    }
    .text-three{
        width:44px;
        height: 42px;
        line-height: 42px;
        margin-top: 10px;
        text-align: center;
        font-size: 18px;
        color:#333333 ;
    }
    .input-four{
        width:360px;
        height: 42px;
        line-height: 42px;
        margin-top: 10px;
        text-align: center;
        font-size: 18px;
        margin-left: 10px;
        margin-right: 10px;
        color:#333333 ;
    }
    
}
@media screen and (max-width:600px) {
    input{
        font-size: 12px;
    }
    ::v-deep .v-input__control{
        min-height:32px !important;
    }
   .select-one{
        width: 105px;
        height: 32px;
        margin-left: 6px;
        margin-top: 5px;
    }
    .input-one{
        width: 40px;
        height: 32px;
        margin-left: 6px;
        margin-top: 5px;
    }
    .text-one{
        width: 18px;
        height: 30px;
        line-height: 32px;
        text-align: center;
        font-size: 14px;
        color:#333333 ;
        margin-top: 5px;
    }
    .select-two{
        width: 55px;
        height: 32px;
        margin-top: 5px;
    }
    .input-two{
        width: 104px;
        height: 32px;
        margin-top: 5px;
    }
    .text-two{
        width:92px;
        height: 32px;
        line-height: 32px;
        text-align: center;
        font-size: 14px;
        color:#333333 ;
        margin-top: 5px;
    }
    .input-three{
        width: 120px;
        height: 32px;
        margin-top: 5px;
    }
    .btn-box{
        width: 80px;
        height: 32px;
        margin-top: 5px;
        font-size: 14px;
    }
    .btn-sousuo{
        height: 32px !important;
        width: 80px !important;
    }
    .text-three{
        width:24px;
        height: 32px;
        line-height: 32px;
        margin-top: 5px;
        text-align: center;
        font-size: 14px;
        color:#333333 ;
    }
    .input-four{
        width:160px;
        height: 32px;
        line-height: 32px;
        margin-top: 5px;
        margin-left: 5px;
         margin-right: 5px;
        text-align: center;
        font-size: 18px;
        color:#333333 ;
    }
    
}
</style>