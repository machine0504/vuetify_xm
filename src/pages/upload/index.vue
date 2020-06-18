<template>
    <v-container>
        <myUpload :ywbh="ywbh" :imgdata="imgdata"></myUpload>
    </v-container>
</template>
<script>
import myUpload from '../../components/uploads/index'
export default {
    data(){
        return{
            ywbh:'2020061800001',
            imgdata:[]
        }
    },
    components:{
        myUpload
    },
    created(){
        this.$http.get('/file/getYwZjLb/upload?ywbh=2020061800001').then(res=>{
            this.imgdata=res.seller
        })
    }
}
</script>