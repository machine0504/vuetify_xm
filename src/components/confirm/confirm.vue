<template>
    <div class="mask animate__animated animate__zoomInLeft" v-if="isShow">
        <div class="confirm-wrap">
            <div class="message">{{msg}}</div>
            <div class="handle">
                <div class="btn" v-for="(item,index) in btns" :key="index" @click="handleBtn(index)" :class="{active:index===1}">{{item.text}}</div>
            </div>
        </div>
    </div>
</template>
<script>
export default {
    name:'Confirm',
    data(){
        return{
            msg:'',
            btns:[],
            isShow:true
        }
    },
    methods:{
        handleBtn(index){
            console.log(index)
            if( this.btns[index].onPress){
                this.btns[index].onPress()
            }
            this.isShow=false
        }
    }
}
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
    .confirm-wrap{
        width: 350px;
        height: 200px;
        background-color: #ffffff;
        position: absolute;
        z-index: 1;
        left: 50%;
        top: 50%;
        transform: translate(-50%,-50%);
        border-radius: 20px;
    }
    .confirm-wrap .message{
        text-align: center;
        font-size: 16px;
        margin-top: 40px;
    }
    .confirm-wrap .handle{
        width: 100%;
        display: flex;
        justify-content: space-between;
        margin-top: 45px;
        box-sizing: border-box;
        padding: 0 30px;
    }
    .confirm-wrap .handle .btn{
        font-size: 16px;
        cursor: pointer;
    }
    .confirm-wrap .handle .active{
        color: seagreen;
    }
</style>