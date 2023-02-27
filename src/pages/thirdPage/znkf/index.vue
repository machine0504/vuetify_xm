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
        if(this.$bit.deviceType=='PC'){
            if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                if(window.baseConfig.lb.indexOf('测试')!=-1){   
                    window.open('http://yancheng.bit-service.com:8082/www/index.html#/setremainderchat')
                    this.$router.replace('/index')
                }else{
                    window.open('http://yancheng.bit-service.com:8081/www/index.html#/setremainderchat')
                    this.$router.replace('/index')
                }
            }else{
                window.open('http://jiyuan.bit-service.com:8002/www/index.html#/setremainderchat')
                this.$router.replace('/index')
            }
        }else{
            if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                if(window.baseConfig.lb.indexOf('测试')!=-1){   
                    let url = encodeURIComponent(`http://yancheng.bit-service.com:8082/www/index.html#/setremainderchat`)
                    this.$bit.router.push('/iframe_page', { iframeUrl: url })
                }else{
                    let url = encodeURIComponent(`http://yancheng.bit-service.com:8081/www/index.html#/setremainderchat`)
                    this.$bit.router.push('/iframe_page', { iframeUrl: url })
                }
            }else{
                let url = encodeURIComponent(`http://jiyuan.bit-service.com:8002/www/index.html#/setremainderchat`)
                this.$bit.router.push('/iframe_page', { iframeUrl: url })
            }
        }
    }
}
</script>