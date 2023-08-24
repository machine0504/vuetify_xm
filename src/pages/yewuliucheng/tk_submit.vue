<template>
    <div>
        <v-dialog v-model="showdio" max-width="90%">
            <v-card>
            <v-card-text v-if='modulesData&&modulesData.hd&&modulesData.hd.cancelTheContract' style='padding-top:20px'>
                <v-form ref="submit_form" >
                    <v-textarea rows="1" auto-grow  :rules="validateRules.NOEmpty" label="请输入意见内容" v-model="yjnr"></v-textarea>
                    <!-- <v-textarea rows="1" auto-grow  v-if="versionType.indexOf('盐城')>=0" label="保证子账号" v-model='modulesData.hd.cancelTheContract.bzzzh'  disabled></v-textarea>
                    <v-textarea rows="1" auto-grow  v-if="versionType.indexOf('盐城')>=0" :rules="validateRules.NOEmpty" label="保证子账号退款金额" v-model='modulesData.hd.cancelTheContract.bzzhtkje'  ></v-textarea> -->
                    <v-textarea rows="1" auto-grow  label="监管主账号" v-model='modulesData.hd.cancelTheContract.jgzzh'   disabled></v-textarea>
                    <!-- <v-textarea rows="1" auto-grow v-if="versionType.indexOf('北海')<0&&versionType.indexOf('济源')<0" :rules="validateRules.moneyRules" label="监管主账号退款金额" v-model='modulesData.hd.cancelTheContract.jgzhtkje'   ></v-textarea> -->
                </v-form>
            </v-card-text>
            <v-card-actions>
					<v-spacer></v-spacer>
					<v-btn  class='huituianniu' rounded
					 @click="huitui">
						回退
					</v-btn>
					<v-btn style='margin-left:30px'  class='tijiaoanniu' rounded @click="tijiao">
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
    name:'tk_submit',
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
        async dialog(nval){
            if(this.dialog==true){
                this.modulesData = {}
                this.modulesData = await   this.$api.queryDetailData({ ywbh: this.ywbh })
                this.showdio = this.dialog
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
           
            yjnr:'',
            sjly:'',
     
            validateRules: {
				...validateRules
			},
            showdio:false,
            modulesData:{},

            versionType: window.baseConfig.versionType,
            
            
        }
    },
    methods:{
        async tijiao(){
            if(!this.$refs.submit_form.validate()){
                this.$message.error('请将金额填写正确!')
                return false
            }
            this.$loading.show()
            await  this.$api.saveData(this.modulesData)
            this.$loading.show()
            this.$api.submitData({hdxh:this.$route.query.ywxh,ywbh:this.ywbh,yijian:this.yjnr}).then(res=>{
                this.$loading.hide()
                this.$message.success('审核成功')
                this.showdio = false
                this.$emit('newInfo')
            })
           
        },
        huitui(){
            if(this.yjnr!=''&&this.yjnr!=null){
                this.$loading.show()
                this.$http.post('/workflow/back',{hdxh:this.$route.query.ywxh,ywbh:this.ywbh,yijian:this.yjnr}).then(res=>{
                    this.$loading.hide()
                    this.$emit('newInfo')
                    this.$message.success('回退成功')
                    this.showdio = false
                })
            }else{
                this.$message.error('意见内容不能为空')
            }
        },
    }
}

</script>

<style lang="scss" scoped>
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