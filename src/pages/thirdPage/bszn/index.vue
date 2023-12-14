<template>
<div>
    <template v-if="!thirdPage">
        <div>
        </div>
    </template>
    <template v-else>
        <div class="wrap">
            <a :href="thirdPage" target="_blank" class="content">点击立即前往</a>
        </div>
    </template>
</div>
</template>
<script>
export default {
    data(){
        return{
            thirdPage:''
        }
    },
    created(){
        if(this.$bit.deviceType=='PC'){
            if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                if(window.baseConfig.lb.indexOf('测试')!=-1){   
                    window.open('http://yancheng.bit-service.com:8082/www/index.html#/bszn')
                    this.$router.replace('/index')
                }else{
                    window.open('http://yancheng.bit-service.com:8081/www/index.html#/bszn')
                    this.$router.replace('/index')
                }
            }else if(window.baseConfig.versionType.indexOf('延安') != -1){
                if(window.baseConfig.lb.indexOf('测试')!=-1){   
                    window.open('http://106.44.154.123:30003/www/index.html#/bsznya')
                    this.$router.replace('/index')
                }else{
                    window.open('http://106.44.154.123/www/index.html#/bsznya')
                    this.$router.replace('/index')
                }
            }else if(window.baseConfig.versionType.indexOf('铜陵') != -1){
                if(window.baseConfig.lb.indexOf('测试')!=-1){   
                    window.open('http://ythtest.tlsbdc.cn:8080/ii/www/index.html#/tlbsznlist')
                    this.$router.replace('/index')
                }else{
                    window.open('https://yth.tlsbdc.cn/ii/www/index.html#/tlbsznlist')
                    this.$router.replace('/index')
                }
            }else{
                window.open('http://jiyuan.bit-service.com:8002/www/index.html#/bszn')
                this.$router.replace('/index')
            }
        }else{
            if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                if(window.baseConfig.lb.indexOf('测试')!=-1){   
                    let ua = navigator.userAgent
                    //苏服办
			        if (ua.indexOf('hanweb') != -1) {
                        window.bitPlugins.newWindowHide('http://yancheng.bit-service.com:8082/www/index.html#/bszn').then(res=>{
                            console.log('newwindow_res',res)
                        }).catch(err=>{
                            console.log('newwindow_err',err)
                        })
                    }else{
                        // let url = encodeURIComponent(`http://yancheng.bit-service.com:8082/www/index.html#/bszn`)
                        // this.$bit.router.push('/iframe_page', { iframeUrl: url })
                        this.thirdPage='http://yancheng.bit-service.com:8082/www/index.html#/bszn'
                    }
                }else{
                    let ua = navigator.userAgent
                    //苏服办
			        if (ua.indexOf('hanweb') != -1) {
                        window.bitPlugins.newWindowHide('http://yancheng.bit-service.com:8081/www/index.html#/bszn').then(res=>{
                            console.log('newwindow_res',res)
                        }).catch(err=>{
                            console.log('newwindow_err',err)
                        })
                    }else{
                        // let url = encodeURIComponent(`http://yancheng.bit-service.com:8081/www/index.html#/bszn`)
                        // this.$bit.router.push('/iframe_page', { iframeUrl: url })
                        this.thirdPage='http://yancheng.bit-service.com:8081/www/index.html#/bszn'
                    }
                }
            }else if(window.baseConfig.versionType.indexOf('延安') != -1){
                if(window.baseConfig.lb.indexOf('测试')!=-1){
                    this.thirdPage='http://106.44.154.123:30003/www/index.html#/bsznya'
                }else{
                    this.thirdPage='http://106.44.154.123/www/index.html#/bsznya'
                }
            }else if(window.baseConfig.versionType.indexOf('铜陵') != -1){
                if(window.baseConfig.lb.indexOf('测试')!=-1){
                    this.thirdPage='http://ythtest.tlsbdc.cn:8080/ii/www/index.html#/tlbsznlist'
                }else{
                    this.thirdPage='http://jiyuan.bit-service.com:8002/www/index.html#/bszn'
                }
            }
            else{
                this.thirdPage='http://jiyuan.bit-service.com:8002/www/index.html#/bszn'
            }
        }
    }
}
</script>
<style scoped>
.wrap{
    width: 100vw;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
}
.content{
display: block;
}
</style>