<template>
  <v-card class="mx-auto" max-width="500" elevation="12">
    <v-card-title style="justify-content:center;">{{grqch}}({{shm}}),邀请你加入{{dwqch}}</v-card-title>
    <v-row justify="center">
      <v-img class="white--text align-end" :src="url" max-width="300" max-height="300" @error="imgErr(url)"></v-img>
    </v-row>
    <v-row justify="center">
      <v-card-actions>
        <v-btn color="indigo" class="ma-2 white--text" outlined @click="share">
          <v-icon right dark>mdi-share-variant</v-icon>分享
        </v-btn>
        <v-btn color="primary" class="ma-2 white--text" outlined @click="close">
          <v-icon right dark>mdi-reply-outline</v-icon>取消
        </v-btn>
      </v-card-actions>
    </v-row>
  </v-card>
</template>
<script>
import baseconf from "@/common/baseurl.js";
export default {
  data() {
    return {};
  },
  props: {
    url: {
      type: String,
    },
    dwqch:{
      type:String
    },
    shm:{
      type:String
    },
    grqch:{
      type:String
    },
    content:{
      type:String
    }
  },
  methods: {
    close() {
      // this.$emit("close");
      this.$router.replace('/user')
    },
    imgErr(url){
      url=require('../../assets/imgerr.jpg')
    },
    share(){
      let cordova = window.cordova;
      console.log(`${baseconf.baseUrl}/common/QRCode?content=${encodeURIComponent(this.content)}`)
      if(cordova){
        window.plugins.socialsharing.share(null, null, `${baseconf.baseUrl}/common/QRCode?content=${encodeURIComponent(this.content)}`, null)
        //  window.plugins.socialsharing.share(null, null, 'http://www.baidu.com/img/bdlogo.gif', null)
        // try{
        //   window.plugins.socialsharing.share('Message only')
        // }catch(e){
        //   cordova.plugins.socialsharing.share('Message only')
        // }
      }else{
        this.$message.error('请在app中分享')
      }
    }
  }
};
</script>
<style scoped>
.mx-auto{
  margin-top: calc(50vh - 265px);
}
</style>