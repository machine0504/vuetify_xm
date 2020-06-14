<template>
  <v-layout>
<!--    统一bar -->
      <v-app-bar v-show="showBar"  class="white" app>
          <v-toolbar-items>
              <v-btn text @click="goBack" >返回</v-btn>
          </v-toolbar-items>

          <v-toolbar-title class="headline text-uppercase">{{barTitle}}</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-toolbar-items>
              <v-btn text @click="goHome" >关闭</v-btn>
          </v-toolbar-items>
      </v-app-bar>
<!--       ctt 页面 -->
      <v-content>
          <router-view></router-view>
      </v-content>
  </v-layout>
</template>

<script>
    export default {
        name: "ctt-home",
        computed:{
            showBar(){
                return this.$store.state.CTTBar.bar
            },
            barTitle(){
                return this.$store.state.CTTBar.title
            }
        },
        methods:{
            goBack(){
                this.$router.go(-1)
            },
            goHome(){
                this.$router.replace('/ctt')
            }
        }

    }
</script>

<style scoped>

</style>
