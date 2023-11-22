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
        var token=localStorage.getItem('isToken')
        if(this.$bit.deviceType=='PC'){
            if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                if(window.baseConfig.lb.indexOf('测试')!=-1){   
                    window.open(`http://yancheng.bit-service.com:8082/www/index.html#/zzfblist/${token}`)
                    this.$router.replace('/index')
                }else{
                    window.open(`http://yancheng.bit-service.com:8081/www/index.html#/zzfblist/${token}`)
                    this.$router.replace('/index')
                }
            }else if(window.baseConfig.versionType.indexOf('邢台') != -1){
                if(window.baseConfig.lb.indexOf('测试')!=-1){   
                    window.open(`http://60.6.198.33:30008/www/#index.html/zzfblist/${token}`)
                    this.$router.replace('/index')
                }else{
                    window.open(`http://60.6.198.33:30008/www/#index.html/zzfblist/${token}`)
                    this.$router.replace('/index')
                }
            }
        }else{
            if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                let ua = navigator.userAgent
                //苏服办
                if (ua.indexOf('hanweb') != -1) {
                    window.bitPlugins.newWindowShow(`http://yancheng.bit-service.com:8081/www/index.html#/zzfblist/${token}`,'企业资质发布').then(res=>{
                        console.log('newwindow_res',res)
                    }).catch(err=>{
                        console.log('newwindow_err',err)
                    })
                }else{
                    if(window.baseConfig.lb.indexOf('测试')!=-1){   
                        this.thirdPage=`http://yancheng.bit-service.com:8082/www/index.html#/zzfblist/${token}`
                        // let url = encodeURIComponent(`http://yancheng.bit-service.com:8082/www/index.html#/zzfblist/${token}`)
                        // this.$bit.router.push('/iframe_page', { iframeUrl: url })
                    }else{
                        this.thirdPage=`http://yancheng.bit-service.com:8081/www/index.html#/zzfblist/${token}`
                        // let url = encodeURIComponent(`http://yancheng.bit-service.com:8081/www/index.html#/zzfblist/${token}`)
                        // this.$bit.router.push('/iframe_page', { iframeUrl: url })
                    }
                }
            }else if(window.baseConfig.versionType.indexOf('邢台') != -1){
                    if(window.baseConfig.lb.indexOf('测试')!=-1){   
                        this.thirdPage=`http://60.6.198.33:30008/www/#index.html/zzfblist/${token}`
                        // let url = encodeURIComponent(`http://yancheng.bit-service.com:8082/www/index.html#/zzfblist/${token}`)
                        // this.$bit.router.push('/iframe_page', { iframeUrl: url })
                    }else{
                        this.thirdPage=`http://60.6.198.33:30008/www/#index.html/zzfblist/${token}`
                        // let url = encodeURIComponent(`http://yancheng.bit-service.com:8081/www/index.html#/zzfblist/${token}`)
                        // this.$bit.router.push('/iframe_page', { iframeUrl: url })
                    }
            }
        }
    }
}
</script>