<template>
    <v-container fluid>
        <v-img :src="$route.query.imgSrc" lazy-src="../../assets/loading.gif"></v-img>
    </v-container>
</template>
<script>
export default {
    data(){
        return{

        }
    },
    // created(){
    //     this.$loading.show()
    // },
    // methods:{
    //     loadImg(){
    //         this.$loading.show()
    //     }
    // }
}
</script>