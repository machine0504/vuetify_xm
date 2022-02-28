<template>
    <div>
        <v-dialog v-model="showdio" max-width="90%">
            <v-card>
            <v-card-text style='padding-top:20px'>
                <v-form ref="submit_form" >
                    <bit-input
                            auto-grow
                           
                            label="请输入意见内容"
                            v-model="yjnr"
                        ></bit-input>
                        <bit-select label="是否达到工程形象进度"  :items="[{dickey:'是',dicvalue:'是'},{dickey:'否',dicvalue:'否'}]" item-text="dickey" item-value="dickey" v-model="dqgcxxjd"></bit-select>
                        <bit-input
                            auto-grow
                            :rules="validateRules.NOEmpty"
                            label="现场情况说明"
                            v-model="xcqksm"
                            :noDefault='true'
                        ></bit-input>
                        <bit-date
                            auto-grow
                            :rules="validateRules.NOEmpty"
                            label="实际勘察日期"
                            v-model="htsxrq"
                            suffix="元"
                            date 
                            :today="false"
                        ></bit-date>
                        <div class='info-file'>
                            <div class='img-show' v-for="(item,index) in imgSrcArr" :key="'img'+index">
                                <img class='delete-img' src='../../assets/delete.png' @click='deleteImg($event,item)' />
                                <img class='show-img-item' v-lazy="compressImg(item, 0)" :large="item.zjlj" :preview="item.fjwjxh" :preview-text="item.wjmc" :src='item.zjlj' />
                            </div>
                            <div class='input' >
                                <label for='shuju'></label>
                                <input  @change="uploadFilejindu($event)" type="file" id="shuju"
                                    accept="image/*" 
                                    />
                            </div>
                           
                        </div>
                         <div class='loudong-title'>楼栋图片(工作人员上传)</div>
                </v-form>
            </v-card-text>
            <v-card-actions>
					<v-spacer></v-spacer>
					<v-btn   class='huituianniu' rounded
					 @click="huitui">
						回退
					</v-btn>
                    <v-btn
					    v-if="!ShowTiJiao"
						class='tijiaoanniu' rounded 
						@click='tijiao(1)'
                        style='margin-left:30px'
                        
					>
					   签字/签章
					</v-btn>
					<v-btn style='margin-left:30px'    :disabled='!ShowTiJiao'   class='tijiaoanniu' rounded @click="tijiao(2)">
						提交
					</v-btn>
					
			</v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>

