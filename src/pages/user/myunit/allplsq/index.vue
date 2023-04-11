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
    name:'allplsq',
    data(){
        return{
            grxhList:[],
            items: [],
            newarr: [],
            itemKey: [],
        }
    },
    async created(){
        await this.init()
    },
    methods:{
        //初始化函数
        async init(){
            await this.$http.post('/organization/management/getAllPerson', {
                currPageNo: 1,
                pageSize:10000,
            }).then(res=>{
                //剔除 单位管理员和法定代表人(单位负责人)
                console.log(res)
                res.rows.forEach(v=>{
                    if(v.grdwj=='普通成员'){
                        this.grxhList.push(v.grxh)
                    }
                })
                if(this.grxhList.length<1){
                    this.$confirm('该单位下暂无普通成员可授权!',[{
                        text:'知道了',
                        onPress:()=>{
                            this.$router.go(-1)
                        }
                    }])
                }
            })
            //获取用户所有菜单
            await this.$http.post('/qx/management/menus/groupedtree', {
                xtmc: '',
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
            this.$router.go(-1)
        },
        //保存用户数据
        saveData() {
            this.$confirm('您选中的人员将只保留已经勾选的菜单权限,请谨慎操作,确认继续?',[{
                text:'取消',
            },
            {
                text:'确认',
                onPress:()=>{
                    this.$http.post('/qx/grant2user', {
                        targetUserIds: this.grxhList,
                        authList: this.newarr,
                        xtmc: '',
                    }).then((res) => {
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
    }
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