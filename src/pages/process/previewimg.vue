<template>
  <v-container>
    <v-img v-for="(item,i) in data" :key="i"
      width="100%"
      :src="'data:image/png;base64,'+item.dataStr"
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
            @click="downImg($event,item.dataStr)"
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
      data:[]
    };
  },
  created() {
    this.data=this.$route.params.data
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
    downImg(e,src) {
    e.stopPropagation();
      let a = document.createElement("a");
      a.download = "不动产权证";
      a.href = 'data:image/png;base64,'+src;
      a.click();
    },
  },
};
</script>
