<template>
    <div class="content">
        <div class="btn">
            <button class="do" style="background:#247cff" @click="login">登录</button>
            <button class="do" style="background:#0670c3" @click="register">注册</button>
        </div>
        <div class="dxlogin">
            <img src="../../assets/cq/new_login/短信.svg" alt="" @click="dxlogin">
        </div>
    </div>
</template>
<script>
export default {
    data(){
        return{

        }
    },
    created(){

    },
    methods:{
        login(){
            let tlLoginUrl = 'http://yth.tlsbdc.cn/ii-ui/ahtl/tyrz?callback=' + encodeURIComponent(window.location.origin+'/ii/#/third-login-tls-pc-zww');
            window.location.replace(tlLoginUrl);
        },
        register(){
            window.open('https://sso.ahzwfw.gov.cn/uccp-user/resources/register/register.html')
        },
        dxlogin(){
            this.$router.push('/tl_yzm_login')
        }
    }
}
</script>
<style scoped>
.content{
    background-image: url(../../assets/cq/new_login/tl-login.png);
    width: 100vw;
    height: 100vh;
    background-size: 100% 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}
.btn{
    z-index: 99;
}
.dxlogin{
    position: fixed;
    bottom: 40px;
    right: calc(50vw - 40);
    cursor: pointer;
}
.do{
    display: block;
    margin: 0 0 16px 0;
    width: 300px;
    height: 40px;
    border-radius: 20px;
    font-size: 18px;
    color: #fff;
    font-weight: 400;
}
</style>