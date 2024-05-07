<template>
  <div class="page">

    <div class="select-box m-right">
        <div class="icon">
            <img src='../../assets/zzjs01.png' />
        </div>
        <div class="select-box-title">现售备案--无期房</div>
        <div class="select-box-text">现房备案无期房数据申请流程为:1上传楼盘数据2上传附件并提交业务至审核</div>
        <div  style="background:#017DFA" @click="applyXf" class="button-content">下一步</div>
    </div>
    <div class="select-box">
        <div class="icon">
            <img class="img2" src='../../assets/zzjs05.png' />
        </div>
        <div class="select-box-title">现售备案--有期房</div>
        <div class="select-box-text">现房备案有期房数据申请流程为:1选择对应期房楼栋发起业务2上传现房数据并完善期现对应关系3上传附件并提交业务至审核</div>
        <div class="button-content" @click="selectqf">下一步</div>
    </div>
    
  </div>
</template>

<script>
export default {
  name: "list_bhxsxz",
  methods:{
    selectqf(){
        let ywxh = this.$route.query.ywxh
        this.$bit.router.push('bhxsba_qflist',{ywxh:ywxh})
    },
    applyXf(){
        this.$loading.show()
        let ywxh = this.$route.query.ywxh
        let data = {
            ywxh: ywxh,
            zh:{},
            xzh:{},
            qzh:{},


        }
        this.$http.post('/v2/business/saveXfData',{...data}).then(res=>{
            this.$bit.router.push('upload_excel',{ywxh:ywxh,ywbh:res})
        })
    },
  }
};
</script>

<style lang="scss" scoped>


   

.page{
    width: 100%;
    height: 100%;
    
    display: flex;
    background: #f5f5f5;
    align-items: center;
    justify-content: center;

}

.select-box{
    width: 305px;
    height:330px;
    background: #f8f8f8;
    padding-left: 15px;
    padding-right: 15px;
    box-shadow: 0 2px 15px 0 rgba(153, 153, 153, 0.20);
    padding-top: 20px;
    border-radius: 5px;
     align-items: center;
    display: flex;
    box-sizing: border-box;
    flex-direction: column;
    .icon{
        height:  80px;
        width: 100px;

        img{
            height: 73px;
            width: 86px;
            margin-left: 10px;
        }
        .img2{
            height: 66px;
            width: 86px;
        }
       
    }
    .select-box-title{
        color: #000000;
        font-size: 22px;
        font-weight: bold;
       }
       .select-box-text{
        color: #333;
        font-size: 16px;
        height: 100px;
       }
}
.m-right{
    margin-right: 100px;
}
	.button-content{
		width: 89px;
		height: 33px;
		background: #FF5C5C;
		border-radius: 15px;
		display: flex;
		align-items: center;
		justify-content: center;
		color:#FFFFFF;
		font-size: 12px;
        margin-top: 30px;
	}
</style>
