<template>
    <v-container fluid>
        <template v-if="userList.length>0">
            <v-card style="margin-bottom: 16px" v-for="(item,index) in userList" :key="index" su>
                <v-card-title>基本信息</v-card-title>
                <v-card-text>
                    <v-expansion-panels popout focusable>
                        <v-expansion-panel>
                            <v-expansion-panel-header>
                           个人全称: {{ item.grqch }}
                            </v-expansion-panel-header>
                            <v-expansion-panel-content>
                            <v-row>
                                <v-col cols="12" sm="6">
                                <v-text-field dense disabled v-model="item.zjlb" prepend-icon="mdi-podium" label="证件类别"></v-text-field>
                                </v-col>
                                <v-col cols="12" sm="6">
                                <v-text-field dense disabled v-model="item.zjhm" prepend-icon="mdi-book-open-outline" label="证件号码"></v-text-field>
                                </v-col>
                                <v-col cols="12" sm="6">
                                <v-text-field dense disabled v-model="item.lxdh" prepend-icon="mdi-tablet-android" label="联系电话"></v-text-field>
                                </v-col>
                            </v-row>
                            </v-expansion-panel-content>
                        </v-expansion-panel>
                    </v-expansion-panels>
                </v-card-text>
                <v-card-actions>
                     <v-spacer></v-spacer>
                     <v-btn color="success" dark @click="submit(item.dlzh,item.zjhm,item.zjlb)">审批</v-btn>
                </v-card-actions>
            </v-card>
            <v-pagination v-model="pageNum" :total-visible="7" :length="pageTotal" @input="changePage" class="my-4" v-if="pageTotal > 1"></v-pagination>
        </template>
    </v-container>
</template>
<script>
export default {
    data(){
        return{
            pageSize:20,
            pageNum:1,
            pageTotal:1,
            total:0,
            userList:[]
        }
    },
    created(){
        this.$http.post('/v1/user/queryNotAuthSfzUserList',{
            pageSize:this.pageSize,
            pageNum:this.pageNum
        }).then(res=>{
            console.log(res)
            this.total=res.total
            this.pageTotal=Math.ceil(this.total/this.pageSize)
            this.userList=res.userList
        })
    },
    methods:{
        changePage(){
            this.$http.post('/v1/user/queryNotAuthSfzUserList',{
                pageSize:this.pageSize,
                pageNum:this.pageNum
            }).then(res=>{
                console.log(res)
                this.total=res.total
                this.pageTotal=Math.ceil(this.total/this.pageSize)
                this.userList=res.userList
            })
        },
        async submit(dlzh,zjhm,zjlb){
            await this.$confirm('确定审批?',[{
                text:'否'
            },
            {
                text:'是',
                onPress:async ()=>{
                    await this.$http.post('/v1/user/approvalNotSfzUsers',{
                        dlzh:dlzh,
                        zjhm:zjhm,
                        zjlb:zjlb
                    }).then(async res0=>{
                        await this.$message.success('审批成功')
                        await this.$http.post('/v1/user/queryNotAuthSfzUserList',{
                            pageSize:this.pageSize,
                            pageNum:this.pageNum
                        }).then(res=>{
                            console.log(res)
                            this.total=res.total
                            this.pageTotal=Math.ceil(this.total/this.pageSize)
                            this.userList=res.userList
                        })
                    })
                }
            }])
        }
    }
}
</script>
<style lang="scss" scoped>

</style>