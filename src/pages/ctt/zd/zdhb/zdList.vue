<template>
    <v-container fluid>

        <v-row>
            <v-col cols="8">
                <v-text-field
                        v-model="search"
                        append-icon="mdi-magnify"
                        label="Search"
                        single-line
                        hide-details
                ></v-text-field>
            </v-col>
            <v-col cols="2">
                <v-btn color="info" @click="zdhb">合并</v-btn>
            </v-col>
        </v-row>
        <v-row>
            <v-col cols="12">
                <!-- table 显示           -->
                <v-data-table
                        v-model="selected"
                        :headers="headers"
                        :items="items"
                        :search="search"
                        item-key="ywbh"
                        show-select
                ></v-data-table>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
    export default {
        data() {
            return {
                search: '',
                selected: [],
                headers: [
                    {
                        text: '宗地1',
                        align: 'start',
                        sortable: false,
                        value: 'xh',
                    },
                    {text: '宗地2', value: 'ywbh'},
                    {text: '坐落', value: 'zl'},
                    {text: '宗地面积(㎡)', value: 'zdmj'},
                    {text: '宗地用途', value: 'tdyt'}
                ],
                items: []
            }
        },
        methods:{
          zdhb(){
              console.log(this.selected)
              if(!this.selected.length || this.selected.length < 2 ){
                  this.$message.error('请选择要合并得宗地')
              }else{

                  this.$store.commit('CTTYw/zdhb/setOrigins',this.selected)
                  this.$router.replace('/ctt/zdhb/zdxx') // todo 更改成合并得路由地址
              }

          }
        },
        created() {
            //进入页面时发送请求
            this.items = [{
                xh: '1',
                ywbh: '202006020001',
                zl: '西安市雁塔区高新路6号6栋1单元1002室',
                zdmj: '1998.88',
                tdyt: '住宅'
            },
                {
                    xh: '2',
                    ywbh: '202006020002',
                    zl: '西安市雁塔区高新路6号6栋1单元1001室',
                    zdmj: '2009.67',
                    tdyt: '商用'
                },
                {
                    xh: '2',
                    ywbh: '202006020003',
                    zl: '西安市雁塔区高新路6号6栋1单元1001室',
                    zdmj: '2009.67',
                    tdyt: '商用'
                },
                {
                    xh: '2',
                    ywbh: '202006020004',
                    zl: '西安市雁塔区高新路6号6栋1单元1001室',
                    zdmj: '2009.67',
                    tdyt: '商用'
                }]
        }
    }
</script>


<style scope>
</style>
