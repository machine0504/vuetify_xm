<template>
  <v-container fluid>
    <v-card
      elevation="12"
      style="margin-bottom: 16px"
    >
      <v-card-title>子单位基本信息</v-card-title
      >
      <v-card-text>
        <v-row>
          <v-col cols="12" sm="12" md="6">
            <v-text-field label="单位全称" v-model="child_dwqch"></v-text-field>
          </v-col>
          <v-col cols="12" sm="12" md="6">
            <v-text-field :label="child_zjlb" v-model="child_zjhm"></v-text-field>
          </v-col>
        </v-row>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="success" @click="agreeGz">同意</v-btn>
        <v-btn color="error" @click="disagreeGz">取消</v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      child_dwqch:'',
      child_zjhm:'',
      child_zjlb:''
    }
  },
  created() {
    if (
      this.$route.query.gz_dwqch &&
      this.$route.query.gz_zjhm &&
      this.$route.query.dwxh
    ) {
        this.$http.post('/organization/query',{
          dwxh:this.$route.query.dwxh
        }).then(res=>{
          this.child_dwqch=res[0].dwqch
          this.child_zjhm=res[0].zjhm
          this.child_zjlb=res[0].zjlb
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
  methods:{
    agreeGz(){
      this.$http.post('/organization/toBeChildDw', {
          dwqch: this.$route.query.gz_dwqch,
          zjhm: this.$route.query.gz_zjhm,
          childDwxh: this.$route.query.dwxh,
        }).then((res) => {
            this.$confirm('挂载成功',[{
                text:'知道了',
                onPress:()=>{
                    this.$router.push('/index')
                }
            }])
        })
    },
    disagreeGz(){
      this.$router.push('/index')
    }
  }
}
</script>