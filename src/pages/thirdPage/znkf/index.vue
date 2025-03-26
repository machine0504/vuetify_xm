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
            }else if(window.baseConfig.versionType.indexOf('宝鸡') != -1){
                if(window.baseConfig.lb.indexOf('测试')!=-1){   
                    window.open('http://yth.bjsbdc.com.cn:30003/www/index.html#/setremainderchat')
                    this.$router.replace('/index')
                }else{
                    window.open('https://yth.bjsbdc.com.cn/www/index.html#/setremainderchat')
                }
            }
            else{
                if(window.baseConfig.versionType.indexOf('铜陵') != -1){
                    if(window.baseConfig.lb.indexOf('测试')!=-1){   
                        window.open('http://ythtest.tlsbdc.cn:8080/ii/www/index.html#/setremainderchat')
                        this.$router.replace('/index')
                    }else{
                        window.open('https://yth.tlsbdc.cn/ii/www/index.html#/setremainderchat')
                        this.$router.replace('/index')
                    }
                }else{
                    if(window.baseConfig.versionType.indexOf('延安') != -1){
                        this.$confirm('功能正在维护中...',[{
                            text:'知道了',
                            onPress:()=>{
                                this.$router.replace('/index')
                            }
                        }])
                    }else{
                        window.open('http://jiyuan.bit-service.com:8002/www/index.html#/setremainderchat')
                        this.$router.replace('/index')
                    }
                }
            }
        }else{
            if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                let ua = navigator.userAgent
                //苏服办
                if (ua.indexOf('hanweb') != -1) {
                    window.bitPlugins.newWindowHide('http://yancheng.bit-service.com:8081/www/index.html#/setremainderchat').then(res=>{
                        console.log('newwindow_res',res)
                    }).catch(err=>{
                        console.log('newwindow_err',err)
                    })
                }else{
                    if(window.baseConfig.lb.indexOf('测试')!=-1){   
                        let url = encodeURIComponent(`http://yancheng.bit-service.com:8082/www/index.html#/setremainderchat`)
                        this.$bit.router.push('/iframe_page', { iframeUrl: url })
                    }else{
                        let url = encodeURIComponent(`http://yancheng.bit-service.com:8081/www/index.html#/setremainderchat`)
                        this.$bit.router.push('/iframe_page', { iframeUrl: url })
                    }
                }
            }else if(window.baseConfig.versionType.indexOf('宝鸡') != -1){
                    if(window.baseConfig.lb.indexOf('测试')!=-1){  
                        if (window.cordova) {
                            window.cordova.InAppBrowser.open('http://yth.bjsbdc.com.cn:30003/www/index.html#/setremainderchat', '_blank');
                        } 
                    }else{
                        if (window.cordova) {
                            window.cordova.InAppBrowser.open('https://yth.bjsbdc.com.cn/www/index.html#/setremainderchat', '_blank');
                        } 
                    }
            }
            else{
                if(window.baseConfig.versionType.indexOf('铜陵') != -1){
                    if(window.baseConfig.lb.indexOf('测试')!=-1){   
                        let url = encodeURIComponent(`http://ythtest.tlsbdc.cn:8080/ii/www/index.html#/setremainderchat`)
                        this.$bit.router.push('/iframe_page', { iframeUrl: url })
                    }else{
                        let url = encodeURIComponent(`https://yth.tlsbdc.cn/ii/www/index.html#/setremainderchat`)
                        this.$bit.router.push('/iframe_page', { iframeUrl: url })
                    }
                }else{
                    if(window.baseConfig.versionType.indexOf('延安') != -1){
                        this.$confirm('功能正在维护中...',[{
                            text:'知道了',
                            onPress:()=>{
                                this.$router.replace('/index')
                            }
                        }])
                    }else{
                        let url = encodeURIComponent(`http://jiyuan.bit-service.com:8002/www/index.html#/setremainderchat`)
                        this.$bit.router.push('/iframe_page', { iframeUrl: url })
                    }
                }
            }
        }
    }
}
</script>