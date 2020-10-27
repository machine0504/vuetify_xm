<template>
  <v-container>
    <v-img
      width="100%"
      src="../../assets/icon.png"
      height="300"
      style="position:relative"
    >
      <v-row justify="center">
        <v-col>
          <v-img
            style="cursor: pointer;position:absolute;bottom:10px;right:10px"
            src="../../assets/download.png"
            width="50"
            height="50"
            @click="downImg($event)"
          ></v-img>
        </v-col>
      </v-row>
    </v-img>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      imgurl: require("../../assets/icon.png"),
      height: 0,
    };
  },
  created() {
    this.height = document.body.clientHeight / 2;
  },
  methods: {
    //预览图片
    // previewImg() {
    //   let newarray = [];
    //   newarray.push(this.imgurl);
    //   this.$imagePreview({
    //     images: newarray,
    //     index: 0,
    //   });
    // },
    downImg(e) {
    e.stopPropagation();
      let a = document.createElement("a");
      a.download = "不动产权证";
      a.href = this.imgurl;
      a.click();
    },
  },
};
</script>
