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
        alert('bhurl:'+JSON.stringify(this.$route.query))
    }
}
</script>