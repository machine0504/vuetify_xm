<template>
  <div></div>
</template>

<script>
export default {
mounted(){
    this.gotobtbList();
},
methods:{
    gotobtbList(){
        this.$router.replace('btbList')
    }
}
}
</script>

<style>

</style>