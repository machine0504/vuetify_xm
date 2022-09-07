<template>
    <div></div>
</template>
<script>
export default {
    data(){
        return{
            
        }
    },
    created(){
        //跳转盐城市租赁系统
        if(localStorage.getItem('isToken')){
            if(window.baseConfig.lb.indexOf('测试') != -1){
                if(this.$bit.deviceType=='PC'){
                    window.location.href=`http://218.206.157.205:30004/swht/auto/ythLogin?ythToken=${localStorage.getItem('isToken')}`
                }else{
                    window.location.href=`http://218.206.157.205:30004/swht/auto/ythLogin?ythToken=${localStorage.getItem('isToken')}&loginType=app`
                }
            }else{
                if(this.$bit.deviceType=='PC'){
                    window.location.href=`http://120.195.30.105:30010/swht/auto/ythLogin?ythToken=${localStorage.getItem('isToken')}`
                }else{
                    window.location.href=`http://120.195.30.105:30010/swht/auto/ythLogin?ythToken=${localStorage.getItem('isToken')}&loginType=app`
                }
            }
        }else{
            this.$confirm('token不存在!',[{
                text:'知道了',
                onPress:()=>{
                    this.$router.push('/index')
                }
            }])
        }
    }
}
</script>