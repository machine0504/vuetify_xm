<template>
  <v-container>
    <v-card elevation="12" style="margin-bottom: 16px">
      <v-card-title><span class="headline">上级单位信息展示</span></v-card-title>
      <v-card-text>
        <v-container>
          <v-row>
            <v-col cols="12" sm="6" lg="4">
              <v-text-field
                label="单位类别"
                dense
                prepend-icon="mdi-podium"
                disabled
                v-model="sjdw.dwlb"
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6" lg="4">
              <v-text-field
                label="单位名称"
                disabled
                dense
                prepend-icon="mdi-domain"
                v-model="sjdw.dwqch"
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6" lg="4">
              <v-text-field
                label="证件类别"
                disabled
                dense
                prepend-icon="mdi-card"
                v-model="sjdw.zjlb"
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6" lg="4">
              <v-text-field
                label="证件号码"
                disabled
                dense
                prepend-icon="mdi-card-account-details"
                v-model="sjdw.zjhm"
              ></v-text-field>
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="success" dark @click="jcgz">解除挂载</v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      sjdw: {},
      grInfo:null
    }
  },
  created() {
    this.grInfo=JSON.parse(localStorage.getItem('_userinfo'))
    this.$http.post('/organization/getCurrentFatherDw', {},{ errorHandle: false }).then((res) => {
      console.log(res)
      this.sjdw = res
    }).catch(err=>{
        this.$confirm('暂无上级单位信息!',[{
            text:'知道了',
            onPress:()=>{
                this.$router.push('/user/myunit')
            }
        }])
    })
  },
  methods:{
    //解除挂载
    jcgz(){
        this.$http.post('/organization/relieveFatherDw',{
            dwxh: this.grInfo.dwxh
        }).then(res=>{
            this.$router.push('/user/myunit')
        })
    }
  }
}
</script>
