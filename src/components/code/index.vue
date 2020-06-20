<template>
  <v-dialog v-model="terms" max-width="400" @click:outside="close">
    <v-card class="mx-auto" max-width="400" elevation="12">
      <v-img
        class="white--text align-end"
        :src="url"
      ></v-img>
      <v-card-subtitle class="pb-0">王小天专属二维码</v-card-subtitle>
      <v-card-text class="text--primary">
        <div>这是属于王小天的专属二维码</div>
        <div>别个不能动</div>
      </v-card-text>
      <v-card-actions>
        <v-btn color="indigo" class="ma-2 white--text" outlined>
          <v-icon right dark>mdi-share-variant</v-icon>分享
        </v-btn>
        <v-btn color="primary" class="ma-2 white--text" outlined @click="close">
          <v-icon right dark>mdi-reply-outline</v-icon>取消
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
<script>
export default {
  data() {
    return {};
  },
  props: {
    terms: Boolean,
    url:{
      type:String,
      default:require('../../assets/code.jpg')
    }
  },
  methods: {
    close(){
      //this.terms=false
      this.$emit('close')
    }
  },
};
</script>