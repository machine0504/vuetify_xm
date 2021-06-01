<template>
    <div class='moneyTest'>
        <v-dialog v-model="isShow" scrollable max-width="90%">
            <v-card>
                <div class='title-money'>支付额度查询</div>
                <v-card-text style="height: 300px;">
                    <v-row justify="center">
                        <v-col class="pa-0 px-2" cols="10" >
			                <bit-select required label="支付银行" v-model="bank" :items="bankArr"  item-text="name" item-value="name" >

                            </bit-select>
                        </v-col>
                        
                    </v-row>
                    <v-row justify="center" v-if='false'>
                        <v-col class="pa-0 px-2" cols="10" >
			                <bit-select required label="所属地区"  v-model="bank" :items="bankArr"  item-text="name" item-value="name" >
                            </bit-select>
                        </v-col>
                    </v-row>
                    <v-row justify="center" >
                        <v-col class="pa-0 px-2" cols="10" >
			                <bit-input class="search-input" :disabled='true' v-model="bankobj.maxMoneyDay" required auto-grow label="日支付金额上限" placeholder="请先选择所属银行"></bit-input>
                        </v-col>
                    </v-row>
                     <v-row justify="center" >
                        <v-col class="pa-0 px-2" cols="10" >
			                <bit-input class="search-input" :disabled='true' v-model="bankobj.maxMoneyOnce" required auto-grow label="单次支付金额上限" placeholder="请先选择所属银行"></bit-input>
                        </v-col>
                    </v-row>
                    <div class='button'>
                         <v-btn large   class="search-btn mb-1 ml-2 mt-1"  @click='cancelTest' >取消</v-btn>
                         <v-btn large   class="search-btn mb-1 ml-2 mt-1"  color="primary" style='margin-right:5px' @click='cancelTest'>确定</v-btn>
                    </div>
                </v-card-text>
            </v-card>
        </v-dialog>
    </div>
</template>

<script>
export default {
    name:'moneytest',
    props:{
        //弹出框显示与否传值
        showMoneyBox:{
            type:Boolean,
            default(){
                return false
            }
        },

        //地区传值
        AreaCode:{
            type:Array,
            default(){
                return []
            }
        }
    },
    watch:{
        showMoneyBox:function(){
          this.isShow = this.showMoneyBox  
        },
        isShow:function(){
            this.$emit('showbox',this.isShow)
        },
        bank:function(){
            this.bankArr.forEach(item=>{
             if(item.name == this.bank) {
              this.bankobj = item
             }
          })
        },
        
    },
   
    methods:{
        //取消验证金额
        cancelTest(){
           this.isShow = false
           
        },

        //金额验证方法
        moneyTest(){
          let bankobj = {}
          let that = this
          
          //验证输入数字是否为大于的正整数
          let  isNum =!this.isNumber(this.money)
          if(isNum||(this.money==0)){
              this.$confirm('请输入正确的金额', [
                  {
                    text: "确定",
                    onPress: () => {
                    },
                  },
                ]);
              return false
          }

          //查询出对应银行的值
          this.bankArr.forEach(item=>{
             if(item.name == this.bank) {
              bankobj = item
             }
          })

          if(bankobj.maxMoneyOnce == '待定'||bankobj.maxMoneyOnce=='不支持'){
              this.$confirm('该银行暂不支持或金额上限暂不确定', [
                  {
                    text: "确定",
                    onPress: () => {
                        //验证数值之后传出方法
                        that.$emit('moneyTest',false)
                    },
                  },
                ])
                return false
          }

          if(bankobj.maxMoneyOnce>=this.money){
               this.$confirm('金额验证通过', [
                  {
                    text: "确定",
                    onPress: () => {
                        //验证数值之后传出方法
                        that.$emit('moneyTest',true)
                    },
                  },
                ]);
          }else{
              let txt = bankobj.name+'单次转出上限不足,单次转账上线为:'+bankobj.maxMoneyOnce+',单日转账上限为:'+bankobj.maxMoneyDay
              this.$confirm(txt, [
                  {
                    text: "确定",
                    onPress: () => {
                        //验证数值之后传出方法
                       that.$emit('moneyTest',false)
                    },
                  },
                ]);
          }
        },

        //验证是否为正整数
        isNumber(s){
            var re = /^[0-9]+$/ 
            return re.test(s)
        }
    },
    data(){
        return {
            isShow:false,
            bank:'中国工商银行',
            bankobj:{
                 name:'中国工商银行',
                maxMoneyOnce:50000,
                maxMoneyDay:50000,
            },
            money:0,
            bankArr:[{
                name:'中国工商银行',
                maxMoneyOnce:50000,
                maxMoneyDay:50000,
            },
            {
                name:'中国农业银行',
                maxMoneyOnce:50000,
                maxMoneyDay:100000,
            },{
                name:'中国银行',
                maxMoneyOnce:5000,
                maxMoneyDay:5000,
            },{
                name:'中国建设银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'交通银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'邮储银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'招商银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'光大银行',
                maxMoneyOnce:'待定',
                maxMoneyDay:'待定',
            },
            {
                name:'中信银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'华夏银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'浦发银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
           
            {
                name:'民生银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,

            },
            {
                name:'兴业银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
             {
                name:'上海银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'平安银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'浙商银行网银',
                maxMoneyOnce:1000,
                maxMoneyDay:1000,
            },
             {
                name:'渤海银行',
                maxMoneyOnce:100000,
                maxMoneyDay:100000,
            },
             {
                name:'江苏银行',
                 maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'南京银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
             {
                name:'长江商业银行',
                 maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
             {
                name:'盐城农商银行',
                 maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
             {
                name:'常熟农村商业银行',
                maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
             {
                name:'昆山农村商业银行',
                 maxMoneyOnce:200000,
                maxMoneyDay:200000,
            },
            {
                name:'新韩银行',
                maxMoneyOnce:'不支持',
                maxMoneyDay:'不支持',
            },],
            
        }
    }
}
</script>

<style lang='scss' scoped>
  .moneyTest{

  }
 .money-box{
     width: 100%;
     height: 300px;
     background: white;
     overflow-x: hidden;}
.title-money{
    width:100%;
    height: 50px;
    line-height: 30px;
    font-size: 20px;
    text-align: center;
    padding: 10px 0;
    box-sizing: border-box;
}
.button{
    display: flex;
    justify-content: center;
    align-items: center;
    padding-top:10px ;
}
</style>