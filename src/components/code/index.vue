<template>
  <v-card class="mx-auto" max-width="500" elevation="12">
    <v-row justify="center" style="padding-top:30px">
      <v-img class="white--text align-end" :src="url" max-width="300" max-height="300"></v-img>
    </v-row>
    <v-row justify="center">
      <v-card-actions>
        <v-btn color="indigo" class="ma-2 white--text" outlined>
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
export default {
  data() {
    return {};
  },
  props: {
    url: {
      type: String,
      default: require("../../assets/code.jpg")
    }
  },
  methods: {
    close() {
      // this.$emit("close");
      this.$router.replace('/user')
    }
  }
};
</script>
<style scoped>
.mx-auto{
  margin-top: calc(50vh - 265px);
}
</style>