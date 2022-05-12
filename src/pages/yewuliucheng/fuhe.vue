<template>
    <div>
        <v-dialog v-model="showdio" max-width="90%">
            <v-card>
            <v-card-text style='padding-top:20px'>
                <v-form ref="submit_form" >
                    <bit-input auto-grow :rules="validateRules.NOEmpty" label="请输入意见内容" v-model="yjnr"></bit-input>
                    <bit-input   auto-grow :rules="validateRules.NOEmpty"  label="产权来源" v-model='ycDataInfo.fh_cqly'></bit-input>
                    <bit-input   auto-grow :rules="validateRules.NOEmpty"  label="首次购房性质" v-model='ycDataInfo.fh_scgfxz'></bit-input>
                    <bit-select  auto-grow :rules="validateRules.NOEmpty"  :noDefault='true' :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"   label="是否抵押" v-model='ycDataInfo.fh_ywdy'></bit-select>
                    <bit-select  auto-grow :rules="validateRules.NOEmpty"  :noDefault='true' :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"   label="是否查封" v-model='ycDataInfo.fh_ywcf'></bit-select>
                    <bit-select  auto-grow :rules="validateRules.NOEmpty"  :noDefault='true' :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"   label="经济适用房是否超标" v-model='ycDataInfo.fh_sfcb'></bit-select>
                    <bit-input   auto-grow :rules="validateRules.NOEmpty"  label="房屋坐落" v-model='ycDataInfo.fh_zl'></bit-input>
                    <bit-input   auto-grow :rules="validateRules.NOEmpty"  label="房屋建筑面积" v-model='ycDataInfo.fh_mj'></bit-input>
                    <bit-input   auto-grow :rules="validateRules.NOEmpty"  label="房屋规划用途" v-model='ycDataInfo.fh_ghyt'></bit-input>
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
                let res = await this.$http.get(`v2/business/get/pre/store?ywbh=${this.ywbh}&sm=房源复核`)
                this.ycDataArr = res
                this.ycDataArr.forEach(obj=>{
                    for(let key in this.ycDataInfo){
                        if(obj.name==key){
                            this.ycDataInfo[key]  = obj.data
                        }
                    }
                })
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
            twyxtpqzgj:'',
            twyxtpqzgjdjsj:'',
            twyxtpqzgjxmmc:"",
            kgjgwyqk:'',
            sqbajmdj:"",
            sqwqjmdj :"",
            sqdjsj :'',
            ypysmj:'',
            sjly:'',
            dataObj:{zl:'',},
            validateRules: {
				...validateRules
			},
            showdio:false,
            ycDataArr:[],
            ycDataInfo:{
                fh_cqly:'',
                fh_scgfxz:'',
                fh_ywdy:'',
                fh_ywcf:'',
                fh_sfcb:'',
                fh_zl:'',
                fh_mj:'',
                fh_ghyt:'',
            },
            
        }
    },
    methods:{
        async tijiao(){
            if(!this.$refs.submit_form.validate()){
                this.$message.error('请填写完整内容')
                return false
            }
            this.ycDataArr.forEach(obj=>{
                for(let key in this.ycDataInfo){
                    if(obj.name==key){
                        obj.data = this.ycDataInfo[key]
                    }
                }
            })
            await this.$http.post('/v2/business/save/pre/store',[...this.ycDataArr])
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