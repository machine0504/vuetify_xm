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
            if (window.baseConfig.versionType.indexOf('延安') != -1) {
                if(window.baseConfig.lb.indexOf('测试')!=-1){   
                    window.open('http://106.44.154.123:30003/www/index.html#/gsgg')
                    this.$router.replace('/index')
                }else{
                    window.open('http://106.44.154.123/www/index.html#/gsgg')
                    this.$router.replace('/index')
                }
            }else{
                window.open('http://jiyuan.bit-service.com:8002/www/index.html#/gsgg')
                this.$router.replace('/index')
            }
        }else{
            if (window.baseConfig.versionType.indexOf('延安') != -1) {
                if(window.baseConfig.lb.indexOf('测试')!=-1){   
                    this.thirdPage='http://106.44.154.123:30003/www/index.html#/gsgg'
                }else{
                    this.thirdPage='http://106.44.154.123/www/index.html#/gsgg'
                }
            }else{
                this.thirdPage='http://jiyuan.bit-service.com:8002/www/index.html#/gsgg'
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