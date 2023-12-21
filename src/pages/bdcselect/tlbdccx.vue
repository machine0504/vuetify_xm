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
        let wstToken = localStorage.getItem('_wstToken');
        if(this.$bit.deviceType=='Mobile'){
            let url = `https://www.tlsbdc.cn/tlweb/app/tlcx.html?token=${wstToken}`;
            var a=document.createElement('a')
            a.setAttribute('href',url)
            document.body.appendChild(a)
            a.click()
        }else{
            let url = `https://www.tlsbdc.cn/tlweb/bdcsearch.html?token=${wstToken}`;
            window.open(url,"_blank");
        }
    }
}
</script>