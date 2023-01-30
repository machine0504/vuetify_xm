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
        let wstToken = this.$bit.storage.getItem('_wstToken');
        if(this.$bit.deviceType=='Mobile'){
            let url = encodeURIComponent(`https://www.tlsbdc.cn/tlweb/app/tlcx.html?token=${wstToken}`);
            this.$bit.router.push('/iframe_page',{iframeUrl: url,marginTop:60});
        }else{
            let url = `https://www.tlsbdc.cn/tlweb/bdcsearch.html?token=${wstToken}`;
            window.open(url,"_blank");
        }
    }
}
</script>