<template>
    <div>
        <v-dialog v-model="showdio" max-width="90%">
            <v-card>
            <v-card-text style='padding-top:20px'>
                <v-form ref="submit_form" >
                    <bit-input
                            auto-grow
                            :rules="validateRules.NOEmpty"
                            label="请输入意见内容"
                            v-model="yjnr"
                        ></bit-input>
                </v-form>
            </v-card-text>
            <v-card-actions>
					<v-spacer></v-spacer>
					<v-btn  color="red lighten-4" rounded
					 @click="huitui">
						回退
					</v-btn>
					<v-btn  color="blue lighten-4" rounded @click="tijiao">
						提交
					</v-btn>
			</v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>

<script>

import validateRules from '@/common/validate-rules'

export default {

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
    },
    watch:{
        dialog(nval){
            if(this.dialog==true){
                this.showdio = true
            }
           
        },
        showdio(){
            if(this.showdio == true){
            
            }else{
                 this.$emit("cancel");
            }
        },
    },
    data(){
        return {
           
            yjnr:'',
         
            xcqksm:"",
            
            dqgcxxjd:'',
            
            validateRules: {
				...validateRules
			},
            imgSrcArr:[],

            showdio:false,

            grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
        }
    },
    
    methods:{
      
       
        async tijiao(){
           
            if(!this.$refs.submit_form.validate()){
                this.$message.error('请填写完整内容')
                return false
            }
           
            this.$loading.show()
           

            //这里
            await this.$api.queryhtpage({ywbh:this.ywbh})
            this.$loading.show()
                this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',
                    {ywbh:this.ywbh,addParentFileNum:['5643'],keyWord:'5643_勘察记录表单位盖章',addUserNum:this.grInfo.zjhm,addUserName:this.grInfo.grqch,addUserPhone:this.grInfo.lxdh})
                    .then(async res=>{
                        this.$loading.show()
                        await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:res.flowId})
                        if(res.isFinish){
                            this.$loading.show()
                            	await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.ywbh,},{bitload:false})
                            this.$loading.show()
                            this.$api.submitData({hdxh:21519,ywbh:this.ywbh,yijian:this.yjnr}).then(res=>{
                                this.$loading.hide()
                                this.$message.success('审核成功')
                                this.showdio = false
                                this.$emit('newInfo')
                            })
                        }else{
                            this.$router.push({path:'/qianziiframe',query:{ywbh:this.ywbh}})
                        }
                    })
                
                
            
        },
        huitui(){
            if(this.yjnr!=''&&this.yjnr!=null){
                     this.$http.post('/workflow/back',{hdxh:21519,ywbh:this.ywbh,yijian:this.yjnr}).then(res=>{
                         this.$loading.show()
                         this.showdio = false
                         setTimeout(() => { 
                                 this.$emit('newInfo')
                         }, 500);
                         this.$message.success('回退成功')
                     })
            }else{
                this.$message.error('意见内容不能为空')
            }
        },

      
    }
}
</script>

<style lang="scss" scoped>
  .info-file{
                padding: 12px;
                height: 126px;
                box-sizing: border-box;
                position: relative;
                display: flex;
                .img-show{
                    width: 102px;
                    height: 102px;
                    margin-right: 10px;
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
</style>