<script>
import preview from "@/components/preview/vue-photo-preview.js";
import Vue from "vue";
import "@/components/preview/skin.css";
var options = {
  fullscreenEl: false, //关闭全屏按钮
};
Vue.use(preview, options);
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
                 if(this.ywbh!=''){
                     this.refresh()
                }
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

            ShowTiJiao:true,

            htsxrq:null,

        }
    },
    
    methods:{
        
        async refresh() {
            this.$loading.show()
            this.ShowTiJiao = true
            let qianzhangdata = await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh})
            //先判断是否签章签字完成
			if(qianzhangdata.isExist==true&&qianzhangdata.signData&&qianzhangdata.signData.isFinish==true){
				
			}else{
                this.ShowTiJiao = false
			}

            await this.$api.queryDetailData({ywbh:this.ywbh}).then(res=>{
                    this.$loading.hide()
                    res.jd_f.zhlist.forEach(item=>{
                        this.xcqksm = item.xcqksm 
                        this.dqgcxxjd = item.dqgcxxjd 
                    })
                    //文鑫说的 从将登权力取值 2022-01-05 保存还是保存到hd里面
                    try{
                        this.htsxrq = res.jd_ql.dyq[0].htsxrq
                    }catch(e){
                        this.htsxrq = null
                    }
                    
			    })
            this.$api.getZjList({ ywbh: this.ywbh }).then((res) => {
                this.$loading.hide()
                res.total.forEach(item=>{
                    if(item.wjmc=='楼栋图片（工作人员上传）'){
                         this.imgSrcArr = item.uploadList
                    }
                })
               
                this.$forceUpdate();
            });
        },
        compressImg(item, id) {
            if (item.zjlj && id == 0) {
                let a = item.zjlj;
                a = a.split(".jpg")[0];
                return a + "_slt.jpg";
            } else {
                return item.zjlj;
            }
        },
        //删除上传的照片
        deleteImg(e,item){
            e.stopPropagation();
            this.$http.get(`/file/delete?id=${item.wjxh}`).then((res) => {
                 this.refresh()
            });
        },

        //上传现场照片
        uploadFilejindu(e){
            let file = e.target.files;
            file.forEach(file=>{
                let reader = new FileReader();
                reader.readAsDataURL(file);
                const that = this;
                reader.onload =  function (){
                    let valueUrl = this.result;
                    that.$http
                    .post("/file/upload", {
                    imgdata:valueUrl.split('base64,')[1],
                    sjly: "现场拍摄",
                    ywbh: that.ywbh,
                    zjmc: "现场勘察照片",
                    zjxh: 5647
                    }).then(res=>{
                        that.$loading.show()
                        that.$api.getZjList({ ywbh: that.ywbh }).then((res) => {
                            that.$loading.hide()
                            res.total.forEach(item=>{
                                if(item.wjmc=='楼栋图片（工作人员上传）'){
                                    that.imgSrcArr = []
                                    that.imgSrcArr = item.uploadList
                                }
                            })
                            that.$previewRefresh();
                            that.$forceUpdate();
                        });
                    })
                }
            })
        },
        async tijiao(index){
           
            if(this.yjnr==''){
                this.$message.error('请填写审核意见')
                return false
            }
            if(!this.$refs.submit_form.validate()){
                this.$message.error('请填写完整内容')
                return false
            }
            if(this.imgSrcArr.length<=0){
                this.$message.error('请上传楼栋图片')
                return false
            }
            this.$loading.show()
            //如果是点击的签章签字文件 就先调用删除filowid接口
            if(index==1){
                await this.$http.post('/jgdzqz/deleteFlowId',{ywbh:this.ywbh})
            }
            let data = {}
            this.$loading.show()
            await this.$api.queryDetailData({ywbh:this.ywbh}).then(res=>{
                data = res
			})
            data.hd.htsxrq = this.htsxrq
            data.jd_f.zhlist.forEach(item=>{
                item.xcqksm = this.xcqksm
                item.dqgcxxjd = this.dqgcxxjd
              
            })
            this.$loading.show()
            this.$api.saveData(data).then(async res => {
                await this.$api.queryhtpage({ywbh:this.ywbh})
                this.$loading.show()
                //index等于1就是签章/签章   等于2就是提交
                if(index==1){
                    this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',
                    {ywbh:this.ywbh,addParentFileNum:['5643'],keyWord:'5643_现场勘察人01',addUserNum:this.grInfo.zjhm,addUserName:this.grInfo.grqch,addUserPhone:this.grInfo.lxdh})
                    .then(async res=>{
                        this.$loading.show()
                        await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:res.flowId})
                        if(res.isFinish){
                           
                        }else{
                            this.$emit("cancel");
                            this.$router.push({path:'/qianziiframe',query:{ywbh:this.ywbh,yjnr:this.yjnr}})
                        }
                    })
                }else{
                    this.$loading.show()
                    await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.ywbh},{bitload:false})
					await this.$http.post('/jgdzqz/update/data',{ywbh:this.ywbh})
                    this.$loading.show()
                    this.$api.submitData({hdxh:21517,ywbh:this.ywbh,yijian:this.yjnr}).then(res=>{
                        this.$loading.hide()
                        this.$message.success('审核成功')
                        this.showdio = false
                        this.$emit('newInfo')
                    })
                }
                
            })
        },
        huitui(){
            if(this.yjnr!=''&&this.yjnr!=null){
                    this.$http.post('/workflow/back',{hdxh:21517,ywbh:this.ywbh,yijian:this.yjnr}).then(res=>{
                        this.$loading.show()
                        this.$http.post('/jgdzqz/ywht',{ywbh:this.ywbh}).then(res=>{
                            this.$loading.hide()
                            this.$emit('newInfo')
                            this.$message.success('回退成功')
                            this.showdio = false
                        })
                     })
            }else{
                this.$message.error('意见内容不能为空')
            }
        },

        //文件上传获取接口
        getfile(){

        },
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