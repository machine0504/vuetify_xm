<template>
    <div class='content'>
         <div class='content-title'>
             <img src='../../../assets/upload.png' />
             <span>商品房业主共有部分首次登记(开发商)</span>
         </div>
         <stepper :itemList="stepperlist"></stepper>
         <div class="table">
            <div class="table-title">
                <div class="title-info">请选择楼盘表</div>
            </div>
            <div class="table-form">
                <div class='form-item'>
                    <div class='input-item'>
                     <label for="textt">隶属宗地:</label>
                     <input type='text' id='textt' v-model='notBlank' placeholder='请输入隶属宗地' />
                 </div>
                </div>
            </div>
         </div>
    </div>
</template>

<script>
import stepper from './components/stepper.vue';
export default {
    components:{stepper},
    name:'scdj',
    data(){
        return{
            stepperlist:[
                {text:'选择楼盘表',value:0},
                {text:'信息校验',value:1},
                {text:'附件上传',value:2},
                {text:'提交成功',value:3},
            ]
        }
        
    },
    mounted(){
      
    },
    methods:{
 
    
    }
}
</script>

<style lang="scss" scoped>
.content{
    width: 1200px;
    margin-left: auto;
    margin-right: auto;
    .content-title{
        margin-top: 20px;
        height: 40px;
        line-height: 40px;
        background: #fff;
        width: 100%;
        color: #1d87d1;
        font-size: 20px;
        font-weight: 700;
         padding-left: 15px;
         display: flex;
         align-items: center;
        span{
          padding-left: 15px;
        }
    }
    
}
.table{
    background: #fff;
    padding-left: 20px;
    padding-right: 20px;
    height: 1000px;
    .table-title{
        padding-top: 20px;
        padding-bottom: 20px;
        height: 61px;
        border-bottom: 1px dashed #dce0e3;
        box-sizing: border-box;
        .title-info{
            height: 20px;
            line-height: 20px;
            font-size: 16px;
            color: #3693d3;
        }
    }
    .table-form{
        padding-left: 30px;
        width: 100%;
        box-sizing: border-box;
    }
}
//自定义输入样式
.form-item{
        background-color: #fff;
        display: flex;
        align-items: center;
        height: 45px;
        width: 100%;
    .input-item{
        float: left;
        width: 400px;
        height: 100%;
        display: flex;
        align-items: center;
        
        overflow: hidden;
        label,span{
            width: 93px;
            padding: 0 6px;
            height: 34px;
           line-height: 34px;
            font-size: 14px;
            color: #333;
            text-align: right;
           float: left;
          white-space: nowrap;
          overflow: hidden;
        }
        input{
            width: 240px;
            height: 34px;
            border-radius: 2px;
            border: 1px solid #d0d5da;
            float: left;
            padding: 10px;
            box-sizing: border-box;
            position: relative;
           outline: none;
        }
      }
    }
</style>