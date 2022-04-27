<template>
  <div></div>
</template>
<script>
export default {
  data() {
    return {}
  },
  created() {
    if (
      this.$route.query.gz_dwqch &&
      this.$route.query.gz_zjhm &&
      this.$route.query.dwxh
    ) {
      this.$http
        .post('/organization/toBeChildDw', {
          dwqch: this.$route.query.gz_dwqch,
          zjhm: this.$route.query.gz_zjhm,
          childDwxh: this.$route.query.dwxh,
        })
        .then((res) => {
            this.$confirm('挂载成功',[{
                text:'知道了',
                onPress:()=>{
                    this.$router.push('/index')
                }
            }])
        })
    } else {
      this.$confirm('信息不全', [
        {
          text: '知道了',
          onPress: () => {
            this.$router.push('/index')
          },
        },
      ])
    }
  },
}
</script>