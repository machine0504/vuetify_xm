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
                      
                        <div class='info-file'>
                            <div class='img-show' v-for="(item,index) in imgshenheArr" :key="'img'+index">
                                <img class='delete-img' src='../../assets/delete.png' @click='deleteImg($event,item)' />
                                
                                <img class='show-img-item'  v-if="
                                    $bit
                                        .returnImgUrl(item)
                                        .substring($bit.returnImgUrl(item).length - 3) != 'pdf'
                                    &&
                                    $bit
                                        .returnImgUrl(item)
                                        .substring($bit.returnImgUrl(item).length - 3) != 'PDF'
                                    "   :src='item.zjlj' />
                                <img src="../../assets/Pdf.png" v-else class='show-img-item'  />
                            </div>
                            <div class='input' >
                                <label for='shuju'></label>
                                <input  @change="uploadFile1($event,'审核人员上传资料')" type="file" id="shuju"
                                    
                                    />
                            </div>
                        </div>
                         <div class='loudong-title'> 审核人员上传资料</div>
                        <!-- <div class='info-file'>
                        <div class='img-show' v-for="(item,index) in imgSrcArr" :key="'img'+index">
                            <img class='delete-img' src='../../assets/delete.png' @click='deleteImg($event,item)' />
                            <img class='show-img-item'   :src='item.zjlj' />
                        </div>
                        <div class='input' >
                            <label for='shujut'></label>
                            <input  @change="uploadFile1($event,'拟预售楼盘土地及建筑物未抵押证明（高新区必传）')" type="file" id="shujut"
                                
                                />
                        </div>
                        </div>
                        <div class='loudong-title'>拟预售楼盘土地及建筑物未抵押证明(高新区必传）</div> -->
                </v-form>
            </v-card-text>
            <v-card-actions>
					<v-spacer></v-spacer>
					<v-btn  class='huituianniu'   rounded
					 @click="huitui">
						回退
					</v-btn>
                    <v-btn
                        class='tijiaoanniu'
					    v-if="!ShowTiJiao"
						rounded 
						@click='tijiao(1)'
                        style='margin-left:30px'
					>
					   签字/签章
					</v-btn>
					<v-btn class='tijiaoanniu' style='margin-left:30px'   :disabled='!ShowTiJiao'    rounded @click="tijiao(2)">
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

            imgshenheArr:[],

            showdio:false,

            grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),

            ShowTiJiao:true,
            gxwjxh:'',
            shenhewjxh:''
        }
    },
    
    methods:{
        async refresh() {
            this.ShowTiJiao = true
            this.$loading.show()
            await this.$api.queryhtpage({ywbh:this.ywbh})
            let rest = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',
                    {ywbh:this.ywbh,addParentFileNum:['5688'],
                     keyWord:'5688_审查人',
                     addUserNum:this.grInfo.zjhm,
                     addUserName:this.grInfo.grqch,
                     addUserPhone:this.grInfo.lxdh,
                     content:''})
            
            if(!rest.isFinish){
                this.ShowTiJiao = false
			}
            this.$api.getZjList({ ywbh: this.ywbh }).then((res) => {
                this.$loading.hide()
                res.total.forEach(item=>{
                    if(item.wjmc=='拟预售楼盘土地及建筑物未抵押证明（高新区必传）'){
                        this.imgSrcArr = item.uploadList
                        this.gxwjxh = item.wjxh
                        console.log(this.gxwjxh)
                    }
                    if(item.wjmc=='审核人员上传资料'){
                        this.imgshenheArr = item.uploadList
                        this.shenhewjxh =  item.wjxh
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
        uploadFile1(e,wjmc){
            let xh = ''
            if(wjmc=='审核人员上传资料'){
                xh = this.shenhewjxh
            }else{
                
                xh = this.gxwjxh
            }

            let file = e.target.files;
            file.forEach((v) => {
                let type = v.type.split("/")[1];
                if (
                    type == "png" ||
                    type == "jpg" ||
                    type == "jpeg" ||
                    type == "gif" ||
                    type == "pdf"
                ) {
                    if (type != "pdf") {
                        let reader = new FileReader();
                        reader.readAsDataURL(v);
                        const that = this;
                        reader.onload =  function (){
                            let valueUrl = this.result;
                            that.$http
                            .post("/file/upload", {
                            imgdata:valueUrl.split('base64,')[1],
                            sjly: "现场拍摄",
                            ywbh: that.ywbh,
                            zjmc: wjmc,
                            zjxh:xh
                            }).then(res=>{
                                that.refresh()
                            })
                        }
                    } else {
                        let reader = new FileReader();
                        reader.readAsDataURL(v);
                        const that = this;
                        reader.onload = async function () {
                        that.valueUrl = this.result;
                        await that.$http
                            .post("/file/upload", {
                            zjxh: xh,
                            ywbh: that.ywbh,
                            zjmc: wjmc,
                            imgdata: that.valueUrl.split(",")[1],
                            suffix: "pdf",
                            sjly: "现场拍摄",
                            })
                            .then((res) => {
                                that.refresh()
                            });
                        };
                    }
                } else {
                    this.$message.error("上传格式不正确.014MDX");
                }
            });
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
            //如果是点击的签章签字文件 就先调用删除filowid接口
            if(index==1){
                await this.$http.post('/jgdzqz/deleteFlowId',{ywbh:this.ywbh})
            }
            await this.$api.queryhtpage({ywbh:this.ywbh})
            this.$loading.show()
            this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',
                {ywbh:this.ywbh,addParentFileNum:['5688'],keyWord:'5688_审查人,5688_审查人意见',addUserNum:this.grInfo.zjhm,addUserName:this.grInfo.grqch,addUserPhone:this.grInfo.lxdh,content:this.yjnr})
                .then(async res=>{
                    this.$loading.show()
                    await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:res.flowId})
                    if(res.isFinish){
                        this.$loading.show()
                        await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.ywbh,},{bitload:false})
                        this.$api.submitData({hdxh:21132,ywbh:this.ywbh,yijian:this.yjnr}).then(res=>{
                            this.$loading.hide()
                            this.$message.success('审核成功')
                            this.showdio = false
                            this.$emit('newInfo')
                        })
                    }else{
                        this.$router.push({path:'/qianziiframe',query:{ywbh:this.ywbh,yjnr:this.yjnr}})
                    }
                })
        },
        huitui(){
            if(this.yjnr!=''&&this.yjnr!=null){
                    this.$http.post('/workflow/back',{hdxh:21132,ywbh:this.ywbh,yijian:this.yjnr}).then(res=>{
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