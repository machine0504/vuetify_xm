<template>
  <v-container>
    <template v-if="cdxx">
      <div class="modules-div">
        <div class="modules-content">
          <img
            :src="'data:image/jpeg;base64,' + cdxx.data"
            alt=""
            style="width: 100%; max-width: 350px; height: 350px"
            @click="preview"
          />
        </div>
      </div>
      <div class="wrap">
        <span class="title">注:</span>
        <span class="content">点击可以查看大图</span>
      </div>
    </template>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      cdxx: null,
    };
  },
  created() {
    if (this.$bit.deviceType == "Mobile") {
      window.bitPlugins
        .bitScan()
        .then((url) => {
          this.$http
            .post("/myhouse/business/codeVerification", {
              data: url,
              llywmc: "证书附图核验",
            })
            .then((res) => {
              console.log(res);
              if (res) {
                this.cdxx = res;
              } else {
                this.$confirm("查询无结果!", [
                  {
                    text: "知道了",
                    onPress: () => {
                      this.$router.push("/index");
                    },
                  },
                ]);
              }
            });
        })
        .catch((err) => {
          this.$confirm(err, [
            {
              text: "知道了",
            },
          ]);
        });
    } else {
      this.$confirm("请在手机APP中操作", [
        {
          text: "知道了",
          onPress: () => {
            this.$router.push("/index");
          },
        },
      ]);
    }
  },
  methods: {
    preview() {
      this.$hevueImgPreview("data:image/jpeg;base64," + this.cdxx.data);
    },
  },
};
</script>
<style lang="scss" scoped>
.wrap {
  margin-top: 24px;
  text-align: center;
  .title {
    color: #bbbbbb;
    font-size: 14px;
  }
  .content {
    color: red;
    font-weight: bolder;
    font-size: 18px;
  }
}
</style>