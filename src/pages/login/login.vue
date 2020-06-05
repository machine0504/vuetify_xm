<template>
  <v-container class="login">
    <Login class="mt-5" />
  </v-container>
</template>
<script>
import Login from '../../components/login'
export default {
  components:{
    Login
  }
}
</script>
<style scoped>
.login {
  background: linear-gradient(to top, #9575cd 10%, #64b5f6 100%);
  height: 100%;
}
</style>