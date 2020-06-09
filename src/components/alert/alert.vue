<template>
    <div class="mask animate__animated animate__rubberBand" v-if="isShow">
        <div class="alert-wrap" :class="type">
            <div class="img" :class="type"></div>
            <div class="message">{{msg}}</div>
            <div class="btn" @click="closeAlert">确认</div>
        </div>
    </div>
</template>
<script>
export default {
    name:'Alert',
  data() {
    return {
       isShow:true ,
       type:'',
       msg:''
    };
  },
  methods:{
      closeAlert(){
          this.isShow=false
      }
  }
};
</script>
<style scoped>
    .mask{
        width:100%;
        height:100%;
        position: fixed;
        z-index: 99;
        left: 0px;
        top: 0px;
        background: rgba(0, 0, 0, 0.5);
    }
    .alert-wrap{
        width: 350px;
        height: 60px;
        position: absolute;
        z-index: 1;
        left: 50%;
        top: 50%;
        transform: translate(-50%,-50%);
        border-radius: 20px;
        display: flex;
        align-items: center;
    }
    .mask .success{
        background-color: #75b675;
    }
    .mask .warning{
        background-color: #f9aa35;
    }
    .mask .error{
        background-color: #cb5e58;
    }
    .alert-wrap .img{
        width: 30px;
        height: 30px;
        margin: 0 10px;
    }
    .alert-wrap .success{
        background-image: url('../../assets/success.png');
        background-position: center;
        background-size: 100%;
        background-repeat: no-repeat;
    }
    .alert-wrap .warning{
        background-image: url('../../assets/warning.png');
        background-position: center;
        background-size: 100%;
        background-repeat: no-repeat;
    }
    .alert-wrap .error{
        background-image: url('../../assets/error.png');
        background-position: center;
        background-size: 100%;
        background-repeat: no-repeat;
    }
    .alert-wrap .message{
        width: 240px;
        height: 40px;
        line-height: 40px;
        color: #ffffff;
        font-weight: bold;
    }
    .alert-wrap .btn{
        color: #000000;
        width: 60px;
        height: 30px;
        line-height: 30px;
        text-align: center;
        cursor: pointer;
        font-weight: bold;
    }
</style>