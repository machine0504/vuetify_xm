<template>
    <v-container>
        <div class="head"></div>
        <v-btn>测试</v-btn>
        <v-text-field placeholder="请输入密码" label="密码" v-model="value"></v-text-field>
        <v-btn @click="test">测试</v-btn>
    </v-container>
</template>
<script>
export default {
    data(){
        return{
            value:''
        }
    },
    methods:{
        test(){
            console.log(this.value)
        }
    }
}
</script>
<style scoped>
    .head{
        width: 100%;
        height: 600px;
        background: #e7500abb;
    }
</style>