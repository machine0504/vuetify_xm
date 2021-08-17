<template>
    <div></div>
</template>

<script>
export default {
    name:'list_xmgl',
    data(){
        return {
            jdrData:[],
            ywdy:null,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
        }
    },
    async mounted(){
        // await this.getYwdy()
        // this.$loading.show()
        // this.saveCreatYwFn()
        if(localStorage.getItem("dwgl_ywbh")){
             localStorage.removeItem('dwgl_ywbh')
        }
       
        this.$bit.router.replace('/detail_dwgl', { ywxh: this.$route.query.ywxh });
    },
    methods:{
      
        
       
    }
}
</script>