<template>
  <v-container fluid>
    <v-card elevation="12">
            <v-treeview
              selectable
              selected-color="red"
              :items="items"
              @input="selectData"
              hoverable
              rounded
              v-model="itemKey"
          ></v-treeview>
    </v-card>
    <v-btn color="warning" fab class="return_btn" @click="returnPage" small>
      返回
    </v-btn>
    <v-btn color="success" fab class="fab_btn" @click="saveData" small>
      授权
    </v-btn>
    <v-btn color="error" fab class="fab_btn_all" @click="allSelect" small>
      全选
    </v-btn>
        <v-btn color="primary" fab class="fab_btn_noall" @click="noallSelect" small>
      反选
    </v-btn>
  </v-container>
</template>

<script>
export default {
  data: () => ({
    items: [],
    newarr: [],
    itemKey: [],
  }),
  props:{
    grxhList:{
        type:Array,
        required: true,
    }
  },
  async created() {
      //获取用户所有菜单-不展示之前选中的菜单(传来的grxh是一个list集合,每个grxh所拥有的菜单可能不一样 界面无法默认展示出来)
      await this.$http.post('/qx/menus/getMenusGrouped4fjdwsq', {
          xtmc: '',
          dwxh:this.$route.query.dwxh
        }).then((res) => {
            if(res.length>0){
                this.items = res
                this.items.forEach((value) => {
                    value.id=value.xh
                    value.name=value.fzmc
                    delete value.xh
                    delete value.fzmc
                    value.children.forEach((val) => {
                    val.id = val.ywdyxh
                    val.name = val.hdzsmc
                    delete val.ywdyxh
                    delete val.hdzsmc
                    val.children.forEach((data)=>{
                        data.id=data.ywdyxh
                        data.name = data.hdmc
                        delete data.ywdyxh
                        delete data.hdmc
                    })
                    })
                })
            }else{
                this.$confirm('该单位下暂无可授权菜单!',[{
                    text:"知道了",
                    onPress:()=>{
                        this.$router.push('/user/myunit')
                    }
                }])
            }
        })
  },
  methods: {
    selectData(e) {
      let newarr = []
      this.items.forEach((item) => {
        item.children.forEach((val) => {
          if (e.includes(val.id)) {
            newarr.push(item.id)
          }
        })
      })
      this.newarr = newarr.concat(e)
      this.newarr = [...new Set(this.newarr)]
    },
    returnPage(){
        this.$emit('openPerson',false)
    },
    //保存用户数据
    saveData() {
      this.$confirm('您选中的人员将只保留已经勾选的菜单权限,请谨慎操作,确认继续?',[{
        text:'取消',
      },
      {
        text:'确认',
        onPress:()=>{
          this.$http.post('/qx/management/grant/grantMenusForZdwcyMany', {
              grxhs: this.grxhList,
              ywdyxhs: this.newarr,
              xtmc: '',
            })
            .then((res) => {
              this.$message.success('授权成功')
              this.$router.replace('/user/myunit')
            })
          }
      }])
    },
    //全选
    allSelect() {
      let allArr = []
      this.items.forEach((v) => {
        allArr.push(v.id)
        v.children.forEach((m) => {
          allArr.push(m.id)
        })
      })
      this.newarr = [...new Set(allArr)]
      this.itemKey=this.newarr
    },
    //反选
    noallSelect(){
      this.itemKey=[]
      this.newarr=[]
    }
  },
}
</script>
<style scoped>
.return_btn{
  position: fixed;
  top: 160px;
  right: 200px;
}
.fab_btn {
  position: fixed;
  top: 160px;
  right: 150px;
}
.fab_btn_all {
  position: fixed;
  top: 160px;
  right: 100px;
}
.fab_btn_noall {
  position: fixed;
  top: 160px;
  right: 50px;
}
</style>