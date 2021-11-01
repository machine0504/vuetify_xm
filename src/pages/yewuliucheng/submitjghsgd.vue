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
					 <v-btn
					    v-if="!ShowTiJiao"
						color="blue lighten-4" rounded 
						@click='tijiao'
                        
					>
					   签字/签章
					</v-btn>
					<v-btn   :disabled='!ShowTiJiao'   color="blue lighten-4" rounded @click="tijiao">
						提交
					</v-btn>
			</v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>

<script>
import qianziqianzhang from './qianzhang.js'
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
        qianzhangArray:{
            type:Array,
            default:()=>{
                return []
            }
        },
        
    },
    watch:{
        async dialog(nval){
            if(this.dialog==true){
                this.showdio = true
                this.yjnr = ''
                this.qianzhangArray.forEach(item=>{
                if(item.ywxh==this.$route.query.ywxh){
                        this.qianzhangobj = item
                    }
                })
                let rest = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',
                        {ywbh:this.ywbh,addParentFileNum: this.qianzhangobj.addParentFileNum,
                        keyWord: this.qianzhangobj.keyWord,
                        addUserNum:this.grInfo.zjhm,addUserName:this.grInfo.grqch,addUserPhone:this.grInfo.lxdh})
                if(!rest.isFinish){
                    this.ShowTiJiao = false
                }else{
                     this.ShowTiJiao = true
                }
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
            
            
            validateRules: {
				...validateRules
			},
            showdio:false,
            ShowTiJiao:false,
            grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
            qianzhangobj:{},
        }
    },
    methods:{
        async tijiao(){
            if(!this.$refs.submit_form.validate()){
                this.$message.error('请填写完整内容')
                return false
            }
                this.$loading.show()
                qianziqianzhang(this.ywbh,this.qianzhangobj.addParentFileNum,this.qianzhangobj.keyWord,()=>{
							this.$loading.show()
							this.$api.submitData({hdxh:this.$route.query.ywxh,ywbh:this.ywbh,yijian:this.yjnr}).then(res=>{
                                this.$message.success('审核成功')
								this.showdio = false
                                this.$loading.show()
                                this.$emit('newInfo')
							})
						})
        },
        huitui(){
            //价格会商回退需要一次回退到申请步骤
            if(this.yjnr!=''&&this.yjnr!=null){
                this.$loading.show()
                this.$http.post('/workflow/back',{hdxh:21418,ywbh:this.ywbh,yijian:this.yjnr}).then(res=>{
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