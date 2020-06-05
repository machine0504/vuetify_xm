<template>
    <v-container>
        <v-btn @click="deleteLogInfo">清空数据</v-btn>
    </v-container>
</template>
<script>
/*eslint-disable*/
export default {
    data(){
        return{

        }
    },
    methods:{
        deleteLogInfo(){
            this.$confirm('确认要清空缓存数据?',[
                {
                    text:'取消',
                    onPress:()=>{
                        console.log('取消')
                    }
                },
                {
                    text:'确认',
                    onPress:()=>{
                        console.log('确认')
                        localStorage.removeItem('isLogin')
                        this.$store.commit('isLogin',false)
                        this.$router.replace('/')
                    }
                }
            ])
        }
    }
}
</script>