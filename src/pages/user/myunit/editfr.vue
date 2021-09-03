<template>
  <div></div>
</template>
<script>
export default {
  data() {
    return {
      grInfo: JSON.parse(localStorage.getItem("_userinfo")),
      dwfr: "",
      dwqc: "",
      dwzjhm: "",
    };
  },
  async created() {
    if (
      this.$route.query.dwqch &&
      this.$route.query.zjhm &&
      this.$route.query.dwid
    ) {
      try {
        await this.$http
          .post("/adimsg/getEnterpriseInfo", {
            name: this.$route.query.dwqch,
            tyshxydm: this.$route.query.zjhm,
          })
          .then((res) => {
            if (res.type == "success" && JSON.stringify(res.data) == "{}") {
              this.$confirm("未查询到企业信息!", [
                {
                  text: "知道了",
                  onPress: () => {
                    this.$router.push("/index");
                  },
                },
              ]);
            } else if (res.type == "fail") {
              this.$confirm("未查询到企业信息!", [
                {
                  text: "知道了",
                  onPress: () => {
                    this.$router.push("/index");
                  },
                },
              ]);
            } else {
              this.dwqc = res.data.YWXX.QYMC;
              this.dwzjhm = res.data.YWXX.TYSHXYDM;
              this.dwfr = res.data.YWXX.FDDBR;
              if (
                this.dwzjhm == this.$route.query.zjhm &&
                this.dwqc == this.$route.query.dwqch &&
                this.dwfr == this.grInfo.grqch
              ) {
                this.$http
                  .post("/organization/updateFddbrFromDwxh", {
                    dwxh: this.$route.query.dwid,
                  })
                  .then((res) => {
                    this.$confirm("更改法人成功!", [
                      {
                        text: "知道了",
                        onPress: () => {
                            this.$router.push("/index");
                        },
                      },
                    ]);
                  });
              } else {
                this.$confirm("法人信息不一致!", [
                  {
                    text: "知道了",
                    onPress: () => {
                      this.$router.push("/index");
                    },
                  },
                ]);
              }
            }
          })
          .catch((e) => {
            this.$confirm("未查询到企业信息!", [
              {
                text: "知道了",
                onPress: () => {
                  this.$router.push("/index");
                },
              },
            ]);
          });
      } catch (e) {
        this.$router.push("/index");
      }
    } else {
      this.$confirm("参数错误!", [
        {
          text: "知道了",
          onPress: () => {
            this.$router.push("/index");
          },
        },
      ]);
    }
  },
};
</script>